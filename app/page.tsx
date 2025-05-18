import BirthdayGreeting from "@/components/birthday-greeting"
import ImageCarousel from "@/components/image-carousel"
import MessageSection from "@/components/message-section"
import ThemeReferences from "@/components/theme-references"
import BackgroundMusicAlt from "@/components/background-music-alt"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white overflow-hidden">
      {/* Van Gogh inspired starry background elements */}
      <div className="fixed inset-0 z-0">
        {/* Cielo nocturno */}
        <div className="absolute inset-0 bg-[#0f172a]"></div>

        {/* Estrellas y remolinos al estilo Van Gogh */}
        <div className="absolute top-10 left-20 w-40 h-40 rounded-full bg-[#fde68a] blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-60 right-20 w-60 h-60 rounded-full bg-[#38bdf8] blur-3xl opacity-20 swirl-animation"></div>
        <div className="absolute bottom-20 left-40 w-80 h-80 rounded-full bg-[#818cf8] blur-3xl opacity-20 swirl-animation"></div>

        {/* Remolinos adicionales */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[#0ea5e9] blur-3xl opacity-10 swirl-animation"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full bg-[#fbbf24] blur-3xl opacity-10 swirl-animation"></div>

        {/* Estrellas pequeñas */}
        <div className="absolute inset-0">
          <div className="stars"></div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <BirthdayGreeting />
        <ImageCarousel />
        <MessageSection />
        <ThemeReferences />
        <Footer />
        <BackgroundMusicAlt />
      </div>
    </main>
  )
}
