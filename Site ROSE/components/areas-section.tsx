import { Briefcase, Users, ShieldCheck, Scale, Heart, Gavel } from "lucide-react"

const areas = [
  {
    icon: Briefcase,
    title: "Direito Empresarial",
    description: "Assessoria jurídica para empresas, contratos comerciais, societário e compliance.",
  },
  {
    icon: Users,
    title: "Direito Trabalhista",
    description: "Defesa de direitos trabalhistas, ações judiciais e acordos extrajudiciais.",
  },
  {
    icon: ShieldCheck,
    title: "Direito do Consumidor",
    description: "Proteção dos seus direitos como consumidor em relações de consumo.",
  },
  {
    icon: Scale,
    title: "Processo Penal",
    description: "Atuação em processos penais com estratégia e dedicação à defesa.",
  },
  {
    icon: Heart,
    title: "Direito de Família",
    description: "Divórcios, guarda, pensão alimentícia e inventários com sensibilidade.",
  },
  {
    icon: Gavel,
    title: "Direito Militar",
    description: "Assessoria especializada em questões jurídicas militares.",
  },
]

export function AreasSection() {
  return (
    <section id="areas" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-sm uppercase tracking-widest text-primary font-medium">Especialidades</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mt-4 mb-6 text-balance text-foreground">
            Áreas de Atuação
          </h2>
          <p className="text-lg text-muted-foreground">
            Atuação estratégica e personalizada em diversas áreas do Direito, sempre com foco na solução eficiente do seu problema.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area) => (
            <div
              key={area.title}
              className="group p-6 sm:p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                <area.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-xl font-medium mb-3 text-foreground group-hover:text-primary transition-colors">{area.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
