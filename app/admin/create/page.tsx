"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Upload } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  date: string
  type: "poetry" | "story"
}

export default function CreatePost() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [imagePreview, setImagePreview] = useState<string>("")

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    type: "poetry" as "poetry" | "story",
  })

  useEffect(() => {
    const session = localStorage.getItem("admin_session")
    if (!session) {
      router.push("/admin/login")
    } else {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [router])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.excerpt || !formData.content || !imagePreview) {
      alert("Please fill in all fields and upload an image")
      return
    }

    setIsSaving(true)

    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      image: imagePreview,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      type: formData.type,
    }

    const existingPosts = localStorage.getItem("blog_posts")
    const posts: BlogPost[] = existingPosts ? JSON.parse(existingPosts) : []
    posts.unshift(newPost)
    localStorage.setItem("blog_posts", JSON.stringify(posts))

    setIsSaving(false)
    router.push("/admin/dashboard")
  }

  if (!isAuthenticated || isLoading) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-[#e8ddd3]">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-4">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-serif text-2xl font-light text-foreground">Create New Entry</h1>
        </div>
      </header>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-mono font-medium mb-4 text-foreground/80">Upload Image</label>
            <div className="grain-overlay relative rounded-lg border-2 border-dashed border-[#e8ddd3] p-8 bg-white hover:bg-[#faf9f7] transition-colors">
              {imagePreview ? (
                <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                  <img src={imagePreview || "/placeholder.svg"} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="text-center py-8">
                  <Upload className="mx-auto mb-3 text-[#d4b5a0]" size={32} />
                  <p className="text-foreground/60 font-mono text-sm mb-2">
                    Drag and drop your image here, or click to select
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Post Type */}
          <div>
            <label className="block text-sm font-mono font-medium mb-4 text-foreground/80">Type of Entry</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="poetry"
                  checked={formData.type === "poetry"}
                  onChange={(e) => setFormData({ ...formData, type: "poetry" })}
                  className="w-4 h-4"
                />
                <span className="font-mono text-sm text-foreground/70">Poetry</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value="story"
                  checked={formData.type === "story"}
                  onChange={(e) => setFormData({ ...formData, type: "story" })}
                  className="w-4 h-4"
                />
                <span className="font-mono text-sm text-foreground/70">Story</span>
              </label>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-mono font-medium mb-2 text-foreground/80">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Give your entry a title..."
              className="w-full px-4 py-3 bg-white border border-[#e8ddd3] rounded-lg font-serif text-xl focus:outline-none focus:ring-2 focus:ring-[#d4b5a0] focus:border-transparent transition-all"
            />
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-sm font-mono font-medium mb-2 text-foreground/80">Brief Excerpt</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              placeholder="A short preview of your entry..."
              rows={2}
              className="w-full px-4 py-3 bg-white border border-[#e8ddd3] rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#d4b5a0] focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-mono font-medium mb-2 text-foreground/80">Full Entry</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Write your poetry or story here... Let your emotions flow..."
              rows={12}
              className="w-full px-4 py-3 bg-white border border-[#e8ddd3] rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#d4b5a0] focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t border-[#e8ddd3]">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 px-6 py-3 bg-[#d4b5a0] hover:bg-[#c9a892] disabled:bg-[#e8ddd3] text-white font-mono text-sm transition-all duration-300 rounded-lg font-medium"
            >
              {isSaving ? "Publishing..." : "Publish Entry"}
            </button>
            <Link
              href="/admin/dashboard"
              className="flex-1 px-6 py-3 bg-[#f5ede5] hover:bg-[#e8ddd3] text-foreground font-mono text-sm transition-all rounded-lg text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  )
}
