"use client"

import type React from "react"

import { useState } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface RecipeSearchProps {
  onSearch: (ingredients: string[]) => void
  initialIngredients?: string[]
}

export function RecipeSearch({ onSearch, initialIngredients = [] }: RecipeSearchProps) {
  const [ingredients, setIngredients] = useState<string[]>(initialIngredients)
  const [inputValue, setInputValue] = useState("")

  const addIngredient = () => {
    const trimmed = inputValue.trim().toLowerCase()
    if (trimmed && !ingredients.includes(trimmed)) {
      const newIngredients = [...ingredients, trimmed]
      setIngredients(newIngredients)
      setInputValue("")
      onSearch(newIngredients)
    }
  }

  const removeIngredient = (ingredient: string) => {
    const newIngredients = ingredients.filter((i) => i !== ingredient)
    setIngredients(newIngredients)
    onSearch(newIngredients)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addIngredient()
    }
  }

  const clearAll = () => {
    setIngredients([])
    onSearch([])
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Escribe un ingrediente (ej: pollo, tomate, arroz)"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10"
          />
        </div>
        <Button onClick={addIngredient} disabled={!inputValue.trim()}>
          Agregar
        </Button>
      </div>

      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground">Ingredientes:</span>
          {ingredients.map((ingredient) => (
            <Badge key={ingredient} variant="secondary" className="gap-1">
              {ingredient}
              <button onClick={() => removeIngredient(ingredient)} className="ml-1 hover:text-destructive">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Limpiar todo
          </Button>
        </div>
      )}
    </div>
  )
}
