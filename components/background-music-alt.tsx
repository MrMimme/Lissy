"use client"

import { useEffect, useRef } from "react"

export default function BackgroundMusicAlt() {
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Intentar reproducir el audio cuando el componente se monte
    const playAudio = async () => {
      try {
        if (audioRef.current) {
          audioRef.current.volume = 0.3
          await audioRef.current.play()
        }
      } catch (error) {
        console.error("Error reproduciendo audio:", error)
      }
    }

    // Llamar a la función
    playAudio()
  }, [])

  return (
    <audio
      ref={audioRef}
      src="/audio/background-music.mp3"
      loop
      controls
      className="fixed bottom-4 right-4 z-50 w-48 h-10 opacity-70 hover:opacity-100 transition-opacity"
    />
  )
}
