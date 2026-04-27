import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react"
import Link from "next/link"

export function ContactSection() {
  return (
    <section id="contato" className="py-16 sm:py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-sm uppercase tracking-widest text-primary font-medium">Contato</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mt-4 mb-6 text-foreground">
            Vamos conversar?
          </h2>
          <p className="text-lg text-muted-foreground">
            Entre em contato para agendar uma consulta. Estou pronta para ouvir seu caso e encontrar a melhor solução jurídica.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                <Phone className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium mb-1 text-foreground">Telefone / WhatsApp</p>
                <Link 
                  href="https://wa.me/5571983999524"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  (71) 98399-9524
                </Link>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                <Instagram className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium mb-1 text-foreground">Instagram</p>
                <Link 
                  href="https://instagram.com/adv.rosecarvalho"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  @adv.rosecarvalho
                </Link>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                <Mail className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium mb-1 text-foreground">E-mail</p>
                <Link 
                  href="mailto:rosemarycj.adv@outlook.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  rosemarycj.adv@outlook.com
                </Link>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium mb-1 text-foreground">Localização</p>
                <p className="text-muted-foreground">
                  Praça Ministro Antônio Carlos Magalhães, nº 337<br />
                  Buraquinho – Lauro de Freitas/BA<br />
                  CEP: 42.710-400
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                <Clock className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium mb-1 text-foreground">Horário de Atendimento</p>
                <p className="text-muted-foreground">
                  Segunda a Sexta, 9h às 18h
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-background rounded-3xl p-6 sm:p-8 lg:p-10 border border-border shadow-xl">
            <h3 className="font-serif text-2xl font-medium mb-6 text-foreground">Envie uma mensagem</h3>
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                  Nome completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  placeholder="seu@email.com"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  placeholder="(00) 00000-0000"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                  placeholder="Descreva brevemente seu caso..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full py-4 px-6 text-base font-medium text-primary-foreground bg-primary rounded-xl hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
