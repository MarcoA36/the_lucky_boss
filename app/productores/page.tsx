"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { BlogSection } from "./components/blog"

export default function ProductoresPage() {
  // YouTube videos with IDs and titles
  const youtubeVideos = [
    {
      id: "AfgqIKwsyJk",
      title: "Cumbia base en Fl Studio 20 - Tutorial",
    },
    {
      id: "n9TPbWVualc",
      title: "Como configurar multichanel en korg M1 y Fl Studio 20",
    },
    {
      id: "80xqT44z3YE",
      title: "Como Automatizar diferentes tempos en una pista de audio - Fl Studio 20",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Recursos para <span className="text-primary">Productores</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tutoriales, tips de producción y las últimas novedades del mundo de la música urbana
            </p>
          </div>
        </div>
      </section>

      {/* YouTube Videos Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Últimos Videos</h2>
              <p className="text-muted-foreground text-lg">Tutoriales y contenido exclusivo de producción musical</p>
            </div>
            <a
              href="https://www.youtube.com/@studioluckyboss"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
            >
              Ver Canal
              <ExternalLink size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {youtubeVideos.map((video, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-video overflow-hidden">
                  {/* Embed the YouTube iframe */}
                  <iframe
                    width="100%"
                    height="315"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    frameBorder="0"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <BlogSection />

      <Footer />
    </main>
  )
}
