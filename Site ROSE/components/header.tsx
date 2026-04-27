"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border" 
        : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full border-2 border-primary flex items-center justify-center relative bg-card shadow-sm">
              <span className="text-primary font-serif text-base font-semibold tracking-tight">RJ</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-sm sm:text-base font-medium text-foreground tracking-wide">
                Rosemary Carvalho
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground tracking-wider uppercase">
                Advocacia
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#sobre" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Sobre
            </Link>
            <Link href="#areas" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Áreas de Atuação
            </Link>
            <Link href="#contato" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Contato
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="https://wa.me/5571983999524"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              Fale Comigo
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-card/95 backdrop-blur-md">
            <nav className="flex flex-col gap-4">
              <Link 
                href="#sobre" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
              <Link 
                href="#areas" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Áreas de Atuação
              </Link>
              <Link 
                href="#contato" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </Link>
              <Link
                href="https://wa.me/5571983999524"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-colors w-fit"
                onClick={() => setIsMenuOpen(false)}
              >
                Fale Comigo
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
