"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/utils/token"
import Navbar from "@/components/layout/Navbar"
import PostCard from "@/components/ui/PostCard"
import { Home, Compass, User, Settings, TrendingUp, Users } from "lucide-react"

export default function Dashboard() {
  const router = useRouter()

  useEffect(() => {
    const token = getToken()
    if (!token) {
      router.push("/login")
    }
  }, [router])

  const posts = [
    {
      author: "Alex Rivera",
      content: "Just launched my new project with Next.js and Tailwind CSS! The developer experience is absolutely incredible. 🚀 #webdev #nextjs",
      time: "2h ago",
      likes: 124,
      comments: 18
    },
    {
      author: "Sarah Chen",
      content: "Finally visited the Grand Canyon today. Pictures really don't do it justice. It's majestic! 🏔️",
      time: "5h ago",
      likes: 890,
      comments: 42
    },
    {
      author: "Jordan Smith",
      content: "Does anyone have recommendations for a good mechanical keyboard? Looking for something tactile but not too loud. ⌨️",
      time: "Yesterday",
      likes: 45,
      comments: 121
    }
  ]

  const sidebarLinks = [
    { icon: Home, label: "Feed", active: true },
    { icon: Compass, label: "Explore", active: false },
    { icon: Users, label: "Communities", active: false },
    { icon: User, label: "Profile", active: false },
    { icon: Settings, label: "Settings", active: false },
  ]

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <Navbar />
      
      <main className="max-w-7xl mx-auto pt-24 px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar - Navigation */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6">
          <nav className="space-y-1">
            {sidebarLinks.map((link) => (
              <button
                key={link.label}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  link.active 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                }`}
              >
                <link.icon size={22} />
                <span className="font-medium">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl space-y-4">
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Storage</h3>
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-blue-500"></div>
            </div>
            <p className="text-xs text-zinc-500">You have used 6.8 GB of 10 GB plan.</p>
            <button className="text-xs text-blue-500 font-semibold hover:underline">Upgrade Plan</button>
          </div>
        </aside>

        {/* Main Feed */}
        <div className="lg:col-span-6 space-y-6">
          {/* Create Post Placeholder */}
          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
              <User className="text-zinc-500" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="What's on your mind?"
              className="flex-1 bg-zinc-800/50 border border-zinc-700/50 rounded-full py-2.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          <div className="space-y-6 pb-12">
            {posts.map((post, i) => (
              <PostCard key={i} {...post} />
            ))}
          </div>
        </div>

        {/* Right Sidebar - Trending */}
        <aside className="hidden xl:block lg:col-span-3 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-zinc-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-500" />
              <h3 className="font-bold">Trending Now</h3>
            </div>
            <div className="p-2">
              {[
                { tag: "#JavaScript", posts: "12.4K posts" },
                { tag: "#VisualDesign", posts: "8.1K posts" },
                { tag: "#NextJS", posts: "15.9K posts" },
                { tag: "#DigitalArt", posts: "2.3K posts" },
              ].map((item) => (
                <button key={item.tag} className="w-full text-left p-3 hover:bg-zinc-800 rounded-xl transition-colors group">
                  <p className="text-sm font-semibold text-zinc-100 group-hover:text-blue-400">#{item.tag.slice(1)}</p>
                  <p className="text-xs text-zinc-500">{item.posts}</p>
                </button>
              ))}
            </div>
            <button className="w-full p-4 text-xs text-blue-500 font-semibold hover:bg-zinc-800 transition-colors border-t border-zinc-800">
              Show more
            </button>
          </div>
        </aside>
      </main>
    </div>
  )
}