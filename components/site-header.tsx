"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, Phone } from 'lucide-react'
import { cn } from "@/lib/utils"

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  const linkClass =
    "text-sm hover:text-foreground/90 text-muted-foreground transition-colors"

  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <>
      <a href="#about" className={linkClass} onClick={onClick}>
        About
      </a>
      <a href="#services" className={linkClass} onClick={onClick}>
        Services
      </a>
      <a href="#contact" className={linkClass} onClick={onClick}>
        Contact
      </a>
    </>
  )

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "h-16 w-full border-b",
          "bg-white/50 dark:bg-black/40 backdrop-blur-xl",
          "supports-[backdrop-filter]:bg-white/40 dark:supports-[backdrop-filter]:bg-black/30"
        )}
      >
        <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            {/* Use Source URL directly for the logo */}
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kadesmobile.jpg-scxW41uwz2ikUUzUCIvIURiBv3XwOs.jpeg"
              alt="Kade's Mobile Detailing logo"
              width={36}
              height={36}
              className="rounded-full shadow-sm"
            />
            <span className="font-semibold hidden sm:inline">
              Kade&apos;s Mobile Detailing
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            <NavLinks />
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 hidden sm:flex shadow-md"
            >
              <a href="tel:16197877150">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="md:hidden border-t bg-white/70 dark:bg-black/50 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-4 py-2 grid gap-2">
              <NavLinks onClick={() => setOpen(false)} />
              <Button
                asChild
                className="bg-emerald-600 hover:bg-emerald-700 mt-2 shadow-md"
                onClick={() => setOpen(false)}
              >
                <a href="tel:16197877150">
                  <Phone className="w-4 h-4 mr-2" />
                  (619) 787-7150
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
