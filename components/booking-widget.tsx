"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, CalendarIcon, Search } from "lucide-react"
import { useState, useEffect } from "react"
import SearchResultsModal from "./search-results-modal"

interface City {
  id: string
  name: string
}

interface Car {
  id: string
  model: string
  year: number
  price_per_day: number
  category: string
  transmission: string
  fuel_type: string
  seats: number
  image_url: string
}

export default function BookingWidget() {
  const [location, setLocation] = useState("")
  const [pickup, setPickup] = useState("")
  const [dropoff, setDropoff] = useState("")
  const [cities, setCities] = useState<City[]>([])
  const [showCities, setShowCities] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [availableCars, setAvailableCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCities()
  }, [])

  const fetchCities = async () => {
    try {
      const response = await fetch("/api/cities")
      const data = await response.json()
      setCities(data)
    } catch (error) {
      console.error("Error fetching cities:", error)
    }
  }

  async function onSearch(e: React.FormEvent) {
    e.preventDefault()

    if (!location || !pickup || !dropoff) {
      alert("Please fill in all fields")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/cars")
      const cars = await response.json()
      setAvailableCars(cars)
      setShowResults(true)
    } catch (error) {
      console.error("Error fetching cars:", error)
      alert("Error searching for cars")
    } finally {
      setLoading(false)
    }
  }

  const filteredCities = cities.filter((city) => city.name.toLowerCase().includes(location.toLowerCase()))

  return (
    <>
      <Card className="glass">
        <CardContent className="p-4">
          <form onSubmit={onSearch} className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="flex flex-col">
              <label className="mb-1 text-sm text-muted-foreground">Location</label>
              <div className="relative">
                <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <Input
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value)
                      setShowCities(true)
                    }}
                    onFocus={() => setShowCities(true)}
                    placeholder="City or airport"
                    className="border-0 p-0 focus-visible:ring-0"
                    aria-label="Location"
                  />
                </div>
                {showCities && filteredCities.length > 0 && (
                  <div className="absolute top-full left-0 right-0 z-10 mt-1 rounded-md border border-input bg-background shadow-lg">
                    {filteredCities.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => {
                          setLocation(city.name)
                          setShowCities(false)
                        }}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-muted"
                      >
                        {city.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-sm text-muted-foreground">Pick-up date</label>
              <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2">
                <CalendarIcon className="h-4 w-4" aria-hidden="true" />
                <Input
                  type="date"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="border-0 p-0 focus-visible:ring-0"
                  aria-label="Pick-up date"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-sm text-muted-foreground">Drop-off date</label>
              <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2">
                <CalendarIcon className="h-4 w-4" aria-hidden="true" />
                <Input
                  type="date"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="border-0 p-0 focus-visible:ring-0"
                  aria-label="Drop-off date"
                />
              </div>
            </div>

            <div className="flex items-end">
              <Button type="submit" className="w-full" disabled={loading}>
                <Search className="mr-2 h-4 w-4" aria-hidden="true" />
                {loading ? "Searching..." : "Search"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <SearchResultsModal
        open={showResults}
        onOpenChange={setShowResults}
        cars={availableCars}
        location={location}
        pickup={pickup}
        dropoff={dropoff}
      />
    </>
  )
}
