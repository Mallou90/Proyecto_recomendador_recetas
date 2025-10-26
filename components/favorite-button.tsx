"use client"

import type React from "react"

import { useState, useTransition } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toggleFavoriteAction } from "@/app/actions/favorites"
import { useToast } from "@/hooks/use-toast"

interface FavoriteButtonProps {
  recipeId: number
  initialIsFavorite: boolean
  variant?: "default" | "ghost" | "outline"
  size?: "default" | "sm" | "lg" | "icon"
}

export function FavoriteButton({ recipeId, initialIsFavorite, variant = "ghost", size = "icon" }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite)
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation()

    startTransition(async () => {
      const result = await toggleFavoriteAction(recipeId)

      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        })
      } else if (result.success) {
        setIsFavorite(result.isFavorited!)
        toast({
          title: result.isFavorited ? "Agregado a favoritos" : "Eliminado de favoritos",
          description: result.isFavorited
            ? "La receta se agregó a tus favoritos"
            : "La receta se eliminó de tus favoritos",
        })
      }
    })
  }

  return (
    <Button variant={variant} size={size} onClick={handleToggle} disabled={isPending} className="relative">
      <Heart
        className={`h-5 w-5 transition-all ${isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
      />
    </Button>
  )
}
