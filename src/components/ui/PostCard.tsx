"use client"

import { Heart, MessageCircle, Share, MoreHorizontal, User } from "lucide-react"

type PostProps = {
  author: string
  content: string
  time: string
  likes: number
  comments: number
}

export default function PostCard({ author, content, time, likes, comments }: PostProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors group">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center border border-zinc-700">
              <User className="text-zinc-400" size={20} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">{author}</h3>
              <p className="text-xs text-zinc-500">{time}</p>
            </div>
          </div>
          <button className="text-zinc-500 hover:text-white transition-colors">
            <MoreHorizontal size={20} />
          </button>
        </div>

        {/* Content */}
        <p className="text-zinc-300 text-sm leading-relaxed">
          {content}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-zinc-500 hover:text-rose-500 transition-colors group/btn">
              <div className="p-2 rounded-full group-hover/btn:bg-rose-500/10">
                <Heart size={18} />
              </div>
              <span className="text-xs font-medium">{likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-zinc-500 hover:text-blue-500 transition-colors group/btn">
              <div className="p-2 rounded-full group-hover/btn:bg-blue-500/10">
                <MessageCircle size={18} />
              </div>
              <span className="text-xs font-medium">{comments}</span>
            </button>
          </div>
          <button className="p-2 text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-full transition-colors">
            <Share size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
