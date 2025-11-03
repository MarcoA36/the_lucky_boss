import { Instagram, Youtube, Music, Facebook } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/theluckyBoss-logo-iTBhzdGbcI1tk19q1pHOnnkgnPW0ql.jpg"
              alt="The Lucky Boss"
              width={150}
              height={50}
              className="h-12 w-auto mb-4"
            />
            <p className="text-secondary-foreground/70 mb-4 max-w-md leading-relaxed">
              Producción musical profesional para la nueva generación de artistas urbanos. Socio de Machi Records.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Spotify"
              >
                <Music size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-foreground/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Sobre Mí
                </a>
              </li>
              <li>
                <a href="#services" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#blog" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li className="text-secondary-foreground/70">Producción Musical</li>
              <li className="text-secondary-foreground/70">Grabación</li>
              <li className="text-secondary-foreground/70">Mezcla</li>
              <li className="text-secondary-foreground/70">Consultoría</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-secondary-foreground/70 text-sm">
              © 2025 The Lucky Boss. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                Privacidad
              </a>
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors">
                Términos
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
