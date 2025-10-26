"use client"

import { useState } from "react"
import { RecipeCard } from "@/components/recipe-card"
import { RecipeDetail } from "@/components/recipe-detail"
import type { Recipe } from "@/lib/recipes"

interface RecipeGridProps {
  recipes: Recipe[]
  favoriteIds?: number[]
  showFavoriteButton?: boolean
}

export function RecipeGrid({ recipes, favoriteIds = [], showFavoriteButton = false }: RecipeGridProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)

  return (
    <>
      {recipes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No se encontraron recetas con esos ingredientes</p>
          <p className="text-sm text-muted-foreground mt-2">Intenta con otros ingredientes</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onSelect={setSelectedRecipe}
              isFavorite={favoriteIds.includes(recipe.id)}
              showFavoriteButton={showFavoriteButton}
            />
          ))}
        </div>
      )}

      {selectedRecipe && <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />}
    </>
  )
}
