"use client"

import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"
import { useState } from "react"

export default function EtherealLightPost() {
  const [liked, setLiked] = useState(false)

  return (
    <main className="bg-[#faf9f7] min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-[#e8ddd3]">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors">
            <ArrowLeft size={20} />
            <span className="font-mono text-sm">Back</span>
          </Link>
          <button onClick={() => setLiked(!liked)} className="p-2 hover:bg-[#f5ede5] rounded-full transition-colors">
            <Heart size={20} className={liked ? "fill-[#d4b5a0] text-[#d4b5a0]" : "text-foreground/40"} />
          </button>
        </div>
      </header>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-6 font-mono">Light study</p>
          <h1 className="font-serif text-6xl md:text-7xl font-light mb-6 text-foreground leading-tight">
            When Sunlight Becomes Poetry
          </h1>
          <div className="flex items-center gap-4 text-sm prose-text text-foreground/60">
            <span>September 2024</span>
            <span>•</span>
            <span>5 min read</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="grain-overlay rounded-lg overflow-hidden mb-16 aspect-video bg-[#ece2d9]">
          <img
            src="/placeholder.svg?height=800&width=1200"
            alt="Ethereal light"
            className="w-full h-full object-cover image-reveal"
          />
        </div>

        {/* Content */}
        <div className="prose-text space-y-8 max-w-2xl">
          <p>
            Light is language. It's the most honest subject we can photograph because it cannot lie—it can only reveal
            or conceal what already exists. To understand light is to understand the world in a different way entirely.
          </p>

          <p>
            I spend hours studying how light moves through space. How it softens when filtered through fabric, how it
            sings when it catches dust, how it transforms the mundane into the miraculous. This is not just
            photography—it's meditation.
          </p>

          {/* Image */}
          <div className="grain-overlay rounded-lg overflow-hidden my-12 aspect-square bg-[#f0e5d9]">
            <img
              src="/placeholder.svg?height=600&width=600"
              alt="Light study detail"
              className="w-full h-full object-cover"
            />
          </div>

          <p>
            When sunlight becomes poetry, everything changes. The ordinary room becomes a sacred space. Your hands
            become art. The shadows become as important as what's illuminated. Light teaches us that darkness isn't the
            opposite of beauty—it's necessary for it.
          </p>

          <p>
            This is why I'm obsessed with what happens in the in-between hours. Not high noon (too harsh, too absolute),
            but the transitional moments. When the world is still figuring out what it wants to look like.
          </p>

          <p>
            Each photograph in this series is a conversation with light. A way of saying thank you for making the
            invisible visible. For reminding us that transformation is always possible when the conditions are right.
          </p>

          {/* Call to action */}
          <div className="pt-8 border-t border-[#e8ddd3]">
            <p className="text-sm text-foreground/60 mb-6">Notice the light around you today.</p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-[#d4b5a0] hover:bg-[#c9a892] text-white font-mono text-sm transition-all duration-300 rounded-full"
            >
              Back to journal
            </Link>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-24 px-6 bg-white border-t border-[#e8ddd3]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-12 font-mono">Explore more</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/posts/golden-hour" className="group">
              <div className="grain-overlay rounded-lg overflow-hidden mb-4 aspect-square bg-[#f0e5d9]">
                <img
                  src="/placeholder.svg?height=400&width=400"
                  alt="Golden hour"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-light group-hover:text-[#d4b5a0] transition-colors">
                Golden Hour
              </h3>
            </Link>

            <Link href="/posts/quiet-moments" className="group">
              <div className="grain-overlay rounded-lg overflow-hidden mb-4 aspect-square bg-[#e8d5c4]">
                <img
                  src="/placeholder.svg?height=400&width=400"
                  alt="Quiet moments"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-light group-hover:text-[#d4b5a0] transition-colors">
                Quiet Moments
              </h3>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
