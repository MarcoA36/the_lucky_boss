"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { ExternalLink } from "lucide-react"

interface BlogPost {
  title: string
  url: string
  excerpt: string
  date: string
  image: string
}

export function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const res = await fetch("/api/blog")
        const data = await res.json()
        setPosts(data.slice(0, 6)) // traer solo los últimos 6
      } catch (error) {
        console.error("Error al obtener los posts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogPosts()
  }, [])

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-2">Plugins y herramientas para productores</h2>
            <p className="text-muted-foreground text-lg">
              Visita el blog para descubrir todo tipo de herramientas, plugins, samples y DAWs para tus proyectos de producción musical.
            </p>
          </div>
          <a
            href="https://theluckyboss.ar/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
          >
            Ver Sitio Web
            <ExternalLink size={16} />
          </a>
        </div>

        {loading ? (
          <p>Cargando...</p>
        ) : posts.length === 0 ? (
          <p>No se encontraron resultados</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={() => window.open(post.url, "_blank")}
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                  <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-primary font-semibold mt-4 group-hover:gap-3 transition-all">
                    Leer más
                    <ExternalLink size={16} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
