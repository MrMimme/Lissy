import { Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-white/10 mt-12">
      <div className="flex items-center justify-center gap-2 text-lg">
        <span>Hecho con</span>
        <Heart className="h-5 w-5 text-red-400 fill-red-400" />
        <span>para ti</span>
      </div>
      <p className="mt-2 text-sm text-blue-200/70">
        En este día tan especial, espero que cada momento esté lleno de alegría
      </p>
    </footer>
  )
}
