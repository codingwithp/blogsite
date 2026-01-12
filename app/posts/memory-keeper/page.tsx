"use client"

import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"
import { useState } from "react"

export default function MemoryKeeperPost() {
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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-6 font-mono">Archive</p>
          <h1 className="font-serif text-6xl md:text-7xl font-light mb-6 text-foreground leading-tight">
            Memory Keeper
          </h1>
          <div className="flex items-center gap-4 text-sm prose-text text-foreground/60">
            <span>October 2024</span>
            <span>•</span>
            <span>6 min read</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="grain-overlay rounded-lg overflow-hidden mb-16 aspect-video bg-[#f5ede5]">
          <img
            src="/vintage-nostalgic-memory-aesthetic.jpg"
            alt="Memory keeper"
            className="w-full h-full object-cover image-reveal"
          />
        </div>

        {/* Content */}
        <div className="prose-text space-y-8 max-w-2xl">
          <p>
            Photography is an act of collection. We gather moments, hold them still, and preserve them for a future we
            cannot predict. Each image becomes a keeper of memory—not the way it happened, but the way it felt.
          </p>

          <p>
            I started this project because I wanted to remember feeling. Not just what things looked like, but the
            texture of moments. The weight of an afternoon. The sweetness of being looked at a certain way. The ache of
            knowing something beautiful is fleeting.
          </p>

          {/* Image Grid */}
          <div className="my-12 grid grid-cols-2 gap-6">
            <div className="grain-overlay rounded-lg overflow-hidden aspect-square bg-[#ece2d9]">
              <img src="/nostalgic-past-memory.jpg" alt="Nostalgic memory" className="w-full h-full object-cover" />
            </div>
            <div className="grain-overlay rounded-lg overflow-hidden aspect-square bg-[#e8d5c4]">
              <img src="/vintage-dreamy-collection.jpg" alt="Collection detail" className="w-full h-full object-cover" />
            </div>
          </div>

          <p>
            There's something sacred about keeping things. About saying "this mattered" and building a space to honor
            that mattering. About knowing that someday, you might flip through these images and remember not just what
            happened, but who you were when it did.
          </p>

          <p>
            These photographs are love letters to moments. They're proof that things happened. That I was here. That I
            felt deeply and saw beauty and believed it was worth preserving.
          </p>

          <p>
            If you're reading this, I hope you're collecting your own moments too. Not always with a camera—sometimes
            just with your attention. Sometimes just by remembering.
          </p>

          {/* Call to action */}
          <div className="pt-8 border-t border-[#e8ddd3]">
            <p className="text-sm text-foreground/60 mb-6">What memories are you keeping?</p>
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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-12 font-mono">Related moments</p>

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

            <Link href="/posts/ethereal-light" className="group">
              <div className="grain-overlay rounded-lg overflow-hidden mb-4 aspect-square bg-[#ece2d9]">
                <img
                  src="/placeholder.svg?height=400&width=400"
                  alt="Ethereal light"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl font-light group-hover:text-[#d4b5a0] transition-colors">
                Ethereal Light
              </h3>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
