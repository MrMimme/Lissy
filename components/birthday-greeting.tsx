import { Sparkles } from "lucide-react"

export default function BirthdayGreeting() {
  return (
    <section className="py-16 text-center">
      <div className="relative">
        {/* Efecto de remolino alrededor del título */}
        <div className="absolute -inset-10 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-yellow-900/30 rounded-full blur-xl opacity-70 swirl-animation"></div>

        {/* Estrellas decorativas */}
        <Sparkles className="absolute -top-10 -left-10 w-8 h-8 text-yellow-300 animate-pulse" />
        <Sparkles className="absolute -top-8 -right-8 w-6 h-6 text-yellow-300 animate-pulse" />
        <Sparkles className="absolute top-1/2 -left-12 w-5 h-5 text-yellow-300 animate-pulse" />
        <Sparkles className="absolute top-1/2 -right-12 w-5 h-5 text-yellow-300 animate-pulse" />
        <Sparkles className="absolute -bottom-8 -left-8 w-6 h-6 text-yellow-300 animate-pulse" />
        <Sparkles className="absolute -bottom-10 -right-10 w-8 h-8 text-yellow-300 animate-pulse" />

        {/* Título con efecto de trazo */}
        <div className="relative z-10 p-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-blue-400 to-purple-500 font-serif relative">
            ¡Feliz Cumpleaños Abby!
            <span className="absolute -inset-1 text-white opacity-20 blur-sm">¡Feliz Cumpleaños Abby!</span>
            <span className="absolute -inset-2 text-blue-300 opacity-10 blur-md">¡Feliz Cumpleaños Abby!</span>
          </h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto mt-8 p-6 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 relative overflow-hidden">
        {/* Efecto de remolino sutil en el fondo de la cita */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-yellow-900/10 swirl-animation opacity-30"></div>
        <p className="text-xl md:text-2xl italic text-blue-100 relative z-10">
          "Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos."
          <br />
          Cantares 8:7
        </p>
      </div>
    </section>
  )
}
