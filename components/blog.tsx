import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"

const posts = [
  {
    id: "prepararte-primera-sesion",
    title: "Cómo Prepararte para tu Primera Sesión de Grabación",
    excerpt: "Tips esenciales para que tu primera sesión en el estudio sea un éxito y aproveches al máximo el tiempo.",
    date: "15 Oct 2024",
    image: "/recording-studio-microphone-session.jpg",
    category: "Consejos",
  },
  {
    id: "plugins-produccion",
    title: "Los Plugins que Uso en Cada Producción",
    excerpt:
      "Una mirada a las herramientas digitales que me ayudan a conseguir ese sonido profesional en cada proyecto.",
    date: "8 Oct 2024",
    image: "/music-production-software-plugins.jpg",
    category: "Herramientas",
  },
  {
    id: "idea-al-hit",
    title: "De la Idea al Hit: El Proceso Creativo",
    excerpt: "Cómo transformo una idea simple en una producción completa lista para las plataformas.",
    date: "1 Oct 2024",
    image: "/music-producer-working-creative-process.jpg",
    category: "Proceso",
  },
]

export function Blog() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium">Diario de Estudio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Experiencias y Aprendizajes</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comparto mi día a día en el estudio, herramientas que uso y consejos para artistas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {posts.map((post, index) => (
            <Link key={index} href={`/blog/${post.id}`}>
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
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors text-balance">
                    {post.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>

                  <div className="flex items-center text-primary font-medium group/btn">
                    <span>Leer más</span>
                    <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto bg-transparent">
              Ver Todos los Artículos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
