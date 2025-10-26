import { redirect } from "next/navigation"
import { getSession } from "@/lib/session"
import { getUserFavorites, getFavoriteIds } from "@/lib/favorites"
import { RecipeGrid } from "@/components/recipe-grid"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/toaster"
import Link from "next/link"

export default async function FavoritesPage() {
  const user = await getSession()

  if (!user) {
    redirect("/login")
  }

  const favorites = await getUserFavorites(user.id)
  const favoriteIds = await getFavoriteIds(user.id)

  return (
    <>
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mis Favoritos</h1>
          <p className="text-muted-foreground">Aquí encontrarás todas las recetas que has guardado como favoritas</p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Aún no tienes recetas favoritas</p>
            <Button asChild>
              <Link href="/">Explorar recetas</Link>
            </Button>
          </div>
        ) : (
          <RecipeGrid recipes={favorites} favoriteIds={favoriteIds} showFavoriteButton={true} />
        )}
      </div>
      <Toaster />
    </>
  )
}
