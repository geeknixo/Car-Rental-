"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit2, Trash2, X, ImageIcon } from "lucide-react"

interface Car {
  id: string
  name: string
  model: string
  year: number
  price_per_day: number
  category: string
  image_url: string
  description: string
  transmission: string
  fuel_type: string
  seats: number
}

export default function CarManagement() {
  const [cars, setCars] = useState<Car[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    model: "",
    year: new Date().getFullYear(),
    price_per_day: 0,
    category: "economy",
    image_url: "",
    description: "",
    transmission: "automatic",
    fuel_type: "petrol",
    seats: 5,
  })

  useEffect(() => {
    fetchCars()
  }, [])

  const fetchCars = async () => {
    try {
      const response = await fetch("/api/cars")
      const data = await response.json()
      setCars(data)
    } catch (error) {
      console.error("Error fetching cars:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const method = editingId ? "PUT" : "POST"
      const url = editingId ? `/api/cars/${editingId}` : "/api/cars"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchCars()
        setIsOpen(false)
        setEditingId(null)
        setFormData({
          name: "",
          model: "",
          year: new Date().getFullYear(),
          price_per_day: 0,
          category: "economy",
          image_url: "",
          description: "",
          transmission: "automatic",
          fuel_type: "petrol",
          seats: 5,
        })
      }
    } catch (error) {
      console.error("Error saving car:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this car?")) {
      try {
        await fetch(`/api/cars/${id}`, { method: "DELETE" })
        fetchCars()
      } catch (error) {
        console.error("Error deleting car:", error)
      }
    }
  }

  const handleEdit = (car: Car) => {
    setFormData({
      name: car.name || "",
      model: car.model || "",
      year: car.year || new Date().getFullYear(),
      price_per_day: car.price_per_day || 0,
      category: car.category || "economy",
      image_url: car.image_url || "",
      description: car.description || "",
      transmission: car.transmission || "automatic",
      fuel_type: car.fuel_type || "petrol",
      seats: car.seats || 5,
    })
    setEditingId(car.id)
    setIsOpen(true)
  }

  return (
    <div className="space-y-6">
      <Button onClick={() => setIsOpen(true)} className="gap-2">
        <Plus className="h-4 w-4" />
        Add New Car
      </Button>

      {isOpen && (
        <Card className="border-2 border-primary">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingId ? "Edit Car" : "Add New Car"}</CardTitle>
            <button
              onClick={() => {
                setIsOpen(false)
                setEditingId(null)
              }}
            >
              <X className="h-5 w-5" />
            </button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {formData.image_url && (
                <div className="rounded-lg border border-border p-3">
                  <p className="mb-2 text-sm font-medium">Image Preview</p>
                  <img
                    src={formData.image_url || "/placeholder.svg"}
                    alt="Car preview"
                    className="h-40 w-full rounded object-cover"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input
                  placeholder="Car Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  placeholder="Model"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  required
                />
                <Input
                  type="number"
                  placeholder="Year"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: Number.parseInt(e.target.value) })}
                  required
                />
                <Input
                  type="number"
                  placeholder="Price per Day (₹)"
                  value={formData.price_per_day}
                  onChange={(e) => setFormData({ ...formData, price_per_day: Number.parseFloat(e.target.value) })}
                  required
                />
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="economy">Economy</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="luxury">Luxury</option>
                </select>
                <div className="flex gap-2">
                  <Input
                    placeholder="Image URL"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    className="flex-1"
                  />
                  <Button type="button" variant="outline" size="icon">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </div>
                <select
                  value={formData.transmission}
                  onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                  className="rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="automatic">Automatic</option>
                  <option value="manual">Manual</option>
                </select>
                <select
                  value={formData.fuel_type}
                  onChange={(e) => setFormData({ ...formData, fuel_type: e.target.value })}
                  className="rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="electric">Electric</option>
                </select>
                <Input
                  type="number"
                  placeholder="Seats"
                  value={formData.seats}
                  onChange={(e) => setFormData({ ...formData, seats: Number.parseInt(e.target.value) })}
                  required
                />
              </div>
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                rows={3}
              />
              <div className="flex gap-2">
                <Button type="submit">{editingId ? "Update Car" : "Add Car"}</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsOpen(false)
                    setEditingId(null)
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <Card key={car.id}>
            <CardHeader>
              <CardTitle className="text-lg">{car.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {car.image_url && (
                <img
                  src={car.image_url || "/placeholder.svg"}
                  alt={car.name}
                  className="h-32 w-full rounded object-cover"
                />
              )}
              <div className="space-y-1 text-sm">
                <p className="text-muted-foreground">
                  {car.model} • {car.year}
                </p>
                <p className="font-semibold">₹{car.price_per_day}/day</p>
                <p className="text-xs text-muted-foreground">
                  {car.category} • {car.transmission} • {car.fuel_type}
                </p>
                <p className="text-xs text-muted-foreground">{car.seats} seats</p>
                {car.description && <p className="text-xs text-muted-foreground line-clamp-2">{car.description}</p>}
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => handleEdit(car)} className="flex-1 gap-1">
                  <Edit2 className="h-4 w-4" />
                  Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(car.id)} className="flex-1 gap-1">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
