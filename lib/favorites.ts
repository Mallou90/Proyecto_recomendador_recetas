import { sql } from "./db"
import type { Recipe } from "./recipes"

export interface Favorite {
  id: number
  usuario_id: number
  receta_id: number
  fecha_agregado: Date
}

export async function addFavorite(userId: number, recipeId: number): Promise<void> {
  await sql`
    INSERT INTO favoritos (usuario_id, receta_id)
    VALUES (${userId}, ${recipeId})
    ON CONFLICT (usuario_id, receta_id) DO NOTHING
  `
}

export async function removeFavorite(userId: number, recipeId: number): Promise<void> {
  await sql`
    DELETE FROM favoritos
    WHERE usuario_id = ${userId} AND receta_id = ${recipeId}
  `
}

export async function isFavorite(userId: number, recipeId: number): Promise<boolean> {
  const result = await sql`
    SELECT id FROM favoritos
    WHERE usuario_id = ${userId} AND receta_id = ${recipeId}
  `
  return result.length > 0
}

export async function getUserFavorites(userId: number): Promise<Recipe[]> {
  const result = await sql`
    SELECT r.*
    FROM recetas r
    INNER JOIN favoritos f ON r.id = f.receta_id
    WHERE f.usuario_id = ${userId}
    ORDER BY f.fecha_agregado DESC
  `
  return result as Recipe[]
}

export async function getFavoriteIds(userId: number): Promise<number[]> {
  const result = await sql`
    SELECT receta_id FROM favoritos
    WHERE usuario_id = ${userId}
  `
  return result.map((row: any) => row.receta_id)
}
