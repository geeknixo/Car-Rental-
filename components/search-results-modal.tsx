"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, MapPin, Calendar } from "lucide-react"
import Image from "next/image"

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

interface SearchResultsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  cars: Car[]
  location: string
  pickup: string
  dropoff: string
}

export default function SearchResultsModal({
  open,
  onOpenChange,
  cars,
  location,
  pickup,
  dropoff,
}: SearchResultsModalProps) {
  const handleWhatsApp = (car: Car) => {
    const message = `Hi, I want to book a ${car.year} ${car.model} (${car.category}) for rental. Location: ${location}, Pick-up: ${pickup}, Drop-off: ${dropoff}. Price: ₹${car.price_per_day}/day`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/916367081280?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Available Cars</DialogTitle>
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {location}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {pickup} to {dropoff}
            </div>
          </div>
        </DialogHeader>

        {cars.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No cars available for your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cars.map((car) => (
              <Card key={car.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-48 w-full bg-muted">
                    {car.image_url && (
                      <Image
                        src={car.image_url || "/placeholder.svg"}
                        alt={`${car.year} ${car.model}`}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">
                      {car.year} {car.model}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{car.category}</p>

                    <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Transmission:</span>
                        <p className="font-medium">{car.transmission}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Fuel:</span>
                        <p className="font-medium">{car.fuel_type}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Seats:</span>
                        <p className="font-medium">{car.seats}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Price/Day:</span>
                        <p className="font-semibold text-primary">₹{car.price_per_day}</p>
                      </div>
                    </div>

                    <Button onClick={() => handleWhatsApp(car)} className="w-full bg-green-600 hover:bg-green-700">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Get Car Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
