import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FloatingBananas } from "@/components/banana-decoration"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-yellow-50 to-background pb-16 pt-24">
      <FloatingBananas />

      <div className="container relative mx-auto px-4">
        {/* Announcement Banner */}
        <div className="mb-8 flex justify-center">
          <Badge variant="outline" className="gap-2 border-yellow-300 bg-yellow-50 px-4 py-2 text-sm text-yellow-800">
            <span className="text-lg">🍌</span>
            <span>Banana Editor Pro is now live</span>
            <Link href="#editor" className="font-semibold text-yellow-600 hover:underline">
              Try it now
            </Link>
          </Badge>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            <span className="text-sm font-medium text-muted-foreground">
              The AI model that outperforms the competition
            </span>
          </div>

          <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Banana Editor
            <span className="ml-3 inline-block">🍌</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Transform any image with simple text prompts. Our advanced AI model delivers consistent character editing
            and scene preservation. Experience the future of AI image editing.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2 bg-yellow-500 text-yellow-950 hover:bg-yellow-400">
              <Link href="#editor">
                Start Editing
                <span>🍌</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
              <Link href="#showcase">
                View Examples
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {["One-shot editing", "Multi-image support", "Natural language"].map((feature) => (
              <div
                key={feature}
                className="rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-sm font-medium text-yellow-800"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
