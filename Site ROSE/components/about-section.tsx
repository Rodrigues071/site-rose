import Image from "next/image"
import { Quote } from "lucide-react"

export function AboutSection() {
  return (
    <section id="sobre" className="py-16 sm:py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-3xl blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-xl">
              <Image
                src="/images/rosemary-about.png"
                alt="Rosemary Carvalho de Jesus em seu escritório"
                width={600}
                height={700}
                className="object-cover w-full"
              />
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-sm uppercase tracking-widest text-primary font-medium">Sobre Mim</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-foreground">
                Advocacia clara, direta e eficiente
              </h2>
            </div>
            
            <div className="relative bg-secondary/50 rounded-2xl p-6 border border-border">
              <Quote className="w-8 h-8 text-primary/30 mb-3" />
              <blockquote className="text-lg sm:text-xl leading-relaxed text-foreground italic">
                Meu compromisso é oferecer uma advocacia clara, direta e eficiente — sem juridiquês e com total transparência.
              </blockquote>
            </div>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Possuo pós-graduação em Processo Penal, Direito Militar e Direito de Família, trazendo uma visão ampla para cada caso.
              </p>
              <p>
                Se você busca segurança jurídica com comunicação simples e objetiva, estou pronta para te ajudar.
              </p>
            </div>
            
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-primary/10 border-2 border-card flex items-center justify-center"
                  >
                    <span className="text-xs text-primary/70">+</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Mais de <span className="text-primary font-semibold">100+</span> clientes atendidos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
