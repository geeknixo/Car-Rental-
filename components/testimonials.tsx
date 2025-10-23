"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Ava Martinez",
    photo: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Seamless booking and a spotless car. My go-to rental every time!",
  },
  {
    name: "Liam Johnson",
    photo: "/placeholder.svg?height=80&width=80",
    rating: 4,
    text: "Great value for money. Support was quick to help with my change.",
  },
  {
    name: "Noah Patel",
    photo: "/placeholder.svg?height=80&width=80",
    rating: 5,
    text: "Loved the Model 3. Super easy pick-up and drop-off process.",
  },
]

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 md:py-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold">What Drivers Say</h2>
        <p className="mt-2 text-muted-foreground">Real reviews from people who ride with us.</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <Card key={t.name} className="glass border border-border/60 bg-card/70 backdrop-blur-md shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <img
                  src={t.photo || "/placeholder.svg"}
                  alt={`Profile photo of ${t.name}`}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="flex items-center gap-1 text-primary">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
