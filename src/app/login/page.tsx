import LoginForm from "@/components/forms/LoginForm";
import { Share2 } from "lucide-react";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { registered?: string };
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Illustration & Brand */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-zinc-950 border-r border-zinc-800 p-12 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative z-10 text-center space-y-6 max-w-md">
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/40 rotate-12 transition-transform hover:rotate-0 duration-500">
            <Share2 className="text-white w-10 h-10" />
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-white italic">
            Connect with the world.
          </h2>
          <p className="text-zinc-400 text-lg">
            Experience the next generation of social media with our sleek, fast, and secure platform.
          </p>
        </div>
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Right Side: Login Form */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white italic">
              Welcome Back
            </h1>
            <p className="text-zinc-400">
              Sign in to your account to continue
            </p>
          </div>

          {searchParams.registered === "true" && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-500 p-3 rounded-lg text-sm text-center">
              Registration successful! Please login.
            </div>
          )}

          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl shadow-black/50">
            <LoginForm />
          </div>

          <p className="text-center text-sm text-zinc-500 pt-4">
            Don&apos;t have an account?{" "}
            <a href="/register" className="text-blue-500 font-semibold hover:text-blue-400 transition-colors">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}