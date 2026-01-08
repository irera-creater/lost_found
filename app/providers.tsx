"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface PostedItem {
  id: string
  type: "lost" | "found"
  title: string
  description: string
  category: string
  location: string
  date: string
  image?: string
  postedBy?: string
  imagePreview?: string | null
  dateLost?: string
  lastSeen?: string
  reward?: string
  contactName?: string
  contactEmail?: string
  contactPhone?: string
 

}
interface ItemsContextType {
  foundItems: PostedItem[]
  lostItems: PostedItem[]
  addFoundItem: (item: Omit<PostedItem, "id" | "type">) => void
  addLostItem: (item: Omit<PostedItem, "id" | "type">) => void
  deleteFoundItem: (id: string) => void
  deleteLostItem: (id: string) => void
}

const ItemsContext = createContext<ItemsContextType | undefined>(undefined)

export function ItemsProvider({ children }: { children: React.ReactNode }) {
  const [foundItems, setFoundItems] = useState<PostedItem[]>([])
  const [lostItems, setLostItems] = useState<PostedItem[]>([])

  const addFoundItem = (item: Omit<PostedItem, "id" | "type">) => {
    const newItem: PostedItem = {
      ...item,
      id: Date.now().toString(),
      type: "found",
    }
    setFoundItems((prev) => [newItem, ...prev])
  }

  const addLostItem = (item: Omit<PostedItem, "id" | "type">) => {
    const newItem: PostedItem = {
      ...item,
      id: Date.now().toString(),
      type: "lost",
    }
    setLostItems((prev) => [newItem, ...prev])
  }

  const deleteFoundItem = (id: string) => {
    setFoundItems((prev) => prev.filter((item) => item.id !== id))
  }

  const deleteLostItem = (id: string) => {
    setLostItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <ItemsContext.Provider
      value={{ foundItems, lostItems, addFoundItem, addLostItem, deleteFoundItem, deleteLostItem }}
    >
      {children}
    </ItemsContext.Provider>
  )
}

export function useItems() {
  const context = useContext(ItemsContext)
  if (context === undefined) {
    throw new Error("useItems must be used within ItemsProvider")
  }
  return context
}
