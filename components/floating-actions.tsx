// <CHANGE> floating chatbot icon and mobile sticky Book Now button
"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export default function FloatingActions() {
  return (
    <>
      {/* Sticky Book Now on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-card/70 p-3 backdrop-blur-md shadow-md md:hidden">
        <Button className="w-full" size="lg">
          Book Now
        </Button>
      </div>

      {/* Floating Chatbot */}
      <button
        aria-label="Open chatbot"
        className="fixed bottom-20 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-card/70 shadow-md backdrop-blur-md hover:shadow-lg"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </button>
    </>
  )
}
