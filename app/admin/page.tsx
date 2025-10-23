"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CarManagement from "@/components/admin/car-management"
import ReviewManagement from "@/components/admin/review-management"
import FaqManagement from "@/components/admin/faq-management"
import CitiesManagement from "@/components/admin/cities-management"
import { Car, MessageSquare, HelpCircle, MapPin } from "lucide-react"

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="mt-2 text-muted-foreground">Manage cars, reviews, FAQs, and cities</p>
        </div>

        <Tabs defaultValue="cars" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="cars" className="flex items-center gap-2">
              <Car className="h-4 w-4" />
              <span className="hidden sm:inline">Cars</span>
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Reviews</span>
            </TabsTrigger>
            <TabsTrigger value="faqs" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              <span className="hidden sm:inline">FAQs</span>
            </TabsTrigger>
            <TabsTrigger value="cities" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Cities</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cars" className="mt-6">
            <CarManagement />
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <ReviewManagement />
          </TabsContent>

          <TabsContent value="faqs" className="mt-6">
            <FaqManagement />
          </TabsContent>

          <TabsContent value="cities" className="mt-6">
            <CitiesManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
