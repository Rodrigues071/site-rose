import Link from "next/link"
import { Instagram, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-primary-foreground/50 flex items-center justify-center relative bg-primary-foreground/10">
              <span className="text-primary-foreground font-serif text-lg font-semibold tracking-tight">RJ</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-sm font-medium text-primary-foreground tracking-wide">
                Rosemary Carvalho de Jesus
              </span>
              <span className="text-[10px] text-primary-foreground/70 tracking-widest uppercase">
                Sociedade Unipessoal de Advocacia
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              href="https://instagram.com/adv.rosecarvalho"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors border border-primary-foreground/20"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 text-primary-foreground" />
            </Link>
            <Link
              href="https://wa.me/5571983999524"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors border border-primary-foreground/20"
              aria-label="WhatsApp"
            >
              <Phone className="w-5 h-5 text-primary-foreground" />
            </Link>
            <Link
              href="mailto:rosemarycj.adv@outlook.com"
              className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors border border-primary-foreground/20"
              aria-label="E-mail"
            >
              <Mail className="w-5 h-5 text-primary-foreground" />
            </Link>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Rosemary Carvalho de Jesus. Todos os direitos reservados.</p>
          <p>Lauro de Freitas/BA</p>
        </div>
      </div>
    </footer>
  )
}
