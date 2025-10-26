"use client"

import { useState, useEffect } from "react"
import { RecipeSearch } from "@/components/recipe-search"
import { RecipeGrid } from "@/components/recipe-grid"
import { SearchHistory } from "@/components/search-history"
import { searchRecipesAction, getSearchHistoryAction } from "@/app/actions/recipes"
import { getFavoriteIdsAction } from "@/app/actions/favorites"
import type { Recipe } from "@/lib/recipes"
import { Toaster } from "@/components/ui/toaster"

export default function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [searchHistory, setSearchHistory] = useState<Array<{ termino_busqueda: string; fecha_busqueda: Date }>>([])
  const [loading, setLoading] = useState(true)
  const [currentIngredients, setCurrentIngredients] = useState<string[]>([])

  useEffect(() => {
    loadInitialData()
  }, [])

  async function loadInitialData() {
    setLoading(true)
    try {
      const [recipesResult, favoritesResult, historyResult] = await Promise.all([
        searchRecipesAction([]),
        getFavoriteIdsAction(),
        getSearchHistoryAction(),
      ])

      if (recipesResult.recipes) {
        setRecipes(recipesResult.recipes)
      }
      if (favoritesResult.favoriteIds) {
        setFavoriteIds(favoritesResult.favoriteIds)
      }
      if (historyResult.history) {
        setSearchHistory(historyResult.history)
      }
    } catch (error) {
      console.error("[v0] Error loading initial data:", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(ingredients: string[]) {
    setCurrentIngredients(ingredients)
    setLoading(true)
    try {
      const result = await searchRecipesAction(ingredients)
      if (result.recipes) {
        setRecipes(result.recipes)
      }

      // Refresh search history if ingredients were provided
      if (ingredients.length > 0) {
        const historyResult = await getSearchHistoryAction()
        if (historyResult.history) {
          setSearchHistory(historyResult.history)
        }
      }
    } catch (error) {
      console.error("[v0] Search error:", error)
    } finally {
      setLoading(false)
    }
  }

  function handleSelectHistory(term: string) {
    const ingredients = term.split(",").map((i) => i.trim())
    handleSearch(ingredients)
  }

  return (
    <>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto py-8 px-4 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Busca Recetas por Ingredientes</h1>
            <p className="text-muted-foreground text-lg">
              Encuentra deliciosas recetas usando los ingredientes que tienes en casa
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <RecipeSearch onSearch={handleSearch} initialIngredients={currentIngredients} />
            {searchHistory.length > 0 && (
              <SearchHistory history={searchHistory} onSelectHistory={handleSelectHistory} />
            )}
          </div>

          <div>
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Cargando recetas...</p>
              </div>
            ) : (
              <RecipeGrid recipes={recipes} favoriteIds={favoriteIds} showFavoriteButton={true} />
            )}
          </div>
        </div>
      </div>
      <Toaster />
    </>
  )
}
