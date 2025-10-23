"use client"

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

const FAQs = [
  {
    id: "1",
    question: "What is the minimum age to rent a self-drive car in India?",
    answer:
      "The minimum age to rent a self-drive car in India is typically 21 years old. You must also possess a valid driving license and a valid ID proof. Some premium vehicles may have a higher minimum age requirement of 25 years.",
  },
  {
    id: "2",
    question: "Can I rent a self-drive car in India without a driving license?",
    answer:
      "No, a valid driving license is mandatory to rent a self-drive car. You must present either an Indian driving license or an International Driving Permit (IDP) along with your passport for foreign nationals.",
  },
  {
    id: "3",
    question: "What documents do foreigners need to rent a car in India?",
    answer:
      "Foreigners need to provide a valid passport, International Driving Permit (IDP), and their home country driving license. Some rental companies may also require a credit card for security deposit and booking confirmation.",
  },
  {
    id: "4",
    question: "What are the penalties for traffic violations during self-drive rental in India?",
    answer:
      "Traffic violation penalties vary depending on the offense. Common fines range from ₹100 to ₹10,000. Serious violations like drunk driving can result in license suspension and legal action. The rental company may also charge additional fees.",
  },
  {
    id: "5",
    question: "Can I rent a car with an international license in India?",
    answer:
      "Yes, you can rent a car with an International Driving Permit (IDP) along with your home country driving license. The IDP must be valid and accompanied by your original driving license for the rental to be approved.",
  },
  {
    id: "6",
    question: "How does self-drive car rental compare to using taxis and cabs in India?",
    answer:
      "Self-drive rentals offer more flexibility and privacy compared to taxis. You have control over your itinerary and travel time. However, taxis may be more convenient for short distances in cities, while self-drive is ideal for long-distance travel and exploring at your own pace.",
  },
  {
    id: "7",
    question: "Is it easier to explore India with a self-drive car rental compared to local transport?",
    answer:
      "Yes, self-drive rentals provide greater freedom and flexibility to explore India at your own pace. You can visit remote locations and set your own schedule. However, local transport like trains and buses are more economical for long distances.",
  },
  {
    id: "8",
    question: "Which transport option is the cheapest in India?",
    answer:
      "Public buses and trains are typically the cheapest transport options in India. However, for group travel or specific itineraries, self-drive car rentals can be cost-effective when split among passengers.",
  },
]

export default function FAQSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-4 md:py-6">
      {/* Title with decorative lines */}
      <div className="mb-6 flex items-center justify-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <h2 className="text-center text-2xl font-semibold md:text-3xl">Planning Your Car Rental? Check Our FAQs</h2>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* FAQ Grid - 2 columns on desktop, 1 on mobile */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {FAQs.map((faq) => (
          <Accordion key={faq.id} type="single" collapsible className="w-full">
            <AccordionItem value={faq.id} className="border border-border/60 rounded-lg px-4">
              <AccordionTrigger className="py-4 hover:no-underline">
                <span className="text-left text-sm font-medium">Q. {faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </div>
    </section>
  )
}
