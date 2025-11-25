import { Button } from "@/components/ui/button"
import { Bot, MessagesSquare, Wallet, Database, BarChart3 } from "lucide-react"

export function ForBusinesses() {
  const features = [
    { icon: Bot, text: "Bots personalizados" },
    { icon: MessagesSquare, text: "Conversación omnicanal" },
    { icon: Wallet, text: "Opciones de pago flexibles" },
    { icon: Database, text: "Integración con CRMs" },
    { icon: BarChart3, text: "Reportes en tiempo real" },
  ]

  return (
    <section
      id="empresas"
      className="w-full py-20 md:py-28 bg-[#0C2D48] rounded-3xl shadow-md mx-auto max-w-[98%] my-4"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-[#2CA6A4]/20 text-[#2CA6A4] px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            Para empresas
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
            Ayudamos a empresas a mejorar sus tasas de recupero.
          </h2>
          <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto">
            Tecnología de cobranza moderna, empática y efectiva.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur rounded-2xl p-5 flex flex-col items-center text-center border border-white/10 hover:bg-white/10 transition-colors duration-300"
              >
                <feature.icon className="w-8 h-8 text-[#2CA6A4] mb-3" strokeWidth={1.5} />
                <span className="text-white text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          <a href="mailto:hola@solventa.ar" className="cursor-pointer">
            <Button
              size="lg"
              className="bg-[#2CA6A4] hover:bg-[#259492] text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              Solicitar demo
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
