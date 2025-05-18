"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

// Actualizar el array de imágenes para usar las fotos reales
const images = [
  {
    src: "/images/photo1.jpeg",
    alt: "Recuerdo especial 1",
    caption: "Sonrisas compartidas",
  },
  {
    src: "/images/photo2.jpeg",
    alt: "Recuerdo especial 2",
    caption: "Llevando parte de Mi",
  },
  {
    src: "/images/photo3.jpeg",
    alt: "Recuerdo especial 3",
    caption: "Instantes inolvidables",
  },
  {
    src: "/images/photo4.jpeg",
    alt: "Recuerdo especial 4",
    caption: "Nuestras Conversaciones",
  },
  {
    src: "/images/photo5.jpeg",
    alt: "Recuerdo especial 5",
    caption: "Nuestras Victorias",
  },
]

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
  }, [])

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section className="py-12 relative">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-serif">Nuestros Recuerdos</h2>

      <div className="relative max-w-4xl mx-auto h-[300px] md:h-[500px] overflow-hidden rounded-xl border-4 border-yellow-300/50 shadow-2xl">
        {/* Van Gogh style frame */}
        <div className="absolute inset-0 border-[12px] border-[#2a4365] rounded-lg z-10 pointer-events-none"></div>

        {/* Images */}
        <div className="relative h-full w-full">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4 text-white text-center">
                <p className="text-lg font-medium">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 border-white/20 text-white rounded-full"
          onClick={prevSlide}
        >
          <ChevronLeft className="h-6 w-6" />
          <span className="sr-only">Anterior</span>
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 border-white/20 text-white rounded-full"
          onClick={nextSlide}
        >
          <ChevronRight className="h-6 w-6" />
          <span className="sr-only">Siguiente</span>
        </Button>

        {/* Indicators */}
        <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-2 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-white" : "bg-white/40"}`}
              onClick={() => setCurrentIndex(index)}
            >
              <span className="sr-only">Imagen {index + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
