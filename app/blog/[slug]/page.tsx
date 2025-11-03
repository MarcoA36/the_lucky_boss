import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"

export default function BlogPost() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <article className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog">
              <Button variant="ghost" className="mb-8 -ml-4">
                <ArrowLeft size={20} className="mr-2" />
                Volver al Blog
              </Button>
            </Link>

            <div className="mb-8">
              <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                Consejos
              </span>

              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                Cómo Prepararte para tu Primera Sesión de Grabación
              </h1>

              <div className="flex items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>15 Oct 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>5 min de lectura</span>
                </div>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                <img
                  src="/recording-studio-microphone-professional-session.jpg"
                  alt="Sesión de grabación profesional"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Tu primera sesión de grabación puede ser intimidante, pero con la preparación adecuada, puede
                convertirse en una experiencia increíble y productiva. Aquí te comparto los consejos más importantes que
                he aprendido después de años trabajando con artistas emergentes.
              </p>

              <h2 className="text-3xl font-bold mt-12 mb-6">1. Practica tu Tema Hasta Conocerlo de Memoria</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Esto puede parecer obvio, pero no te imaginas cuántos artistas llegan al estudio sin tener su tema
                completamente dominado. El tiempo de estudio es caro y cada minuto cuenta. Practica tu letra hasta que
                puedas rapearla o cantarla sin pensar, incluso cuando estés nervioso.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                <strong>Tip pro:</strong> Grábate en tu celular varias veces antes de la sesión. Escucha esas
                grabaciones y identifica las partes donde tropiezas o pierdes el ritmo. Trabaja específicamente en esas
                secciones.
              </p>

              <h2 className="text-3xl font-bold mt-12 mb-6">2. Cuida tu Voz el Día Anterior</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Tu voz es tu instrumento principal. El día antes de la sesión:
              </p>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-muted-foreground">
                <li>Evita gritar o forzar tu voz</li>
                <li>No fumes ni bebas alcohol</li>
                <li>Mantente hidratado (agua a temperatura ambiente)</li>
                <li>Duerme bien (mínimo 7-8 horas)</li>
                <li>Evita comidas muy pesadas o lácteos antes de grabar</li>
              </ul>

              <h2 className="text-3xl font-bold mt-12 mb-6">3. Llega con Referencias Claras</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Si tienes una idea específica de cómo quieres que suene tu tema, trae referencias. Pueden ser canciones
                que te gusten, efectos vocales específicos, o incluso demos que hayas grabado en tu casa. Esto me ayuda
                a entender tu visión y trabajar más eficientemente.
              </p>

              <h2 className="text-3xl font-bold mt-12 mb-6">4. Llega Temprano y Relajado</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Llegar con tiempo te permite familiarizarte con el estudio, hacer un calentamiento vocal adecuado y
                entrar en el mood correcto. Los nervios son normales, pero la prisa y el estrés se notan en la
                grabación.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                En mi estudio siempre hay un ambiente relajado. Podemos charlar un rato, tomar algo, y cuando te sientas
                cómodo, empezamos a grabar.
              </p>

              <h2 className="text-3xl font-bold mt-12 mb-6">5. Confía en el Proceso</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Es normal que las primeras tomas no salgan perfectas. De hecho, casi nunca salen perfectas. La grabación
                es un proceso iterativo donde vamos puliendo cada sección hasta que suene exactamente como querés.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                No te frustres si tenemos que repetir una parte varias veces. Eso es completamente normal y parte del
                trabajo. Mi rol es guiarte y ayudarte a sacar tu mejor versión.
              </p>

              <h2 className="text-3xl font-bold mt-12 mb-6">Bonus: Qué Traer a la Sesión</h2>
              <ul className="list-disc pl-6 mb-6 space-y-2 text-muted-foreground">
                <li>Tu letra impresa o en el celular (con batería cargada)</li>
                <li>Agua (te la voy a ofrecer, pero nunca está de más)</li>
                <li>Referencias musicales si las tenés</li>
                <li>Buena energía y ganas de trabajar</li>
              </ul>

              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg mt-12">
                <p className="text-lg font-medium mb-2">Recordá:</p>
                <p className="text-muted-foreground leading-relaxed">
                  El estudio es un espacio creativo y seguro. No hay preguntas tontas ni errores imperdonables. Estamos
                  acá para hacer música juntos y que tu visión se haga realidad. ¡Vamos a romperla!
                </p>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Compartir este artículo</p>
                  <Button variant="outline" size="sm">
                    <Share2 size={16} className="mr-2" />
                    Compartir
                  </Button>
                </div>
                <Link href="/blog">
                  <Button variant="outline">Ver Más Artículos</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
