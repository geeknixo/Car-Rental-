// new glassmorphic booking widget
"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, CalendarIcon, Search } from "lucide-react"
import { useState } from "react"

export default function BookingWidget() {
  const [location, setLocation] = useState("")
  const [pickup, setPickup] = useState("")
  const [dropoff, setDropoff] = useState("")

  function onSearch(e: React.FormEvent) {
    e.preventDefault()
    // In a real app, trigger search route/action here
    // console.log('[v0] Search', { location, pickup, dropoff })
    alert(`Searching cars in ${location || "your area"} from ${pickup || "..."} to ${dropoff || "..."}`)
  }

  return (
    <Card className="glass">
      <CardContent className="p-4">
        <form onSubmit={onSearch} className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="flex flex-col">
            <label className="mb-1 text-sm text-muted-foreground">Location</label>
            <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or airport"
                className="border-0 p-0 focus-visible:ring-0"
                aria-label="Location"
              />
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
            <Button type="submit" className="w-full">
              <Search className="mr-2 h-4 w-4" aria-hidden="true" />
              Search
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
