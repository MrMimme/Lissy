"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioLoaded, setAudioLoaded] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    // Crear el elemento de audio programáticamente
    const audio = new Audio("/audio/background-music.mp3")
    audio.volume = 0.3
    audio.loop = true
    audioRef.current = audio

    // Manejar eventos de carga y error
    audio.addEventListener("canplaythrough", () => {
      setAudioLoaded(true)
    })

    audio.addEventListener("error", (e) => {
      console.error("Error loading audio:", e)
      setError(true)
    })

    // Limpiar al desmontar
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const togglePlay = () => {
    if (audioRef.current && audioLoaded && !error) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        // Usar una promesa para manejar la reproducción
        const playPromise = audioRef.current.play()

        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              // Reproducción iniciada con éxito
            })
            .catch((err) => {
              console.error("Error playing audio:", err)
              setError(true)
            })
        }
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Si hay un error, no mostrar el botón
  if (error) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        variant="outline"
        size="icon"
        onClick={togglePlay}
        disabled={!audioLoaded}
        className="bg-black/50 hover:bg-black/70 border-white/20 text-white rounded-full w-10 h-10"
        title={isPlaying ? "Pausar música" : "Reproducir música"}
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </Button>
    </div>
  )
}
