"use server"

import { getSession } from "@/lib/session"
import {
  searchRecipesByIngredients,
  getAllRecipes,
  getRecipeById,
  saveSearchHistory,
  getSearchHistory,
} from "@/lib/recipes"

export async function searchRecipesAction(ingredients: string[]) {
  try {
    const recipes = await searchRecipesByIngredients(ingredients)

    // Save search history if user is logged in
    const user = await getSession()
    if (user && ingredients.length > 0) {
      await saveSearchHistory(user.id, ingredients.join(", "))
    }

    return { recipes }
  } catch (error) {
    console.error("[v0] Search recipes error:", error)
    return { error: "Error al buscar recetas" }
  }
}

export async function getAllRecipesAction() {
  try {
    const recipes = await getAllRecipes()
    return { recipes }
  } catch (error) {
    console.error("[v0] Get all recipes error:", error)
    return { error: "Error al obtener recetas" }
  }
}

export async function getRecipeByIdAction(id: number) {
  try {
    const recipe = await getRecipeById(id)
    return { recipe }
  } catch (error) {
    console.error("[v0] Get recipe error:", error)
    return { error: "Error al obtener receta" }
  }
}

export async function getSearchHistoryAction() {
  try {
    const user = await getSession()
    if (!user) {
      return { history: [] }
    }

    const history = await getSearchHistory(user.id)
    return { history }
  } catch (error) {
    console.error("[v0] Get search history error:", error)
    return { error: "Error al obtener historial" }
  }
}
