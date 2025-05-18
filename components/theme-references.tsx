import Image from "next/image"
import { BookOpen, Wand2, Sparkles, Palette } from "lucide-react"

export default function ThemeReferences() {
  return (
    <section className="py-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-serif">Inspiraciones que te Definen</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Van Gogh */}
        <div className="bg-[#0f172a]/60 backdrop-blur-sm border border-yellow-500/30 rounded-lg p-6 transform hover:scale-105 transition-transform">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-yellow-500/20 rounded-full">
              <Palette className="h-8 w-8 text-yellow-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-center mb-2">Vincent van Gogh</h3>
          <p className="text-blue-100 text-center">
            Como las estrellas de "La Noche Estrellada", tu presencia ilumina mi mundo con colores vibrantes.
          </p>
          <div className="mt-4 h-40 relative rounded-md overflow-hidden">
            <Image src="/images/vangogh.jpeg" alt="La Noche Estrellada de Van Gogh" fill className="object-cover" />
          </div>
        </div>

        {/* Percy Jackson */}
        <div className="bg-[#0f172a]/60 backdrop-blur-sm border border-blue-500/30 rounded-lg p-6 transform hover:scale-105 transition-transform">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-500/20 rounded-full">
              <BookOpen className="h-8 w-8 text-blue-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-center mb-2">Percy Jackson</h3>
          <p className="text-blue-100 text-center">
            Como Percy, tienes el valor para enfrentar cualquier desafío y la lealtad que hace especial a un héroe.
          </p>
          <div className="mt-4 h-40 relative rounded-md overflow-hidden">
            <Image src="/images/percy-jackson.jpeg" alt="Percy Jackson" fill className="object-cover" />
          </div>
        </div>

        {/* Pride and Prejudice */}
        <div className="bg-[#0f172a]/60 backdrop-blur-sm border border-purple-500/30 rounded-lg p-6 transform hover:scale-105 transition-transform">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-purple-500/20 rounded-full">
              <Sparkles className="h-8 w-8 text-purple-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-center mb-2">Orgullo y Prejuicio</h3>
          <p className="text-blue-100 text-center">
            Como Elizabeth Bennet, tu espíritu libre e inteligencia son cualidades que admiro profundamente.
          </p>
          <div className="mt-4 h-40 relative rounded-md overflow-hidden">
            <Image
              src="/images/pride-prejudice.jpeg"
              alt="Elizabeth Bennet de Orgullo y Prejuicio"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Harry Potter */}
        <div className="bg-[#0f172a]/60 backdrop-blur-sm border border-amber-500/30 rounded-lg p-6 transform hover:scale-105 transition-transform">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-amber-500/20 rounded-full">
              <Wand2 className="h-8 w-8 text-amber-400" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-center mb-2">Harry Potter</h3>
          <p className="text-blue-100 text-center">
            Como en Hogwarts, cada momento contigo está lleno de magia y descubrimientos maravillosos.
          </p>
          <div className="mt-4 h-40 relative rounded-md overflow-hidden">
            <Image src="/images/harry-potter.jpeg" alt="Hogwarts de Harry Potter" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
