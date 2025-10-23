"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit2, Trash2, X, Star } from "lucide-react"

interface Review {
  id: string
  name: string
  rating: number
  comment: string
  image_url: string
}

export default function ReviewManagement() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    comment: "",
    image_url: "",
  })

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const response = await fetch("/api/reviews")
      const data = await response.json()
      setReviews(data)
    } catch (error) {
      console.error("Error fetching reviews:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const method = editingId ? "PUT" : "POST"
      const url = editingId ? `/api/reviews/${editingId}` : "/api/reviews"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchReviews()
        setIsOpen(false)
        setEditingId(null)
        setFormData({ name: "", rating: 5, comment: "", image_url: "" })
      }
    } catch (error) {
      console.error("Error saving review:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this review?")) {
      try {
        await fetch(`/api/reviews/${id}`, { method: "DELETE" })
        fetchReviews()
      } catch (error) {
        console.error("Error deleting review:", error)
      }
    }
  }

  const handleEdit = (review: Review) => {
    setFormData({
      name: review.name || "",
      rating: review.rating || 5,
      comment: review.comment || "",
      image_url: review.image_url || "",
    })
    setEditingId(review.id)
    setIsOpen(true)
  }

  return (
    <div className="space-y-6">
      <Button onClick={() => setIsOpen(true)} className="gap-2">
        <Plus className="h-4 w-4" />
        Add New Review
      </Button>

      {isOpen && (
        <Card className="border-2 border-primary">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingId ? "Edit Review" : "Add New Review"}</CardTitle>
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
                placeholder="Customer Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <div>
                <label className="text-sm font-medium">Rating</label>
                <select
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: Number.parseInt(e.target.value) })}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="1">1 Star</option>
                  <option value="2">2 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="5">5 Stars</option>
                </select>
              </div>
              <Input
                placeholder="Image URL"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              />
              <textarea
                placeholder="Review Comment"
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                rows={4}
                required
              />
              <div className="flex gap-2">
                <Button type="submit">{editingId ? "Update Review" : "Add Review"}</Button>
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

      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{review.name}</CardTitle>
                  <div className="mt-1 flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {review.image_url && (
                <img
                  src={review.image_url || "/placeholder.svg"}
                  alt={review.name}
                  className="h-24 w-24 rounded-full object-cover"
                />
              )}
              <p className="text-sm">{review.comment}</p>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => handleEdit(review)} className="flex-1 gap-1">
                  <Edit2 className="h-4 w-4" />
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(review.id)}
                  className="flex-1 gap-1"
                >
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
