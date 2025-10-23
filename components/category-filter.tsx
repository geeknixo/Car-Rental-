"use client"

import { Button } from "@/components/ui/button"

type Props = {
  categories: Array<string>
  selected: string
  onSelect: (c: string) => void
}

export default function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {categories.map((c) => (
        <Button
          key={c}
          variant={selected === c ? "default" : "secondary"}
          onClick={() => onSelect(c)}
          className="rounded-full px-4"
          size="sm"
        >
          {c}
        </Button>
      ))}
    </div>
  )
}
