import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Play, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Noche de Barrio",
    artist: "MC Flow",
    genre: "Cumbia Urbana",
    year: "2024",
    image: "/urban-music-album-cover-neon-lights.jpg",
    description:
      "Un tema que fusiona la cumbia tradicional con beats modernos, capturando la esencia de las noches en el barrio.",
    platforms: ["Spotify", "YouTube"],
  },
  {
    title: "Sin Frenos",
    artist: "Lía Trap",
    genre: "Trap Latino",
    year: "2024",
    image: "/trap-music-album-cover-urban-style.jpg",
    description: "Producción agresiva con 808s potentes y una mezcla que destaca en cualquier plataforma de streaming.",
    platforms: ["Spotify", "YouTube"],
  },
  {
    title: "Verano Eterno",
    artist: "Los Pibes del Sur",
    genre: "Reggaeton",
    year: "2023",
    image: "/reggaeton-summer-album-cover-beach-vibes.jpg",
    description:
      "Hit veraniego que alcanzó más de 500K reproducciones en Spotify. Mezcla cristalina y mastering optimizado.",
    platforms: ["Spotify", "YouTube", "Apple Music"],
  },
  {
    title: "Calle y Corazón",
    artist: "Dante RKT",
    genre: "RKT",
    year: "2023",
    image: "/rkt-music-album-cover-street-art.jpg",
    description: "EP completo de 4 temas que llevó al artista de 0 a 100K seguidores en Instagram.",
    platforms: ["Spotify", "YouTube"],
  },
  {
    title: "Madrugada",
    artist: "Karina La Voz",
    genre: "Cumbia Pop",
    year: "2023",
    image: "/cumbia-pop-album-cover-night-city.jpg",
    description: "Colaboración que mezcló cumbia con elementos pop, logrando un sonido fresco y comercial.",
    platforms: ["Spotify", "YouTube"],
  },
  {
    title: "Fuego y Hielo",
    artist: "Doble Impacto",
    genre: "Trap",
    year: "2024",
    image: "/trap-duo-album-cover-fire-ice-contrast.jpg",
    description: "Producción para dúo emergente con un sonido único que combina melodías frías con beats calientes.",
    platforms: ["Spotify", "SoundCloud"],
  },
]

const genres = ["Todos", "Cumbia", "Trap", "Reggaeton", "RKT"]

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium">Portfolio</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Proyectos que Suenan</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Una selección de los trabajos más recientes y destacados del estudio
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {genres.map((genre) => (
              <Button key={genre} variant={genre === "Todos" ? "default" : "outline"} className="rounded-full">
                {genre}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden group bg-card hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button size="lg" className="rounded-full">
                      <Play size={20} className="mr-2" />
                      Escuchar
                    </Button>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="inline-block bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">
                      {project.genre}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>

                  <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                  <p className="text-primary font-medium mb-3">{project.artist}</p>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.platforms.map((platform) => (
                      <Button key={platform} variant="outline" size="sm" className="text-xs bg-transparent">
                        <ExternalLink size={12} className="mr-1" />
                        {platform}
                      </Button>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center bg-muted/50 rounded-2xl p-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">¿Quieres que tu Música Suene Así?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Cada proyecto es único y recibe toda mi atención para lograr el mejor resultado posible
            </p>
            <Link href="/#contacto">
              <Button size="lg" className="text-lg px-8 py-6 h-auto">
                Empecemos tu Proyecto
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
