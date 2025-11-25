import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="w-full py-24 md:py-32 bg-gradient-to-br from-[#0C2D48] to-[#1a4a6e] rounded-3xl shadow-md mx-auto max-w-[98%] my-4">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Empezá hoy.</h2>
          <p className="text-white/80 text-xl mb-10">Pagar tu deuda nunca fue tan simple.</p>
          <a href="mailto:hola@solventa.ar" className="cursor-pointer">
            <Button
              size="lg"
              className="bg-[#2CA6A4] hover:bg-[#259492] text-white rounded-full px-10 py-7 text-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              Solicitá una demo
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
