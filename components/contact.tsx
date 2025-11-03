"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Mail, MapPin, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium">Contacto</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Hablemos de tu Proyecto</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Contame tu idea y trabajemos juntos para llevarla al siguiente nivel
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-8 bg-card">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Nombre
                  </label>
                  <Input id="name" placeholder="Tu nombre" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input id="email" type="email" placeholder="tu@email.com" />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium mb-2">
                  Servicio de Interés
                </label>
                <Input id="service" placeholder="Ej: Producción, Mezcla, Grabación" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Contanos sobre tu proyecto
                </label>
                <Textarea id="message" placeholder="Describí tu idea, género musical, referencias, etc." rows={6} />
              </div>

              <Button size="lg" className="w-full bg-primary hover:bg-primary/90">
                Enviar Mensaje
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <MessageSquare className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">WhatsApp</h3>
                  <p className="text-muted-foreground mb-2">La forma más rápida de contactarme</p>
                  <Button className="bg-[#25D366] hover:bg-[#20BA5A] text-white">Escribime por WhatsApp</Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-muted-foreground">contacto@theluckyboss.com</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Ubicación</h3>
                  <p className="text-muted-foreground">Buenos Aires, Argentina</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Horarios</h3>
                  <p className="text-muted-foreground">Lunes a Sábado: 10:00 - 20:00</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
