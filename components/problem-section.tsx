import { AlertCircle, HelpCircle, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProblemSection() {
  const items = [
    {
      icon: AlertCircle,
      text: "Entendemos que regularizar una deuda puede generar dudas o incomodidad.",
    },
    {
      icon: HelpCircle,
      text: "A veces la información llega desordenada o el proceso se siente más complicado de lo necesario.",
    },
    {
      icon: Heart,
      text: "Solventa existe para hacerlo simple, claro y seguro.",
    },
  ]

  return (
    <section className="w-full py-20 md:py-28 bg-white rounded-3xl shadow-sm mx-auto max-w-[98%] my-4">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0C2D48] text-center mb-16 text-balance">
          Porque ponerse al día no debería ser difícil.
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-[#2CA6A4]/10 flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-[#2CA6A4]" strokeWidth={1.5} />
              </div>
              <p className="text-[#0C2D48]/80 text-lg leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="mailto:hola@solventa.ar" className="cursor-pointer">
            <Button
              variant="outline"
              className="rounded-full border-2 border-[#0C2D48] text-[#0C2D48] hover:bg-[#0C2D48] hover:text-white transition-all duration-300 bg-transparent cursor-pointer px-8 py-6 text-base font-medium"
            >
              Contactanos
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
