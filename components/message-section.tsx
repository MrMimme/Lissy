"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { BookOpen, Send } from "lucide-react"

export default function MessageSection() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Mujer ejemplar, ¿dónde se hallará? ¡Es más valiosa que las piedras preciosas!",
      reference: "Proverbios 31:10",
      style: "bg-blue-900/40 rotate-1",
    },
    {
      id: 2,
      text: "Se reviste de fuerza y dignidad, y afronta segura el porvenir. Cuando habla, lo hace con sabiduría; cuando instruye, lo hace con amor.",
      reference: "Proverbios 31:25-26",
      style: "bg-purple-900/40 -rotate-1",
    },
    {
      id: 3,
      text: "La mujer bondadosa se gana el respeto; los hombres violentos solo ganan riquezas.",
      reference: "Proverbios 11:16",
      style: "bg-yellow-900/40 rotate-2",
    },
    {
      id: 4,
      text: "La mujer ejemplar es corona de su esposo; la desvergonzada es carcoma en los huesos.",
      reference: "Proverbios 12:4",
      style: "bg-indigo-900/40 -rotate-2",
    },
  ])
  const [newMessage, setNewMessage] = useState("")

  const handleAddMessage = () => {
    if (newMessage.trim()) {
      const styles = [
        "bg-blue-900/40 rotate-1",
        "bg-purple-900/40 -rotate-1",
        "bg-yellow-900/40 rotate-2",
        "bg-indigo-900/40 -rotate-2",
      ]

      setMessages([
        ...messages,
        {
          id: Date.now(),
          text: newMessage,
          reference: "",
          style: styles[Math.floor(Math.random() * styles.length)],
        },
      ])
      setNewMessage("")
    }
  }

  return (
    <section className="py-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-serif">Palabras de Sabiduría y Amor</h2>

      <div className="max-w-4xl mx-auto">
        {/* Message input */}
        <div className="mb-12 p-6 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
          <Textarea
            placeholder="Escribe un mensaje especial..."
            className="min-h-[100px] bg-transparent border-white/30 focus-visible:ring-yellow-400/50 text-white"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <div className="flex justify-end mt-4">
            <Button
              onClick={handleAddMessage}
              className="bg-gradient-to-r from-yellow-600 to-yellow-400 hover:from-yellow-500 hover:to-yellow-300 text-black"
            >
              <Send className="mr-2 h-4 w-4" />
              Añadir Mensaje
            </Button>
          </div>
        </div>

        {/* Message display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`p-6 rounded-lg border border-white/20 shadow-lg transform ${message.style}`}
            >
              <p className="text-lg italic">{message.text}</p>
              {message.reference && (
                <div className="flex justify-end mt-4">
                  <span className="text-sm text-yellow-300 flex items-center">
                    <BookOpen className="h-4 w-4 mr-1" />
                    {message.reference}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
