import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Music, Mic2, Sliders, Lightbulb, Clock, DollarSign } from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Music,
    title: "Producción Musical",
    description: "Creación completa de tu tema desde cero",
    features: [
      "Composición de beats y melodías",
      "Arreglos profesionales",
      "Programación de instrumentos virtuales",
      "Diseño de sonido único",
      "Hasta 3 revisiones incluidas",
    ],
    price: "Desde $50.000 ARS",
  },
  {
    icon: Mic2,
    title: "Grabación Profesional",
    description: "Captura tu voz con calidad de estudio",
    features: [
      "Estudio acondicionado acústicamente",
      "Micrófonos de alta gama",
      "Dirección vocal profesional",
      "Edición de tomas incluida",
      "Ambiente cómodo y creativo",
    ],
    price: "Desde $30.000 ARS",
  },
  {
    icon: Sliders,
    title: "Mezcla y Mastering",
    description: "Dale el toque final profesional a tu música",
    features: [
      "Mezcla con plugins profesionales",
      "Mastering para plataformas digitales",
      "Corrección de pitch y timing",
      "Balance y ecualización perfecta",
      "Listo para Spotify, YouTube, etc.",
    ],
    price: "Desde $40.000 ARS",
  },
  {
    icon: Lightbulb,
    title: "Consultoría Artística",
    description: "Desarrolla tu identidad y estrategia musical",
    features: [
      "Análisis de tu propuesta artística",
      "Desarrollo de sonido único",
      "Estrategia de lanzamiento",
      "Consejos de producción",
      "Mentoría personalizada",
    ],
    price: "Desde $25.000 ARS",
  },
]

const packages = [
  {
    name: "Paquete Básico",
    description: "Ideal para artistas emergentes",
    price: "$80.000 ARS",
    features: ["1 tema completo", "Producción + Grabación", "Mezcla básica", "2 revisiones", "Entrega en 7 días"],
  },
  {
    name: "Paquete Profesional",
    description: "Para proyectos más ambiciosos",
    price: "$150.000 ARS",
    featured: true,
    features: [
      "1 tema completo",
      "Producción premium",
      "Grabación + Mezcla + Mastering",
      "Revisiones ilimitadas",
      "Consultoría incluida",
      "Entrega en 10 días",
    ],
  },
  {
    name: "Paquete EP",
    description: "Para lanzar tu proyecto completo",
    price: "$400.000 ARS",
    features: [
      "4 temas completos",
      "Producción premium",
      "Grabación + Mezcla + Mastering",
      "Revisiones ilimitadas",
      "Consultoría artística",
      "Arte de portada básico",
      "Entrega en 30 días",
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium">Servicios</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Todo lo que Necesitas para tu Música</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Servicios profesionales adaptados a cada etapa de tu carrera artística
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-24 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="p-8 bg-card hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="text-primary flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-border">
                  <p className="text-2xl font-bold text-primary">{service.price}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="max-w-6xl mx-auto mb-24">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Paquetes Especiales</h2>
              <p className="text-lg text-muted-foreground">
                Ahorra con nuestros paquetes diseñados para proyectos completos
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <Card
                  key={index}
                  className={`p-8 bg-card hover:shadow-xl transition-all duration-300 ${
                    pkg.featured ? "ring-2 ring-primary relative" : ""
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                        Más Popular
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-muted-foreground mb-6">{pkg.description}</p>
                  <p className="text-3xl font-bold text-primary mb-6">{pkg.price}</p>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="text-primary flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/#contacto">
                    <Button className="w-full" variant={pkg.featured ? "default" : "outline"} size="lg">
                      Contratar Ahora
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          <div className="bg-muted/50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Tiempos de Entrega</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Trabajamos con plazos realistas para garantizar calidad. Servicios urgentes disponibles con recargo
                    del 30%.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Formas de Pago</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Aceptamos transferencia bancaria, MercadoPago y efectivo. Planes de pago disponibles para proyectos
                    grandes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
