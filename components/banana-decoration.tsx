"use client"

import { cn } from "@/lib/utils"

interface BananaDecorationProps {
  className?: string
  size?: "sm" | "md" | "lg"
  rotate?: number
}

export function BananaDecoration({ className, size = "md", rotate = 0 }: BananaDecorationProps) {
  const sizeClasses = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
  }

  return (
    <span
      className={cn("select-none", sizeClasses[size], className)}
      style={{ transform: `rotate(${rotate}deg)`, display: "inline-block" }}
    >
      🍌
    </span>
  )
}

export function FloatingBananas() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <BananaDecoration className="absolute left-[10%] top-[15%] opacity-20 animate-bounce" size="lg" rotate={-30} />
      <BananaDecoration className="absolute right-[15%] top-[10%] opacity-15 animate-pulse" size="md" rotate={45} />
      <BananaDecoration className="absolute left-[5%] bottom-[20%] opacity-10 animate-bounce" size="sm" rotate={15} />
      <BananaDecoration className="absolute right-[8%] bottom-[15%] opacity-20 animate-pulse" size="lg" rotate={-15} />
      <BananaDecoration className="absolute left-[50%] top-[5%] opacity-10" size="sm" rotate={60} />
    </div>
  )
}
