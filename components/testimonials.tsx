import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: 'Matías "MC Flow" González',
    role: "Artista de Cumbia Urbana",
    content:
      "Trabajar con The Lucky Boss fue un antes y después en mi carrera. Entendió mi visión y la llevó a otro nivel. El sonido quedó profesional y competitivo.",
    rating: 5,
    image: "/young-male-artist-portrait.jpg",
  },
  {
    name: 'Luciana "La Reina" Martínez',
    role: "Cantante de Reggaetón",
    content:
      "No solo es un excelente productor, sino que te acompaña en todo el proceso. Me ayudó a encontrar mi sonido y a sentirme segura en el estudio.",
    rating: 5,
    image: "/female-singer-portrait-urban.jpg",
  },
  {
    name: 'Javier "Trap King" Rodríguez',
    role: "Productor y Artista",
    content:
      "La mezcla que hizo de mi último tema superó todas mis expectativas. Suena increíble en todas las plataformas. Totalmente recomendado.",
    rating: 5,
    image: "/male-rapper-portrait-sunglasses.jpg",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium">Testimonios</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Lo que Dicen los Artistas</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">La confianza de quienes ya trabajaron conmigo</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 bg-card hover:shadow-xl transition-shadow">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>

              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
