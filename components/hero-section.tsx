import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="w-full min-h-[90vh] bg-gradient-to-br from-[#D4ECEB] via-[#E8F4F4] to-[#F8F7F3] flex items-center relative overflow-hidden pt-24"
    >
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0C2D48] leading-tight mb-6 text-balance">
              Pagar tus deudas, más fácil que nunca.
            </h1>
            <p className="text-lg md:text-xl text-[#0C2D48]/70 mb-10 max-w-xl">
              A tu ritmo, de manera segura y sin complicaciones.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="mailto:hola@solventa.ar" className="cursor-pointer">
                <Button
                  size="lg"
                  className="bg-[#0C2D48] hover:bg-[#0a2439] text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
                >
                  Solicitá una demo
                </Button>
              </a>
              <a href="#saber-mas" className="cursor-pointer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#0C2D48] text-[#0C2D48] bg-transparent hover:bg-[#0C2D48] hover:text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-300 cursor-pointer"
                >
                  Saber más
                </Button>
              </a>
            </div>
          </div>

          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[4/5]">
              <Image
                src="/images/manos-que-sostienen-una-tarjeta-de-credito-usando-la-computadora-portatil-y-el-telefono-movil-para-las-compras-en-linea.jpg"
                alt="Persona realizando pago seguro con celular y tarjeta"
                fill
                className="object-cover rounded-3xl shadow-2xl"
                priority
              />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-[#2CA6A4]/10 to-[#0C2D48]/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
