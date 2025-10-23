"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit2, Trash2, X, MapPin } from "lucide-react"

interface City {
  id: string
  name: string
  description: string
}

export default function CitiesManagement() {
  const [cities, setCities] = useState<City[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  })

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const method = editingId ? "PUT" : "POST"
      const url = editingId ? `/api/cities/${editingId}` : "/api/cities"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchCities()
        setIsOpen(false)
        setEditingId(null)
        setFormData({
          name: "",
          description: "",
        })
      }
    } catch (error) {
      console.error("Error saving city:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this city?")) {
      try {
        await fetch(`/api/cities/${id}`, { method: "DELETE" })
        fetchCities()
      } catch (error) {
        console.error("Error deleting city:", error)
      }
    }
  }

  const handleEdit = (city: City) => {
    setFormData(city)
    setEditingId(city.id)
    setIsOpen(true)
  }

  return (
    <div className="space-y-6">
      <Button onClick={() => setIsOpen(true)} className="gap-2">
        <Plus className="h-4 w-4" />
        Add New City
      </Button>

      {isOpen && (
        <Card className="border-2 border-primary">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingId ? "Edit City" : "Add New City"}</CardTitle>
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
              <Input
                placeholder="City Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <textarea
                placeholder="Description (optional)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                rows={3}
              />
              <div className="flex gap-2">
                <Button type="submit">{editingId ? "Update City" : "Add City"}</Button>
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
        {cities.map((city) => (
          <Card key={city.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="h-5 w-5" />
                {city.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {city.description && <p className="text-sm text-muted-foreground">{city.description}</p>}
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => handleEdit(city)} className="flex-1 gap-1">
                  <Edit2 className="h-4 w-4" />
                  Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(city.id)} className="flex-1 gap-1">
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
