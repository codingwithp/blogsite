"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Heart } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  date: string
  type: "poetry" | "story"
}

export default function Post() {
  const params = useParams()
  const postId = params.id as string

  const [post, setPost] = useState<BlogPost | null>(null)
  const [liked, setLiked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedPosts = localStorage.getItem("blog_posts")
    if (savedPosts) {
      const posts: BlogPost[] = JSON.parse(savedPosts)
      const foundPost = posts.find((p) => p.id === postId)
      if (foundPost) {
        setPost(foundPost)
      }
    }
    setIsLoading(false)
  }, [postId])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#d4b5a0]"></div>
        </div>
      </main>
    )
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0]">
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-[#e8ddd3]">
          <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-mono text-sm">Back</span>
            </Link>
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <p className="text-foreground/60">Entry not found.</p>
          <Link href="/" className="text-[#d4b5a0] hover:text-[#c9a892] mt-4 inline-block">
            Return to journal
          </Link>
        </div>
      </main>
    )
  }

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
          <p className="text-xs uppercase tracking-widest text-foreground/50 mb-6 font-mono">
            {post.type === "poetry" ? "Poetry" : "Story"}
          </p>
          <h1 className="font-serif text-6xl md:text-7xl font-light mb-6 text-foreground leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm prose-text text-foreground/60">
            <span>{post.date}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="grain-overlay rounded-lg overflow-hidden mb-16 aspect-video bg-[#f0e5d9]">
          <img
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            className="w-full h-full object-cover image-reveal"
          />
        </div>

        {/* Content */}
        <div className="prose-text space-y-8 max-w-2xl whitespace-pre-wrap">{post.content}</div>

        {/* Call to action */}
        <div className="pt-12 border-t border-[#e8ddd3] mt-12">
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-[#d4b5a0] hover:bg-[#c9a892] text-white font-mono text-sm transition-all duration-300 rounded-full"
          >
            Back to journal
          </Link>
        </div>
      </article>
    </main>
  )
}
