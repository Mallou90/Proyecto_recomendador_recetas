"use client"

import { Clock, ChefHat } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FavoriteButton } from "@/components/favorite-button"
import type { Recipe } from "@/lib/recipes"

interface RecipeCardProps {
  recipe: Recipe
  onSelect?: (recipe: Recipe) => void
  isFavorite?: boolean
  showFavoriteButton?: boolean
}

export function RecipeCard({ recipe, onSelect, isFavorite = false, showFavoriteButton = false }: RecipeCardProps) {
  const ingredientsList = recipe.ingredientes.split(",").map((i) => i.trim())

  return (
    <Card
      className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onSelect?.(recipe)}
    >
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img src={recipe.imagen_url || "/placeholder.svg"} alt={recipe.nombre} className="object-cover w-full h-full" />
        {showFavoriteButton && (
          <div className="absolute top-2 right-2">
            <FavoriteButton recipeId={recipe.id} initialIsFavorite={isFavorite} />
          </div>
        )}
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg">{recipe.nombre}</CardTitle>
          <Badge variant="outline">{recipe.categoria}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1">
            {ingredientsList.slice(0, 4).map((ingredient, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {ingredient}
              </Badge>
            ))}
            {ingredientsList.length > 4 && (
              <Badge variant="secondary" className="text-xs">
                +{ingredientsList.length - 4} más
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{recipe.tiempo_preparacion} min</span>
        </div>
        <div className="flex items-center gap-1">
          <ChefHat className="h-4 w-4" />
          <span>{recipe.dificultad}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
