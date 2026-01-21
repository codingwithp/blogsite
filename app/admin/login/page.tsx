"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Lock, Eye, EyeOff } from "lucide-react"

export default function AdminLogin() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simple password check (in production, use proper auth)
    const adminPassword = "Prags@1314"

    if (password === adminPassword) {
      localStorage.setItem("admin_session", "true")
      router.push("/admin/dashboard")
    } else {
      setError("Incorrect password. Please try again.")
    }
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#faf9f7] to-[#f5f3f0] flex items-center justify-center px-6">
      <div className="grain-overlay w-full max-w-md rounded-lg p-8 md:p-12 bg-white border border-[#e8ddd3]">
        <div className="flex justify-center mb-8">
          <div className="p-3 bg-[#f5ede5] rounded-full">
            <Lock size={24} className="text-[#d4b5a0]" />
          </div>
        </div>

        <h1 className="font-serif text-3xl font-light text-center mb-2 text-foreground">Creator Portal</h1>
        <p className="text-center text-foreground/60 text-sm mb-8">
          Enter your password to create and manage your journal entries
        </p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-mono font-medium mb-2 text-foreground/80">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 bg-[#faf9f7] border border-[#e8ddd3] rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#d4b5a0] focus:border-transparent transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600 font-mono">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 py-3 bg-[#b08a6f] hover:bg-[#9e765c]  disabled:bg-[#e8ddd3] text-white font-mono text-sm transition-all duration-300 rounded-lg font-medium"
          >
            {isLoading ? "Verifying..." : "Enter Portal"}
          </button>
        </form>

        <p className="text-center text-sm text-foreground/60 mt-6">
          <Link href="/" className="text-[#d4b5a0] hover:text-[#c9a892] transition-colors">
            Back to journal
          </Link>
        </p>
      </div>
    </main>
  )
}
