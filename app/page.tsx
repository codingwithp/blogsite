"use client"

import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  date: string
  type: "poetry" | "story"
}

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [displayedPosts, setDisplayedPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    setIsLoaded(true)

    const savedPosts = localStorage.getItem("blog_posts")
    if (savedPosts) {
      const parsedPosts = JSON.parse(savedPosts)
      setPosts(parsedPosts)
      setDisplayedPosts(parsedPosts.slice(0, 4))
    }
  }, [])

  return (
    <main className="bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0] min-h-screen">
      {/* Hero Section */}
      <section className="grain-overlay relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#f0e5d9] rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
          <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#e8d5c4] rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
        </div>

        <div
          className={`relative z-10 text-center max-w-2xl transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          
          <h1 className="font-serif text-7xl md:text-8xl font-light mb-8 text-foreground leading-tight text-balance">
            Dear 
            Diary,
          </h1>

          <p className="prose-text mb-12 text-center max-w-xl mx-auto">
           This is my journal.
A place where I write about life the way I experience it.
Just a girl in her 20s, figuring things out on her own, one thought at a time.
          </p>

          <Link
            href="#journal"
            className="inline-flex items-center gap-3 px-8 py-3 bg-[#d4b5a0] hover:bg-[#c9a892] text-white font-mono text-sm transition-all duration-300 rounded-full"
          >
            Explore the journal
            <ChevronDown size={16} />
          </Link>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        >
          <div className="animate-bounce">
            <ChevronDown size={20} className="text-foreground/40" />
          </div>
        </div>
      </section>

      {/* Featured Posts Grid */}
      <section id="journal" className="py-24 px-6 bg-[#faf9f7]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-foreground/50 mb-4 font-mono">Recent memories</p>
              <h2 className="font-serif text-5xl font-light text-foreground text-balance">
                Visual Stories & Reflections
              </h2>
            </div>
            <Link
              href="/admin/login"
              className="text-xs uppercase tracking-widest text-[#d4b5a0] hover:text-[#c9a892] transition-colors font-mono"
            >
              New Entry
            </Link>
          </div>

          {displayedPosts.length === 0 ? (
            <div className="grain-overlay rounded-lg p-16 bg-white border border-[#e8ddd3] text-center">
              <p className="text-foreground/60 font-mono">No entries yet. Check back soon for new journal entries.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {displayedPosts.map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`} className="group">
                  <div className="grain-overlay relative overflow-hidden rounded-lg mb-6 aspect-square bg-[#f0e5d9]">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="font-serif text-3xl font-light mb-3 group-hover:text-[#d4b5a0] transition-colors">
                    {post.title}
                  </h3>
                  <p className="prose-text text-sm">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      {/* <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="grain-overlay rounded-lg p-12 md:p-16 bg-[#faf9f7]">
            <h2 className="font-serif text-4xl font-light mb-8 text-foreground">About This Journal</h2>
            <div className="space-y-6 prose-text">
              <p>
                This is a journal of how I see life — unfiltered and honest.

              </p>
              
              <p>
                I believe in slow, intentional creation. In pausing to notice the play of light on skin, the weight of
                silence, the vulnerability in vulnerability. This journal documents the search for beauty in the subtle,
                the ordinary made extraordinary through presence.
              </p>
              <p>
                Welcome. Take your time. Flip through these pages like you're turning through memories—intimate,
                unhurried, and entirely yours.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#f5f3f0] border-t border-[#e8ddd3]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
            <div>
              <p className="font-serif text-2xl font-light mb-2">Dear Dairy</p>
              <p className="prose-text text-xs text-foreground/60">Written by a girl in her 20's</p>
            </div>
            <div className="flex gap-6 text-sm font-mono text-foreground/70">
              <Link href="mydoodles18@gmail.com" className="hover:text-[#d4b5a0] transition-colors">
                Email
              </Link>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#e8ddd3] text-center">
            <p className="prose-text text-xs text-foreground/50">
              © 2026 Dear diary. All images and words are personal expressions.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
