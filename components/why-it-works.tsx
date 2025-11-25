import { MessageCircle, Eye, Sliders, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhyItWorks() {
  const reasons = [
    { icon: MessageCircle, text: "Comunicación clara y respetuosa" },
    { icon: Eye, text: "Información transparente" },
    { icon: Sliders, text: "Opciones reales y flexibles" },
    { icon: Zap, text: "Tecnología que simplifica" },
    { icon: Shield, text: "Tranquilidad en cada paso" },
  ]

  return (
    <section className="w-full py-20 md:py-28 bg-[#F8F7F3] rounded-3xl shadow-sm mx-auto max-w-[98%] my-4">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0C2D48] text-center mb-16 text-balance">
          Diseñado para que te sientas acompañado.
        </h2>

        <div className="max-w-3xl mx-auto space-y-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2CA6A4]/10 flex items-center justify-center shrink-0">
                <reason.icon className="w-5 h-5 text-[#2CA6A4]" strokeWidth={1.5} />
              </div>
              <span className="text-[#0C2D48] font-medium text-lg">{reason.text}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="mailto:hola@solventa.ar" className="cursor-pointer">
            <Button className="rounded-full bg-[#0C2D48] text-white hover:bg-[#0a2438] transition-all duration-300 cursor-pointer px-8 py-6 text-base font-medium">
              Contactanos
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
