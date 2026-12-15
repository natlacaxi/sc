/* TalcoScientis — convertisseur en ligne de commande (C99).
 *   cc -O2 -o tsconv tools/c/tsconv.c -lm
 *   ./tsconv 12 km mi        ./tsconv 100 degC degF      ./tsconv --search cheval
 * Lit tools/data/units.tsv (ou le fichier donné par la variable TS_UNITS).
 */
#include <ctype.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXU 1200
#define NDIM 9
typedef struct { char id[48], sym[40], names[400], qty[24]; double f, off; int dim[NDIM], pre, bin; } Unit;
static Unit U[MAXU]; static int nU;

typedef struct { const char *id; int exp; } Pre;
static const Pre SI[] = {{"Q",30},{"R",27},{"Y",24},{"Z",21},{"E",18},{"P",15},{"T",12},{"G",9},{"M",6},{"k",3},{"h",2},{"da",1},
  {"d",-1},{"c",-2},{"m",-3},{"u",-6},{"\xc2\xb5",-6},{"\xce\xbc",-6},{"n",-9},{"p",-12},{"f",-15},{"a",-18},{"z",-21},{"y",-24},{"r",-27},{"q",-30}};
static const Pre BIN[] = {{"Ki",10},{"Mi",20},{"Gi",30},{"Ti",40},{"Pi",50},{"Ei",60},{"Zi",70},{"Yi",80}};
#define NSI (int)(sizeof SI / sizeof *SI)
#define NBIN (int)(sizeof BIN / sizeof *BIN)

static void lower(char *d, const char *s) { size_t i = 0; for (; s[i] && i < 399; i++) d[i] = (char)tolower((unsigned char)s[i]); d[i] = 0; }

static int load(const char *path) {
  FILE *fp = fopen(path, "r"); char line[1024];
  if (!fp) return 0;
  while (fgets(line, sizeof line, fp) && nU < MAXU) {
    char *c[9]; int n = 0; char *p = line;
    if (line[0] == '#' || line[0] == '\n') continue;
    line[strcspn(line, "\r\n")] = 0;
    for (c[n++] = p; (p = strchr(p, '\t')) && n < 9; c[n++] = ++p) *p = 0;
    if (n < 9) continue;
    Unit *u = &U[nU++];
    snprintf(u->id, sizeof u->id, "%s", c[0]); snprintf(u->sym, sizeof u->sym, "%s", c[1]); snprintf(u->names, sizeof u->names, "%s", c[2]);
    u->f = atof(c[3]); u->off = atof(c[4]); snprintf(u->qty, sizeof u->qty, "%s", c[6]); u->pre = atoi(c[7]); u->bin = atoi(c[8]);
    { char *q = c[5]; for (int i = 0; i < NDIM; i++) { u->dim[i] = (int)strtol(q, &q, 10); if (*q == ',') q++; } }
  }
  fclose(fp); return 1;
}

static int has_name(const Unit *u, const char *tok) {
  char a[400], b[400], *s, *save; lower(a, tok);
  lower(b, u->names);
  for (s = strtok_r(b, "|", &save); s; s = strtok_r(NULL, "|", &save)) if (!strcmp(s, a)) return 1;
  return 0;
}
static const Unit *exact(const char *tok) {
  for (int i = 0; i < nU; i++) if (!strcmp(U[i].sym, tok) || !strcmp(U[i].id, tok)) return &U[i];
  for (int i = 0; i < nU; i++) if (has_name(&U[i], tok)) return &U[i];
  return NULL;
}
/* retourne l'unité et met le multiplicateur de préfixe dans *mult */
static const Unit *atom(const char *tok, double *mult) {
  const Unit *u = exact(tok); *mult = 1;
  if (u) return u;
  const char *colon = strchr(tok, ':');
  if (colon) {
    char pre[8]; size_t l = (size_t)(colon - tok); if (l >= sizeof pre) return NULL; memcpy(pre, tok, l); pre[l] = 0;
    const Unit *b = exact(colon + 1);
    if (b) { for (int i = 0; i < NSI; i++) if (b->pre && !strcmp(SI[i].id, pre)) { *mult = pow(10, SI[i].exp); return b; }
             for (int i = 0; i < NBIN; i++) if (b->bin && !strcmp(BIN[i].id, pre)) { *mult = pow(2, BIN[i].exp); return b; } }
    return NULL;
  }
  for (int pass = 0; pass < 2; pass++) { /* binaires d'abord (Mi avant M) */
    int n = pass ? NSI : NBIN;
    for (int i = 0; i < n; i++) {
      const Pre *p = pass ? &SI[i] : &BIN[i]; size_t l = strlen(p->id);
      if (strncmp(tok, p->id, l) || !tok[l]) continue;
      const Unit *b = exact(tok + l);
      if (b && ((pass && b->pre) || (!pass && b->bin))) { *mult = pass ? pow(10, p->exp) : pow(2, p->exp); return b; }
    }
  }
  return NULL;
}
/* analyse « km/h », « N*m », « m^2 », « 1/s » */
static int parse(const char *expr, double *f, double *off, int dim[NDIM]) {
  char buf[200], *part[2]; int atoms = 0, simple = 1;
  size_t j = 0; for (const char *p = expr; *p && j < sizeof buf - 1; p++) if (*p != ' ') buf[j++] = *p; buf[j] = 0;
  part[0] = buf; part[1] = strchr(buf, '/'); if (part[1]) *part[1]++ = 0;
  *f = 1; *off = 0; for (int i = 0; i < NDIM; i++) dim[i] = 0;
  for (int side = 0; side < 2; side++) {
    if (!part[side] || !strcmp(part[side], "1") || !*part[side]) continue;
    if (side == 1) simple = 0;
    if (strchr(part[side], '*')) simple = 0;
    char tmp[200], *save, *t; snprintf(tmp, sizeof tmp, "%s", part[side]);
    for (t = strtok_r(tmp, "*", &save); t; t = strtok_r(NULL, "*", &save)) {
      int e = 1; char *hat = strchr(t, '^'); if (hat) { *hat = 0; e = atoi(hat + 1); }
      if (side) e = -e;
      double m; const Unit *u = atom(t, &m);
      if (!u) { fprintf(stderr, "Erreur : unité inconnue « %s »\n", t); return 0; }
      *f *= pow(u->f * m, e); for (int i = 0; i < NDIM; i++) dim[i] += u->dim[i] * e;
      if (u->off != 0 && e == 1 && simple) *off = u->off;
      atoms++;
    }
  }
  if (*off != 0 && atoms != 1) { fprintf(stderr, "Erreur : échelle à décalage non composable\n"); return 0; }
  return 1;
}
static void search(const char *q) {
  char nq[400], k[400]; lower(nq, q); int shown = 0;
  for (int i = 0; i < nU && shown < 15; i++) {
    lower(k, U[i].id); int hit = strstr(k, nq) != NULL;
    lower(k, U[i].sym); hit |= strstr(k, nq) != NULL;
    lower(k, U[i].names); hit |= strstr(k, nq) != NULL;
    if (hit) { printf("%-14s %-8s %.60s  [%s]\n", U[i].id, U[i].sym, U[i].names, U[i].qty); shown++; }
  }
}
int main(int argc, char **argv) {
  const char *path = getenv("TS_UNITS");
  if (!path) path = "tools/data/units.tsv";
  if (!load(path) && !load("../data/units.tsv") && !load("units.tsv")) { fprintf(stderr, "Impossible de lire units.tsv (variable TS_UNITS)\n"); return 1; }
  if (argc >= 3 && !strcmp(argv[1], "--search")) { search(argv[2]); return 0; }
  if (argc != 4) { fprintf(stderr, "usage : %s <valeur> <depuis> <vers>   |   %s --search <texte>\n", argv[0], argv[0]); return 2; }
  double v = atof(argv[1]), f1, o1, f2, o2; int d1[NDIM], d2[NDIM];
  for (char *p = argv[1]; *p; p++) if (*p == ',') { char t[64]; snprintf(t, sizeof t, "%s", argv[1]); t[p - argv[1]] = '.'; v = atof(t); break; }
  if (!parse(argv[2], &f1, &o1, d1) || !parse(argv[3], &f2, &o2, d2)) return 1;
  if (memcmp(d1, d2, sizeof d1)) { fprintf(stderr, "Erreur : dimensions incompatibles\n"); return 1; }
  printf("%.10g %s = %.10g %s\n", v, argv[2], (v * f1 + o1 - o2) / f2, argv[3]);
  return 0;
}
