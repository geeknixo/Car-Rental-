"use client"

import { useState, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Clock, Fuel } from "lucide-react"
import Navbar from "@/components/site-navbar"
import BookingWidget from "@/components/booking-widget"
import CategoryFilter from "@/components/category-filter"
import WhyChooseUs from "@/components/why-choose-us"
import Testimonials from "@/components/testimonials"
import SiteFooter from "@/components/site-footer"
import FloatingActions from "@/components/floating-actions"
import FAQSection from "@/components/faq-section"

type CarItem = {
  id: string
  name: string
  image_url: string
  price_per_day: number
  transmission: string
  fuel_type: string
  category: string
  model: string
  year: number
}

const ALL_CATEGORIES = ["economy", "sedan", "suv", "luxury"]

export default function HomePage() {
  const [cars, setCars] = useState<CarItem[]>([])
  const [category, setCategory] = useState<string>("All")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch("/api/cars")
        const data = await response.json()
        setCars(data)
      } catch (error) {
        console.error("Error fetching cars:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [])

  const filteredCars = useMemo(() => {
    if (category === "All") return cars
    return cars.filter((c) => c.category.toLowerCase() === category.toLowerCase())
  }, [category, cars])

  return (
    <main className="relative">
      {/* Navbar (fixed, transparent) */}
      <Navbar />

      {/* Hero */}
      <section className="relative isolate">
        {/* Background image */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/hero-car-highway-at-sunset.jpg"
            alt="Modern car driving on a highway at golden hour"
            className="h-[70vh] w-full object-cover"
          />
          {/* Scrim + pattern */}
          <div className="absolute inset-0 pattern-grid" />
          <div className="absolute inset-0 bg-foreground/5" />
        </div>

        <div className="mx-auto max-w-6xl px-4">
          <div className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
            {/* Headline and tagline inside a soft card for contrast */}
            <div className="max-w-xl rounded-xl border border-border/60 bg-card/70 p-6 backdrop-blur-md shadow-sm">
              <h1 className="text-pretty text-4xl font-semibold tracking-tight md:text-5xl">Drive Your Freedom</h1>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Premium self-drive car rentals with transparent pricing and effortless booking.
              </p>
            </div>

            {/* Booking widget - glassmorphism */}
            <div className="mt-4 w-full max-w-3xl">
              <BookingWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Featured Cars</h2>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
            View all
          </Link>
        </div>

        <div className="mt-6">
          <CategoryFilter
            categories={["All", ...ALL_CATEGORIES]}
            selected={category}
            onSelect={(c) => setCategory(c)}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="col-span-full text-center py-8">Loading cars...</div>
          ) : filteredCars.length > 0 ? (
            filteredCars.map((car) => <CarCard key={car.id} car={car} />)
          ) : (
            <div className="col-span-full text-center py-8 text-muted-foreground">No cars found in this category</div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <Card className="glass border border-border/60 bg-card/70 backdrop-blur-md shadow-md">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="text-balance text-2xl font-semibold">Ready to drive off?</h3>
              <p className="mt-2 text-muted-foreground">Find the perfect car for your next journey in minutes.</p>
            </div>
            <Button size="lg">Book Your Car</Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <SiteFooter />

      {/* Mobile sticky and chatbot */}
      <FloatingActions />
    </main>
  )
}

function CarCard({ car }: { car: CarItem }) {
  return (
    <Card className="group overflow-hidden border border-border/60 shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="p-0">
        <img
          src={car.image_url || "/placeholder.svg"}
          alt={`${car.name} - ${car.category}`}
          className="h-48 w-full object-cover"
        />
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg font-semibold">{car.name}</CardTitle>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">From</div>
            <div className="text-lg font-semibold">
              ₹{car.price_per_day}
              <span className="ml-1 text-sm text-muted-foreground">/day</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="h-4 w-4" aria-hidden="true" />
            <span>{car.fuel_type}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">Book Now</Button>
      </CardFooter>
    </Card>
  )
}
