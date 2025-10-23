"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit2, Trash2, X } from "lucide-react"

interface FAQ {
  id: string
  question: string
  answer: string
  order_index: number
}

export default function FaqManagement() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    order_index: 0,
  })

  useEffect(() => {
    fetchFaqs()
  }, [])

  const fetchFaqs = async () => {
    try {
      const response = await fetch("/api/faqs")
      const data = await response.json()
      setFaqs(data)
    } catch (error) {
      console.error("Error fetching FAQs:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const method = editingId ? "PUT" : "POST"
      const url = editingId ? `/api/faqs/${editingId}` : "/api/faqs"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        fetchFaqs()
        setIsOpen(false)
        setEditingId(null)
        setFormData({ question: "", answer: "", order_index: 0 })
      }
    } catch (error) {
      console.error("Error saving FAQ:", error)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this FAQ?")) {
      try {
        await fetch(`/api/faqs/${id}`, { method: "DELETE" })
        fetchFaqs()
      } catch (error) {
        console.error("Error deleting FAQ:", error)
      }
    }
  }

  const handleEdit = (faq: FAQ) => {
    setFormData(faq)
    setEditingId(faq.id)
    setIsOpen(true)
  }

  return (
    <div className="space-y-6">
      <Button onClick={() => setIsOpen(true)} className="gap-2">
        <Plus className="h-4 w-4" />
        Add New FAQ
      </Button>

      {isOpen && (
        <Card className="border-2 border-primary">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{editingId ? "Edit FAQ" : "Add New FAQ"}</CardTitle>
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
                placeholder="Question"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                required
              />
              <textarea
                placeholder="Answer"
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2"
                rows={4}
                required
              />
              <Input
                type="number"
                placeholder="Order Index"
                value={formData.order_index}
                onChange={(e) => setFormData({ ...formData, order_index: Number.parseInt(e.target.value) })}
              />
              <div className="flex gap-2">
                <Button type="submit">{editingId ? "Update FAQ" : "Add FAQ"}</Button>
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

      <div className="space-y-3">
        {faqs.map((faq) => (
          <Card key={faq.id}>
            <CardHeader>
              <CardTitle className="text-base">{faq.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{faq.answer}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleEdit(faq)} className="flex-1 gap-1">
                  <Edit2 className="h-4 w-4" />
                  Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(faq.id)} className="flex-1 gap-1">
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
