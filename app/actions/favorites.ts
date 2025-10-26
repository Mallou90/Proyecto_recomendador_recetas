"use server"

import { revalidatePath } from "next/cache"
import { getSession } from "@/lib/session"
import { addFavorite, removeFavorite, getUserFavorites, getFavoriteIds } from "@/lib/favorites"

export async function toggleFavoriteAction(recipeId: number) {
  try {
    const user = await getSession()
    if (!user) {
      return { error: "Debes iniciar sesión para agregar favoritos" }
    }

    const favoriteIds = await getFavoriteIds(user.id)
    const isFavorited = favoriteIds.includes(recipeId)

    if (isFavorited) {
      await removeFavorite(user.id, recipeId)
    } else {
      await addFavorite(user.id, recipeId)
    }

    revalidatePath("/")
    revalidatePath("/favorites")

    return { success: true, isFavorited: !isFavorited }
  } catch (error) {
    console.error("[v0] Toggle favorite error:", error)
    return { error: "Error al actualizar favorito" }
  }
}

export async function getUserFavoritesAction() {
  try {
    const user = await getSession()
    if (!user) {
      return { favorites: [] }
    }

    const favorites = await getUserFavorites(user.id)
    return { favorites }
  } catch (error) {
    console.error("[v0] Get favorites error:", error)
    return { error: "Error al obtener favoritos" }
  }
}

export async function getFavoriteIdsAction() {
  try {
    const user = await getSession()
    if (!user) {
      return { favoriteIds: [] }
    }

    const favoriteIds = await getFavoriteIds(user.id)
    return { favoriteIds }
  } catch (error) {
    console.error("[v0] Get favorite IDs error:", error)
    return { error: "Error al obtener favoritos" }
  }
}
