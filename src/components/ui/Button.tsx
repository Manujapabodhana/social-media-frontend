import { Loader2 } from "lucide-react"

type Props = {
  children: React.ReactNode
  type?: "button" | "submit" | "reset"
  variant?: "primary" | "secondary" | "outline" | "ghost"
  isLoading?: boolean
  className?: string
  onClick?: () => void
  disabled?: boolean
}

export default function Button({
  children,
  type = "button",
  variant = "primary",
  isLoading = false,
  className = "",
  onClick,
  disabled
}: Props) {
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/20",
    secondary: "bg-zinc-800 text-zinc-100 hover:bg-zinc-700",
    outline: "border border-zinc-700 text-zinc-300 hover:bg-zinc-800",
    ghost: "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50"
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2
        transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${className}
      `}
    >
      {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
      {!isLoading && children}
    </button>
  )
}