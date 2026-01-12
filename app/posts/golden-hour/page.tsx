"use client"

import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"
import { useState } from "react"

export default function GoldenHourPost() {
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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-6 font-mono">Golden hour reflections</p>
          <h1 className="font-serif text-6xl md:text-7xl font-light mb-6 text-foreground leading-tight">
            Where Light Becomes Liquid
          </h1>
          <div className="flex items-center gap-4 text-sm prose-text text-foreground/60">
            <span>December 2024</span>
            <span>•</span>
            <span>5 min read</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="grain-overlay rounded-lg overflow-hidden mb-16 aspect-video bg-[#f0e5d9]">
          <img
            src="/golden-hour-sunset-aesthetic-warm-light.jpg"
            alt="Golden hour moment"
            className="w-full h-full object-cover image-reveal"
          />
        </div>

        {/* Content */}
        <div className="prose-text space-y-8 max-w-2xl">
          <p>
            There exists a moment, brief and precious, when the world softens. The sun descends to kiss the horizon, and
            everything in between becomes touched by amber. This is the golden hour—that sacred window where time seems
            to pause and breathe with you.
          </p>

          <p>
            I've spent countless evenings chasing this light, waiting for it to arrive. Not the first light of dawn, but
            this one—the final gift of the day. There's something about knowing it will leave soon that makes you pay
            attention. Makes you stay present.
          </p>

          {/* Image Grid */}
          <div className="my-12 grid grid-cols-2 gap-6">
            <div className="grain-overlay rounded-lg overflow-hidden aspect-square bg-[#e8d5c4]">
              <img src="/golden-hour-detail-warm.jpg" alt="Golden hour detail" className="w-full h-full object-cover" />
            </div>
            <div className="grain-overlay rounded-lg overflow-hidden aspect-square bg-[#f0e5d9]">
              <img
                src="/golden-hour-shadow-aesthetic.jpg"
                alt="Golden hour shadow play"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <p>
            In those minutes, the harsh becomes gentle. Skin glows from within. Shadows become painting tools, sketching
            dimension and depth. The world looks the way it feels—tender, forgiving, full of possibility.
          </p>

          <p>
            I think we're all searching for versions of this light. That feeling of being held by warmth. Of being
            rendered beautiful not by alteration but by context. By the right moment, the right angle, the right kind of
            seeing.
          </p>

          <p>
            This is what I chase with my camera. Not perfection, but presence. Not control, but collaboration with
            light. Because golden hour teaches us something essential: everything is beautiful when conditions align.
            When we slow down enough to notice.
          </p>

          {/* Call to action */}
          <div className="pt-8 border-t border-[#e8ddd3]">
            <p className="text-sm text-foreground/60 mb-6">Share your own golden hour moments with me.</p>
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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-12 font-mono">More moments</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/posts/quiet-moments" className="group">
              <div className="grain-overlay rounded-lg overflow-hidden mb-4 aspect-square bg-[#e8d5c4]">
                <img
                  src="/quiet-moment-soft-aesthetic.jpg"
                  alt="Quiet moments"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-light group-hover:text-[#d4b5a0] transition-colors">
                Quiet Moments
              </h3>
            </Link>

            <Link href="/posts/memory-keeper" className="group">
              <div className="grain-overlay rounded-lg overflow-hidden mb-4 aspect-square bg-[#f5ede5]">
                <img
                  src="/nostalgia-vintage-dreamy.jpg"
                  alt="Memory keeper"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-light group-hover:text-[#d4b5a0] transition-colors">
                Memory Keeper
              </h3>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
