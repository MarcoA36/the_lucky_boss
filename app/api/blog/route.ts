import { NextResponse } from "next/server"

function cleanText(text: string) {
  if (!text) return ""
  text = text.replace(/<!\[CDATA\[|\]\]>/g, "")
  text = text.replace(/&amp;/g, "&")
             .replace(/&lt;/g, "<")
             .replace(/&gt;/g, ">")
             .replace(/&quot;/g, '"')
             .replace(/&#39;/g, "'")
             .replace(/&#8230;/g, "…")
  return text.trim()
}

export async function GET() {
  try {
    const rssUrl = "https://theluckyboss.ar/feed"
    const response = await fetch(rssUrl)
    const xml = await response.text()

    const items = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/g)).map((match) => {
      const item = match[1]

      const title = cleanText(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] || "")
      const url = item.match(/<link>([\s\S]*?)<\/link>/)?.[1] || ""
      const excerpt = cleanText(item.match(/<description>([\s\S]*?)<\/description>/)?.[1] || "")
      const dateRaw = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || ""
      const date = dateRaw ? new Date(dateRaw).toLocaleString("es-AR", { dateStyle: "long", timeStyle: "short" }) : ""

      // Intentar obtener imagen de media:content o enclosure
      let image =
        item.match(/<media:content[^>]+url="([^"]+)"/)?.[1] ||
        item.match(/<enclosure[^>]+url="([^"]+)"/)?.[1] ||
        ""

      // Si no hay, buscar la primera <img> dentro de <content:encoded>
      if (!image) {
        const contentEncoded = item.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/)?.[1] || ""
        const imgMatch = contentEncoded.match(/<img[^>]+src="([^"]+)"/)
        if (imgMatch) image = imgMatch[1]
      }

      // Si todavía no hay imagen, usar placeholder
      if (!image) image = "/placeholder.svg"

      return { title, url, excerpt, date, image }
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error("Error al obtener el feed:", error)
    return NextResponse.json({ error: "No se pudo obtener el feed" }, { status: 500 })
  }
}
