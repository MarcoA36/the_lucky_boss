import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Music, Mic2, Radio, Award, Users, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <span className="text-sm font-medium">Sobre Mí</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">De la Calle al Estudio Profesional</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">Mi viaje en la producción musical urbana</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="/music-producer-in-professional-studio.jpg"
                  alt="The Lucky Boss en el estudio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center space-y-6">
                <h2 className="text-3xl font-bold">Mi Historia</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Empecé produciendo en mi habitación con equipos básicos, aprendiendo cada día y perfeccionando mi
                  sonido. Lo que comenzó como una pasión se convirtió en mi profesión.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Hoy trabajo desde un estudio profesional, pero nunca olvidé mis raíces. Entiendo perfectamente el
                  camino del artista emergente porque yo también lo recorrí.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Como socio de Machi Records, combino la autenticidad del underground con la calidad profesional que
                  merecen tus proyectos.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-16">
              <Card className="p-6 text-center bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Music className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-2">500+</h3>
                <p className="text-muted-foreground">Producciones Realizadas</p>
              </Card>
              <Card className="p-6 text-center bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-2">200+</h3>
                <p className="text-muted-foreground">Artistas Trabajados</p>
              </Card>
              <Card className="p-6 text-center bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-2">8+</h3>
                <p className="text-muted-foreground">Años de Experiencia</p>
              </Card>
            </div>

            <div className="bg-muted/50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold mb-8">Mi Especialidad</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mic2 className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Géneros Urbanos</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Especializado en cumbia, reggaeton, trap y música urbana argentina. Conozco el sonido que funciona
                      en la calle.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Radio className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Sonido Profesional</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Equipamiento de última generación y técnicas profesionales para que tu música suene lista para
                      plataformas y radio.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Calidad Garantizada</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Cada proyecto recibe la misma dedicación y profesionalismo, sin importar el presupuesto o la etapa
                      de tu carrera.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Music className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Visión Artística</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      No solo produzco, te ayudo a desarrollar tu sonido único y a encontrar tu identidad artística.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">¿Listo para Trabajar Juntos?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Hablemos de tu proyecto y cómo puedo ayudarte a llevar tu música al siguiente nivel
              </p>
              <Link href="/#contacto">
                <Button size="lg" className="text-lg px-8 py-6 h-auto">
                  Contactar Ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
