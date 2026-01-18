import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const reviews = [
  {
    name: "AIArtistPro",
    role: "Digital Creator",
    avatar: "/avatar-professional-artist.jpg",
    content:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of any competition!",
    rating: 5,
  },
  {
    name: "ContentCreator",
    role: "UGC Specialist",
    avatar: "/avatar-content-creator.jpg",
    content:
      "Creating consistent AI influencers has never been easier. It maintains perfect face details across edits!",
    rating: 5,
  },
  {
    name: "PhotoEditor",
    role: "Professional Editor",
    avatar: "/avatar-photo-editor-professional.jpg",
    content: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
    rating: 5,
  },
]

export function ReviewsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">User Reviews</h2>
          <h3 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            What creators are saying <span className="inline-block">🍌</span>
          </h3>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Card key={index} className="border-yellow-100 transition-all hover:border-yellow-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.name} />
                    <AvatarFallback className="bg-yellow-100 text-yellow-700">
                      {review.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                </div>
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground">&ldquo;{review.content}&rdquo;</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
