"use client"

import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"
import { useState } from "react"

export default function QuietMomentsPost() {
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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-6 font-mono">In stillness</p>
          <h1 className="font-serif text-6xl md:text-7xl font-light mb-6 text-foreground leading-tight">
            Beauty in Stillness
          </h1>
          <div className="flex items-center gap-4 text-sm prose-text text-foreground/60">
            <span>November 2024</span>
            <span>•</span>
            <span>4 min read</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="grain-overlay rounded-lg overflow-hidden mb-16 aspect-video bg-[#e8d5c4]">
          <img
            src="/quiet-intimate-aesthetic-soft.jpg"
            alt="Quiet moment"
            className="w-full h-full object-cover image-reveal"
          />
        </div>

        {/* Content */}
        <div className="prose-text space-y-8 max-w-2xl">
          <p>
            We live in a world obsessed with motion. With doing, creating, achieving. But some of the most profound
            moments happen in the spaces between—in silence, in pause, in the gentle act of simply being.
          </p>

          <p>
            These are the moments I'm drawn to photograph. Not the obvious drama, but the quiet intimacy. The unmade bed
            with morning light. The hand resting on a table. The space where words haven't been spoken yet.
          </p>

          {/* Image */}
          <div className="grain-overlay rounded-lg overflow-hidden my-12 aspect-square bg-[#f5ede5]">
            <img src="/peaceful-quiet-aesthetic-moment.jpg" alt="Peaceful quiet moment" className="w-full h-full object-cover" />
          </div>

          <p>
            There's power in restraint. In what you choose not to show. In the breathing room within a frame. When a
            photograph doesn't scream, it whispers—and somehow, that's louder.
          </p>

          <p>
            Quiet moments have taught me patience. They've taught me that not every feeling needs to be processed
            immediately, that some things deserve to be sat with. That sometimes the most important thing you can do is
            nothing at all.
          </p>

          <p>
            So I invite you to slow down with me. To notice the soft. To find the sacred in the small, forgotten corners
            of your day. That's where the real photographs live.
          </p>

          {/* Call to action */}
          <div className="pt-8 border-t border-[#e8ddd3]">
            <p className="text-sm text-foreground/60 mb-6">What quiet moments are you noticing?</p>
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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-12 font-mono">More stories</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/posts/golden-hour" className="group">
              <div className="grain-overlay rounded-lg overflow-hidden mb-4 aspect-square bg-[#f0e5d9]">
                <img
                  src="/golden-hour-warm.jpg"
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
                  src="/ethereal-light-soft-aesthetic.jpg"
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
