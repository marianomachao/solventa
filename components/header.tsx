"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F8F7F3]/90 backdrop-blur-md border-b border-[#0C2D48]/5 shadow-md">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Image
            src="/images/chatgpt-20image-2025-20nov-202025-2c-2002-50-56-20p.png"
            alt="Solventa"
            width={180}
            height={46}
            className="h-10 md:h-12 w-auto"
            priority
          />

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-[#0C2D48]/70 hover:text-[#0C2D48] font-medium transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("empresas")}
              className="text-[#0C2D48]/70 hover:text-[#0C2D48] font-medium transition-colors cursor-pointer"
            >
              Empresas
            </button>
            <button
              onClick={() => scrollToSection("saber-mas")}
              className="text-[#0C2D48]/70 hover:text-[#0C2D48] font-medium transition-colors cursor-pointer"
            >
              Saber más
            </button>
          </nav>
        </div>

        <a href="mailto:hola@solventa.ar" className="cursor-pointer">
          <Button
            variant="outline"
            className="rounded-full border-2 border-[#0C2D48] text-[#0C2D48] hover:bg-[#0C2D48] hover:text-white transition-all duration-300 bg-transparent cursor-pointer"
          >
            Contacto
          </Button>
        </a>
      </div>
    </header>
  )
}
