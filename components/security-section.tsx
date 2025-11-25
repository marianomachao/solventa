import { Link2, Lock, FileCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SecuritySection() {
  const securityItems = [
    { icon: Link2, text: "Links seguros" },
    { icon: Lock, text: "Encriptación" },
    { icon: FileCheck, text: "Cumplimiento normativo" },
  ]

  return (
    <section className="w-full py-20 md:py-28 bg-white rounded-3xl shadow-sm mx-auto max-w-[98%] my-4">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-[#2CA6A4]/10 flex items-center justify-center mx-auto mb-8">
            <Lock className="w-10 h-10 text-[#2CA6A4]" strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0C2D48] mb-6 text-balance">
            Tu información, siempre protegida.
          </h2>
          <p className="text-[#0C2D48]/70 text-lg mb-12 max-w-2xl mx-auto">
            La seguridad de tus datos es nuestra prioridad.
          </p>

          <div className="grid grid-cols-3 gap-6 mb-12">
            {securityItems.map((item, index) => (
              <div key={index} className="flex flex-col items-center p-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F8F7F3] flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-[#0C2D48]" strokeWidth={1.5} />
                </div>
                <span className="text-[#0C2D48] font-medium text-sm">{item.text}</span>
              </div>
            ))}
          </div>

          <a href="mailto:hola@solventa.ar" className="cursor-pointer">
            <Button
              variant="outline"
              className="rounded-full border-2 border-[#2CA6A4] text-[#2CA6A4] hover:bg-[#2CA6A4] hover:text-white transition-all duration-300 bg-transparent cursor-pointer px-8 py-6 text-base font-medium"
            >
              Contactanos
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
