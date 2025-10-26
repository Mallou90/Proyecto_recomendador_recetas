import { sql } from "./db"

export interface Recipe {
  id: number
  nombre: string
  ingredientes: string
  instrucciones: string
  tiempo_preparacion: number
  dificultad: string
  categoria: string
  imagen_url: string
  fecha_creacion: Date
}

export async function searchRecipesByIngredients(ingredients: string[]): Promise<Recipe[]> {
  if (ingredients.length === 0) {
    return getAllRecipes()
  }

  // Build search condition for each ingredient
  const searchConditions = ingredients.map((ingredient) => `LOWER(ingredientes) LIKE LOWER('%${ingredient}%')`)

  const query = `
    SELECT * FROM recetas
    WHERE ${searchConditions.join(" AND ")}
    ORDER BY nombre
  `

  const result = await sql.unsafe(query)
  return result as Recipe[]
}

export async function getAllRecipes(): Promise<Recipe[]> {
  const result = await sql`
    SELECT * FROM recetas
    ORDER BY nombre
  `
  return result as Recipe[]
}

export async function getRecipeById(id: number): Promise<Recipe | null> {
  const result = await sql`
    SELECT * FROM recetas
    WHERE id = ${id}
  `
  return (result[0] as Recipe) || null
}

export async function getRecipesByCategory(category: string): Promise<Recipe[]> {
  const result = await sql`
    SELECT * FROM recetas
    WHERE categoria = ${category}
    ORDER BY nombre
  `
  return result as Recipe[]
}

export async function saveSearchHistory(userId: number, searchTerm: string) {
  await sql`
    INSERT INTO historial_busquedas (usuario_id, termino_busqueda)
    VALUES (${userId}, ${searchTerm})
  `
}

export async function getSearchHistory(userId: number, limit = 10) {
  const result = await sql`
    SELECT DISTINCT termino_busqueda, MAX(fecha_busqueda) as fecha_busqueda
    FROM historial_busquedas
    WHERE usuario_id = ${userId}
    GROUP BY termino_busqueda
    ORDER BY fecha_busqueda DESC
    LIMIT ${limit}
  `
  return result
}
