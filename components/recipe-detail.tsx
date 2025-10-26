"use client"

import { Clock, ChefHat, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Recipe } from "@/lib/recipes"

interface RecipeDetailProps {
  recipe: Recipe
  onClose: () => void
}

export function RecipeDetail({ recipe, onClose }: RecipeDetailProps) {
  const ingredientsList = recipe.ingredientes.split(",").map((i) => i.trim())
  const instructionsList = recipe.instrucciones
    .split(/\d+\./)
    .filter(Boolean)
    .map((i) => i.trim())

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="relative">
          <Button variant="ghost" size="icon" className="absolute right-4 top-4" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
          <div className="aspect-video relative overflow-hidden rounded-lg bg-muted mb-4">
            <img
              src={recipe.imagen_url || "/placeholder.svg"}
              alt={recipe.nombre}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-2xl">{recipe.nombre}</CardTitle>
            <Badge>{recipe.categoria}</Badge>
          </div>
          <div className="flex gap-4 text-sm text-muted-foreground mt-2">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{recipe.tiempo_preparacion} minutos</span>
            </div>
            <div className="flex items-center gap-1">
              <ChefHat className="h-4 w-4" />
              <span>Dificultad: {recipe.dificultad}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-3">Ingredientes</h3>
            <ul className="space-y-2">
              {ingredientsList.map((ingredient, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3">Instrucciones</h3>
            <ol className="space-y-3">
              {instructionsList.map((instruction, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="font-semibold text-primary">{idx + 1}.</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
