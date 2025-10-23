"use client"

import { Shield, Headphones, BadgeCheck, MousePointer2 } from "lucide-react"

const FEATURES = [
  { icon: Shield, title: "No Hidden Charges", desc: "Transparent pricing with no surprises." },
  { icon: Headphones, title: "24/7 Support", desc: "We are here whenever you need us." },
  { icon: BadgeCheck, title: "Affordable Prices", desc: "Premium cars at friendly rates." },
  { icon: MousePointer2, title: "Easy Booking", desc: "Book your car in just a few clicks." },
]

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 md:py-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold">Why Choose Us</h2>
        <p className="mt-2 text-muted-foreground">A premium, customer-first experience designed for your journeys.</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-xl glass p-5">
            <f.icon className="h-6 w-6" aria-hidden="true" />
            <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
