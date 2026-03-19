"use client"

import { LogOut, Search, Bell, User, Share2 } from "lucide-react"
import { removeToken } from "@/utils/token"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const router = useRouter()

  const handleLogout = () => {
    removeToken()
    router.push("/login")
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => router.push("/dashboard")}>
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-blue-500/20">
            <Share2 className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-white italic hidden md:block">SocialSync</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Search moments..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all font-sans"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-colors relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-zinc-950"></span>
          </button>
          
          <div className="h-8 w-[1px] bg-zinc-800 mx-1 hidden sm:block"></div>
          
          <button 
            className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-zinc-900 transition-colors border border-transparent hover:border-zinc-800 group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <User className="text-white" size={16} />
            </div>
            <span className="text-sm font-medium text-zinc-300 hidden sm:block group-hover:text-white">Me</span>
          </button>

          <button 
            onClick={handleLogout}
            className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-colors group"
            title="Logout"
          >
            <LogOut size={22} />
          </button>
        </div>
      </div>
    </nav>
  )
}
