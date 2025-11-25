import Image from "next/image"

export function Footer() {
  return (
    <footer className="w-full py-10 bg-[#F8F7F3] border-t border-[#0C2D48]/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Image
            src="/images/chatgpt-20image-2025-20nov-202025-2c-2002-50-56-20p.png"
            alt="Solventa"
            width={140}
            height={38}
            className="h-8 w-auto"
          />
          {/* Removed button Contáctanos, simplified footer */}
          <p className="text-[#0C2D48]/60 text-sm text-center md:text-right">
            Solventa.ar © 2025 — La forma simple, humana y segura de ponerte al día.
          </p>
        </div>
      </div>
    </footer>
  )
}
