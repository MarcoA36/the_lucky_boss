import { Card } from "@/components/ui/card"
import { Music, Mic, Headphones, Users } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
              <img
                src="/music-producer-working-in-studio-urban-style.jpg"
                alt="The Lucky Boss en el estudio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm">Pasión</div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium">Sobre The Lucky Boss</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">De la Pasión al Profesionalismo</h2>

            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Soy productor musical argentino y socio de{" "}
                <span className="text-primary font-semibold">Machi Records</span>, especializado en los géneros urbanos
                que están marcando la escena: cumbia, reggaetón y trap.
              </p>

              <p>
                Empecé desde abajo, con producciones caseras y mucha pasión. Hoy, cada proyecto refleja años de
                aprendizaje, inversión en equipo profesional y un compromiso real con cada artista que confía en mi
                trabajo.
              </p>

              <p>
                Mi objetivo es claro: convertir este estudio en un referente de la escena urbana, donde cada producción
                suene con la calidad que los artistas merecen y el mercado exige.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <Card className="p-4 bg-card hover:shadow-lg transition-shadow">
                <Music className="text-primary mb-2" size={24} />
                <div className="font-semibold">Producción Integral</div>
                <div className="text-sm text-muted-foreground">De la idea al master</div>
              </Card>
              <Card className="p-4 bg-card hover:shadow-lg transition-shadow">
                <Mic className="text-primary mb-2" size={24} />
                <div className="font-semibold">Grabación Pro</div>
                <div className="text-sm text-muted-foreground">Voces e instrumentos</div>
              </Card>
              <Card className="p-4 bg-card hover:shadow-lg transition-shadow">
                <Headphones className="text-primary mb-2" size={24} />
                <div className="font-semibold">Mezcla Profesional</div>
                <div className="text-sm text-muted-foreground">Sonido competitivo</div>
              </Card>
              <Card className="p-4 bg-card hover:shadow-lg transition-shadow">
                <Users className="text-primary mb-2" size={24} />
                <div className="font-semibold">Consultoría</div>
                <div className="text-sm text-muted-foreground">Acompañamiento artístico</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
