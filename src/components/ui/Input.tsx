import { LucideIcon } from "lucide-react"

type Props = {
type?:string
placeholder:string
value:string
onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void
icon?: LucideIcon
error?: string
}

export default function Input({
type="text",
placeholder,
value,
onChange,
icon: Icon,
error
}:Props){

return(
<div className="space-y-1.5 w-full">
      <div className="relative group">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-500 transition-colors">
            <Icon size={20} />
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`
            w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3 px-4
            text-zinc-100 placeholder:text-zinc-500
            focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50
            transition-all duration-200
            ${Icon ? "pl-11" : ""}
            ${error ? "border-red-500 focus:ring-red-500/20 focus:border-red-500/50" : ""}
          `}
        />
      </div>
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>

)

}