import { Eye, FileText, Link2, Receipt } from "lucide-react"
import { Card } from "@/components/ui/card"

function WhatsAppIcon({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth || 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

export function WhatIsSolventa() {
  const benefits = [
    { icon: WhatsAppIcon, text: "Resolver todo por WhatsApp" },
    { icon: Eye, text: "Ver tu monto actualizado con claridad" },
    { icon: FileText, text: "Acordar un plan que puedas cumplir" },
    { icon: Link2, text: "Pagar con un link seguro" },
    { icon: Receipt, text: "Recibir comprobante al instante" },
  ]

  return (
    <section
      id="saber-mas"
      className="w-full py-20 md:py-28 bg-[#F8F7F3] rounded-3xl shadow-sm mx-auto max-w-[98%] my-4"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0C2D48] text-center mb-6 text-balance">
          La forma más simple y humana de ponerte al día.
        </h2>
        <p className="text-[#0C2D48]/60 text-center mb-16 text-lg max-w-2xl mx-auto">
          Todo lo que necesitás para regularizar tu situación, en un solo lugar.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="bg-white border-0 shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col items-center text-center group hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0C2D48]/5 group-hover:bg-[#2CA6A4]/10 flex items-center justify-center mb-4 transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-[#2CA6A4]" strokeWidth={1.5} />
              </div>
              <p className="text-[#0C2D48] font-medium text-sm">{benefit.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
