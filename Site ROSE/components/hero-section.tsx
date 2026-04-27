import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen pt-20 sm:pt-24 pb-12 sm:pb-16 flex items-center bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">Disponível para novos clientes</span>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium leading-tight text-balance text-foreground">
                Rosemary{" "}
                <span className="text-primary">Carvalho</span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl mt-2 text-muted-foreground font-normal tracking-wide">
                  de Jesus
                </span>
              </h1>
              
              <p className="text-xs sm:text-sm uppercase tracking-widest text-primary/80 font-medium">
                Sociedade Unipessoal de Advocacia
              </p>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Advogada com atuação estratégica nas áreas{" "}
                <span className="text-primary font-medium">Empresarial</span>,{" "}
                <span className="text-primary font-medium">Trabalhista</span> e{" "}
                <span className="text-primary font-medium">do Consumidor</span>.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="https://wa.me/5571983999524"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5"
                >
                  Agende uma Consulta
                </Link>
                <Link
                  href="#sobre"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-foreground border border-border bg-card rounded-full hover:border-primary/50 hover:text-primary transition-all hover:shadow-lg"
                >
                  Saiba Mais
                </Link>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 rounded-3xl blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
                <Image
                  src="/images/rosemary-standing.png"
                  alt="Rosemary Carvalho de Jesus - Advogada"
                  width={500}
                  height={600}
                  className="object-cover w-full max-w-md lg:max-w-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
