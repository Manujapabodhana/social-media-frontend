import RegisterForm from "@/components/forms/RegisterForm"
import { Share2 } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Register Form */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12 order-2 lg:order-1">
        <div className="w-full max-w-sm space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white italic">
              Create Account
            </h1>
            <p className="text-zinc-400">
              Join our community and start sharing
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl shadow-black/50">
            <RegisterForm />
          </div>

          <p className="text-center text-sm text-zinc-500 pt-4">
            Already have an account?{" "}
            <a href="/login" className="text-blue-500 font-semibold hover:text-blue-400 transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* Right Side: Illustration & Brand */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-zinc-950 border-l border-zinc-800 p-12 overflow-hidden relative order-1 lg:order-2">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.1),transparent)]" />
        <div className="relative z-10 text-center space-y-6 max-w-md">
          <div className="w-20 h-20 bg-purple-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-purple-500/40 -rotate-12 transition-transform hover:rotate-0 duration-500">
            <Share2 className="text-white w-10 h-10" />
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-white italic">
            Be part of the future.
          </h2>
          <p className="text-zinc-400 text-lg">
            Share your moments, connect with friends, and discover new things every day.
          </p>
        </div>
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>
    </div>
  )
}