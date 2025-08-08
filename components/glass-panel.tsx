import { cn } from "@/lib/utils"

export default function GlassPanel({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "rounded-xl border shadow-xl",
        "bg-white/10 dark:bg-white/5",
        "backdrop-blur-xl",
        "border-white/20 dark:border-white/10",
        className
      )}
    >
      {children}
    </div>
  )
}
