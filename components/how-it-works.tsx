import { MessageSquare, Calculator, CreditCard } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      number: "1",
      icon: MessageSquare,
      title: "Hablás por chat",
      description: "Un asistente te guía paso a paso. Sin presiones.",
    },
    {
      number: "2",
      icon: Calculator,
      title: "Acordás el monto a pagar",
      description: "Ves el detalle actualizado y elegís tu mejor opción.",
    },
    {
      number: "3",
      icon: CreditCard,
      title: "Pagás mediante un link seguro",
      description: "Recibís un enlace protegido para completar el pago.",
    },
  ]

  return (
    <section className="w-full py-20 md:py-28 bg-white rounded-3xl shadow-sm mx-auto max-w-[98%] my-4">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0C2D48] text-center mb-16 text-balance">
          En 3 pasos, sin complicaciones.
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connection line for desktop */}
            <div className="hidden md:block absolute top-14 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-[#0C2D48] via-[#2CA6A4] to-[#2CA6A4]" />

            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center relative">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#0C2D48] to-[#2CA6A4] flex items-center justify-center mb-6 shadow-lg relative z-10">
                  <step.icon className="w-12 h-12 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-bold text-[#2CA6A4] mb-2">Paso {step.number}</span>
                <h3 className="text-xl font-bold text-[#0C2D48] mb-3">{step.title}</h3>
                <p className="text-[#0C2D48]/70 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
