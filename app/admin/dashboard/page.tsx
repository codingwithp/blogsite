"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { LogOut, Plus, Edit2, Trash2, ArrowLeft } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  date: string
  type: "poetry" | "story"
}

export default function AdminDashboard() {
  const router = useRouter()
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = localStorage.getItem("admin_session")
    if (!session) {
      router.push("/admin/login")
    } else {
      setIsAuthenticated(true)
      loadPosts()
    }
    setIsLoading(false)
  }, [router])

  const loadPosts = () => {
    const savedPosts = localStorage.getItem("blog_posts")
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts))
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_session")
    router.push("/")
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      const updatedPosts = posts.filter((p) => p.id !== id)
      setPosts(updatedPosts)
      localStorage.setItem("blog_posts", JSON.stringify(updatedPosts))
    }
  }

  if (!isAuthenticated || isLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#d4b5a0]"></div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-[#e8ddd3]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
            >
              <ArrowLeft size={20} />
            </Link>
            <h1 className="font-serif text-2xl font-light text-foreground">Creator Portal</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-foreground/70 hover:text-foreground transition-colors"
          >
            <LogOut size={18} />
            <span className="font-mono text-sm">Logout</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Create New Post Button */}
        <div className="mb-12">
          <Link
            href="/admin/create"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#b08a6f] hover:bg-[#9e765c] text-white font-mono text-sm transition-all duration-300 rounded-lg"
          >
            <Plus size={18} />
            Create New Entry
          </Link>
        </div>

        {/* Posts Grid */}
        <div>
          <h2 className="font-serif text-3xl font-light mb-8 text-foreground">Your Journal Entries</h2>

          {posts.length === 0 ? (
            <div className="grain-overlay rounded-lg p-12 bg-white border border-[#e8ddd3] text-center">
              <p className="text-foreground/60 mb-4">No entries yet. Start creating your first post!</p>
              <Link
                href="/admin/create"
                className="inline-block px-6 py-3 bg-[#d4b5a0] hover:bg-[#c9a892] text-white font-mono text-sm transition-all rounded-lg"
              >
                Create Entry
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="grain-overlay rounded-lg overflow-hidden bg-white border border-[#e8ddd3] hover:shadow-lg transition-shadow"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden bg-[#f5ede5] aspect-video">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 px-3 py-1 bg-[#d4b5a0] text-white text-xs font-mono rounded-full">
                      {post.type === "poetry" ? "Poetry" : "Story"}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-serif text-lg font-light mb-2 text-foreground line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-foreground/60 font-mono mb-4 line-clamp-2">{post.excerpt}</p>
                    <p className="text-xs text-foreground/50 font-mono mb-4">{post.date}</p>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/edit/${post.id}`}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#f5ede5] hover:bg-[#e8ddd3] text-foreground/70 text-sm font-mono rounded transition-colors"
                      >
                        <Edit2 size={16} />
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-mono rounded transition-colors"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
