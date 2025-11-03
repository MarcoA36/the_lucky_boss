import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

const posts = [
  {
    id: "prepararte-primera-sesion",
    title: "Cómo Prepararte para tu Primera Sesión de Grabación",
    excerpt: "Tips esenciales para que tu primera sesión en el estudio sea un éxito y aproveches al máximo el tiempo.",
    date: "15 Oct 2024",
    readTime: "5 min",
    image: "/recording-studio-microphone-session.jpg",
    category: "Consejos",
  },
  {
    id: "plugins-produccion",
    title: "Los Plugins que Uso en Cada Producción",
    excerpt:
      "Una mirada a las herramientas digitales que me ayudan a conseguir ese sonido profesional en cada proyecto.",
    date: "8 Oct 2024",
    readTime: "7 min",
    image: "/music-production-software-plugins.jpg",
    category: "Herramientas",
  },
  {
    id: "idea-al-hit",
    title: "De la Idea al Hit: El Proceso Creativo",
    excerpt: "Cómo transformo una idea simple en una producción completa lista para las plataformas.",
    date: "1 Oct 2024",
    readTime: "6 min",
    image: "/music-producer-working-creative-process.jpg",
    category: "Proceso",
  },
  {
    id: "mezcla-profesional",
    title: "Secretos de una Mezcla Profesional",
    excerpt: "Las técnicas que uso para que tus temas suenen potentes en cualquier dispositivo.",
    date: "24 Sep 2024",
    readTime: "8 min",
    image: "/audio-mixing-console-professional-studio.jpg",
    category: "Técnica",
  },
  {
    id: "errores-comunes",
    title: "5 Errores que Cometen los Artistas Nuevos",
    excerpt: "Aprende de los errores más comunes para no perder tiempo ni dinero en tu carrera musical.",
    date: "17 Sep 2024",
    readTime: "5 min",
    image: "/music-artist-learning-mistakes.jpg",
    category: "Consejos",
  },
  {
    id: "sonido-urbano",
    title: "Cómo Lograr el Sonido Urbano Argentino",
    excerpt: "Las características únicas del sonido urbano local y cómo capturarlo en tus producciones.",
    date: "10 Sep 2024",
    readTime: "6 min",
    image: "/argentine-urban-music-culture-street.jpg",
    category: "Estilo",
  },
]

const categories = ["Todos", "Consejos", "Herramientas", "Proceso", "Técnica", "Estilo"]

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <span className="text-sm font-medium">Diario de Estudio</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Experiencias y Aprendizajes</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comparto mi día a día en el estudio, herramientas que uso y consejos para artistas
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === "Todos" ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`}>
                <Card className="overflow-hidden group bg-card hover:shadow-xl transition-all duration-300 h-full cursor-pointer">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors text-balance">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">{post.excerpt}</p>

                    <div className="flex items-center text-primary font-medium group/btn">
                      <span>Leer más</span>
                      <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
