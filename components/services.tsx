import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Music2, Mic2, Sliders, Lightbulb, ArrowRight } from "lucide-react"
import Link from "next/link";

const services = [
  {
    icon: Music2,
    title: "Producción Musical Integral",
    description:
      "Desde tu idea o demo hasta la versión final lista para plataformas. Arreglos, programación, y dirección musical completa.",
    features: ["Beats originales", "Arreglos profesionales", "Programación MIDI", "Dirección musical"],
  },
  {
    icon: Mic2,
    title: "Grabación de Voces e Instrumentos",
    description: "Sesiones de grabación en un ambiente profesional con equipo de calidad y técnicas probadas.",
    features: ["Grabación de voces", "Instrumentos en vivo", "Edición y afinación", "Ambiente profesional"],
  },
  {
    icon: Sliders,
    title: "Mezcla Profesional",
    description: "Mezcla que hace que tu música suene competitiva en cualquier plataforma y sistema de audio.",
    features: ["Balance y ecualización", "Efectos y procesamiento", "Automatización", "Referencia de mercado"],
  },
  {
    icon: Lightbulb,
    title: "Consultoría y Acompañamiento",
    description: "Te acompaño en todo el proceso creativo, desde la preproducción hasta las decisiones finales.",
    features: ["Asesoramiento artístico", "Feedback constructivo", "Estrategia de producción", "Desarrollo de sonido"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium">Servicios</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Todo lo que Necesitás para tu Música</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Servicios profesionales adaptados a cada etapa de tu proyecto musical
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 group bg-card">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon size={28} className="text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button variant="ghost" className="group/btn p-0 h-auto hover:bg-transparent">
                  <span className="text-primary font-medium">Más información</span>
                  <ArrowRight
                    size={16}
                    className="ml-2 text-primary group-hover/btn:translate-x-1 transition-transform"
                  />
                </Button>
              </Card>
            )
          })}
        </div>

        {/* <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 h-auto">
            Consultá por tu Proyecto
          </Button>
        </div> */}

        <div className="text-center">
          <Link href="/servicios">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 h-auto">
            Consultá por tu Proyecto
          </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
