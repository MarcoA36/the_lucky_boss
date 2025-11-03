import { Button } from "@/components/ui/button"
import { Play, Music2 } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-primary/20 z-10" />
        <img
          src="/music-studio-recording-equipment-professional.jpg"
          alt="Studio Background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Animated Elements */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <Music2 size={16} />
            <span className="text-sm font-medium">Socio de Machi Records</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-secondary-foreground mb-6 text-balance leading-tight">
            The Lucky Boss
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-secondary-foreground/90 mb-4 font-medium">
            Producción Musical Profesional
          </p>

          <p className="text-lg md:text-xl text-secondary-foreground/70 mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
            Del barrio al estudio, creando el sonido de una nueva generación
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 h-auto">
              Producí tu Próximo Hit
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 h-auto border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10 bg-transparent"
            >
              <Play size={20} className="mr-2" />
              Escuchá Nuestros Trabajos
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-secondary-foreground/70">Producciones</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">30+</div>
              <div className="text-sm text-secondary-foreground/70">Artistas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5+</div>
              <div className="text-sm text-secondary-foreground/70">Años</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-secondary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-secondary-foreground/30 rounded-full" />
        </div>
      </div>
    </section>
  )
}
