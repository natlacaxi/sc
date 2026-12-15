// TalcoScientis — convertisseur en ligne de commande (Kotlin, JVM).
// Non compilé dans l'environnement de création : à vérifier avec kotlinc.
//   kotlinc tools/kotlin/TsConv.kt -include-runtime -d tsconv.jar
//   java -jar tsconv.jar 12 km mi
import java.io.File
import java.text.Normalizer
import kotlin.math.pow
import kotlin.system.exitProcess

data class Unit(val id: String, val symbol: String, val names: List<String>, val factor: Double, val offset: Double,
                val dim: List<Int>, val quantity: String, val prefixable: Boolean, val binary: Boolean)

val SI = mapOf("Q" to 30, "R" to 27, "Y" to 24, "Z" to 21, "E" to 18, "P" to 15, "T" to 12, "G" to 9, "M" to 6, "k" to 3, "h" to 2, "da" to 1,
    "d" to -1, "c" to -2, "m" to -3, "u" to -6, "µ" to -6, "μ" to -6, "n" to -9, "p" to -12, "f" to -15, "a" to -18, "z" to -21, "y" to -24, "r" to -27, "q" to -30)
val BIN = mapOf("Ki" to 10, "Mi" to 20, "Gi" to 30, "Ti" to 40, "Pi" to 50, "Ei" to 60, "Zi" to 70, "Yi" to 80)

fun norm(s: String): String = Normalizer.normalize(s.lowercase(), Normalizer.Form.NFD).filter { Character.getType(it) != Character.NON_SPACING_MARK.toInt() }.replace("·", "*").replace(" ", "")

class Catalog(path: String) {
    val units = File(path).readLines().filter { it.isNotBlank() && !it.startsWith("#") }.map {
        val p = it.split('\t')
        Unit(p[0], p[1], p[2].split('|'), p[3].toDouble(), p[4].toDouble(), p[5].split(',').map(String::toInt), p[6], p[7] == "1", p[8] == "1")
    }
    private val exact = HashMap<String, Unit>().also { m -> units.forEach { u -> m.putIfAbsent(u.symbol, u); m.putIfAbsent(u.id, u) } }
    private val index = HashMap<String, Unit>().also { m -> units.forEach { u -> (listOf(u.id, u.symbol) + u.names).forEach { k -> m.putIfAbsent(norm(k), u) } } }

    private fun lookup(t: String): Unit? = exact[t] ?: index[norm(t)]

    /** (unité, multiplicateur de préfixe) */
    fun atom(tok: String): Pair<Unit, Double> {
        lookup(tok)?.let { return it to 1.0 }
        if (':' in tok) {
            val (pre, base) = tok.split(':', limit = 2); val u = lookup(base)
            if (u != null && u.prefixable && pre in SI) return u to 10.0.pow(SI.getValue(pre))
            if (u != null && u.binary && pre in BIN) return u to 2.0.pow(BIN.getValue(pre))
        }
        for (pre in (BIN.keys + SI.keys).sortedByDescending { it.length }) {
            if (tok.startsWith(pre) && tok.length > pre.length) {
                val u = lookup(tok.substring(pre.length)) ?: continue
                if (pre in BIN && u.binary) return u to 2.0.pow(BIN.getValue(pre))
                if (pre in SI && u.prefixable) return u to 10.0.pow(SI.getValue(pre))
            }
        }
        throw IllegalArgumentException("unité inconnue : $tok")
    }

    data class Parsed(val factor: Double, val offset: Double, val dim: List<Int>)

    fun parse(expr: String): Parsed {
        val e = expr.trim().replace("·", "*").replace("²", "^2").replace("³", "^3").replace(" ", "")
        val num = e.substringBefore('/'); val den = if ('/' in e) e.substringAfter('/') else ""
        var f = 1.0; var off = 0.0; var atoms = 0; val dim = IntArray(9)
        for ((part, sign) in listOf(num to 1, den to -1)) {
            if (part.isEmpty() || part == "1") continue
            for (raw in part.split('*')) {
                val m = Regex("(.+?)\\^(-?\\d+)").matchEntire(raw)
                val tok = m?.groupValues?.get(1) ?: raw
                val exp = (m?.groupValues?.get(2)?.toInt() ?: 1) * sign
                val (u, mult) = atom(tok)
                f *= (u.factor * mult).pow(exp)
                for (i in 0 until 9) dim[i] += u.dim[i] * exp
                atoms++
                if (u.offset != 0.0 && atoms == 1 && exp == 1 && den.isEmpty() && '*' !in part) off = u.offset
            }
        }
        require(off == 0.0 || atoms == 1) { "une échelle à décalage ne peut pas être composée" }
        return Parsed(f, off, dim.toList())
    }

    fun convert(v: Double, from: String, to: String): Double {
        val a = parse(from); val b = parse(to)
        require(a.dim == b.dim) { "dimensions incompatibles" }
        return (v * a.factor + a.offset - b.offset) / b.factor
    }

    fun search(q: String, limit: Int = 15): List<Unit> {
        val nq = norm(q)
        return units.filter { u -> (listOf(u.id, u.symbol) + u.names).any { norm(it).contains(nq) } }.take(limit)
    }
}

fun main(args: Array<String>) {
    val path = System.getenv("TS_UNITS") ?: "tools/data/units.tsv"
    val cat = Catalog(path)
    if (args.size >= 2 && args[0] == "--search") { cat.search(args.drop(1).joinToString(" ")).forEach { println("%-14s %-8s %s  [%s]".format(it.id, it.symbol, it.names[0], it.quantity)) }; return }
    if (args.size != 3) { System.err.println("usage : tsconv <valeur> <depuis> <vers>  |  tsconv --search <texte>"); exitProcess(2) }
    try {
        val v = args[0].replace(',', '.').toDouble()
        println("%.10g %s = %.10g %s".format(v, args[1], cat.convert(v, args[1], args[2]), args[2]))
    } catch (e: IllegalArgumentException) { System.err.println("Erreur : ${e.message}"); exitProcess(1) }
}
