import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap } from "lucide-react"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with optimized neural engine",
    image: "/majestic-mountain-landscape-ai-generated.jpg",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds",
    image: "/beautiful-garden-flowers-ai-generated.jpg",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Photorealistic results at lightning speed",
    image: "/tropical-beach-sunset-ai-generated.jpg",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly",
    image: "/northern-lights-aurora-ai-generated.jpg",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">Showcase</h2>
          <h3 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Lightning-Fast AI Creations <span className="inline-block">⚡</span>
          </h3>
          <p className="mx-auto max-w-2xl text-muted-foreground">See what Banana Editor generates in milliseconds</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-yellow-100 transition-all hover:border-yellow-300 hover:shadow-lg"
            >
              <CardContent className="p-0">
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <Badge className="absolute left-3 top-3 gap-1 bg-yellow-500 text-yellow-950">
                    <Zap className="h-3 w-3" />
                    Banana Speed
                  </Badge>
                </div>
                <div className="p-5">
                  <h4 className="mb-1 font-semibold text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">Experience the power of Banana Editor yourself</p>
          <Button asChild className="gap-2 bg-yellow-500 text-yellow-950 hover:bg-yellow-400">
            <Link href="#editor">
              Try Banana Generator
              <span>🍌</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
