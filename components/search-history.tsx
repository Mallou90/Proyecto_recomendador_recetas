"use client"

import { Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SearchHistoryProps {
  history: Array<{ termino_busqueda: string; fecha_busqueda: Date }>
  onSelectHistory: (term: string) => void
}

export function SearchHistory({ history, onSelectHistory }: SearchHistoryProps) {
  if (history.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Búsquedas Recientes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {history.map((item, idx) => (
            <Badge
              key={idx}
              variant="outline"
              className="cursor-pointer hover:bg-accent"
              onClick={() => onSelectHistory(item.termino_busqueda)}
            >
              {item.termino_busqueda}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
