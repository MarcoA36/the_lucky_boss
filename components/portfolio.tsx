"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const tracks = [
  {
    title: "Noche de Barrio",
    artist: "MC Flow",
    genre: "Cumbia Urbana",
    image: "/urban-music-album-cover-neon.jpg",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Fuego en la Pista",
    artist: "La Reina",
    genre: "Reggaetón",
    image: "/reggaeton-album-cover-fire.jpg",
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Sueños de Oro",
    artist: "Trap King",
    genre: "Trap",
    image: "/trap-music-album-cover-gold.jpg",
    color: "from-yellow-500 to-amber-500",
  },
  {
    title: "Ritmo Caliente",
    artist: "Los Pibes",
    genre: "Cumbia",
    image: "/cumbia-music-album-cover-colorful.jpg",
    color: "from-green-500 to-emerald-500",
  },
];

export function Portfolio() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium">Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Trabajos que Hablan por Sí Solos
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Escuchá algunas de las producciones que hemos creado para artistas
            de la escena urbana
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {tracks.map((track, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${track.color} opacity-20 group-hover:opacity-30 transition-opacity`}
                />
                <img
                  src={track.image || "/placeholder.svg"}
                  alt={track.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button
                  onClick={() =>
                    setPlayingIndex(playingIndex === index ? null : index)
                  }
                  className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={playingIndex === index ? "Pause" : "Play"}
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    {playingIndex === index ? (
                      <Pause size={28} className="text-primary-foreground" />
                    ) : (
                      <Play
                        size={28}
                        className="text-primary-foreground ml-1"
                      />
                    )}
                  </div>
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 truncate">
                  {track.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">
                  {track.artist}
                </p>
                <span className="inline-block text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {track.genre}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* <div className="text-center">
          <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto bg-transparent">
            Ver Todos los Trabajos
          </Button>
        </div> */}
        <div className="text-center">
          <Link href="/portfolio">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 h-auto bg-transparent"
            >
              Ver Todos los Trabajos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
