"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Trash2 } from "lucide-react"
import { useItems } from "../providers"

export default function LostItemsPage() {
  const { lostItems, deleteLostItem } = useItems()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Electronics", "Wallet", "Bag", "Keys", "Phone", "Jewelry", "Documents", "Other"]

  const filteredItems = lostItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleDeleteItem = (itemId: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteLostItem(itemId)
    }
  }

  return (
    <main className="min-h-screen bg-background">
     
      <header className="border-b border-border">
        <nav className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            Lost & Found
          </Link>
          <div className="flex gap-4">
            <Link href="/post-lost-item">
              <Button>Report Lost Item</Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </nav>
      </header>

      
      <section className="bg-card border-b border-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Input
              type="text"
              placeholder="Search for lost items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-6">No lost items reported yet.</p>
            <Link href="/post-lost-item">
              <Button>Report Your Lost Item</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-muted">
                  {item.imagePreview ? (
                    <img
                      src={item.imagePreview || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img src="/placeholder.svg" alt={item.title} className="w-full h-full object-cover" />
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription>{item.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-foreground">{item.description}</p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">Location Lost:</span> {item.location}
                    </p>
                    <p>
                      <span className="font-semibold">Date Lost:</span> {item.dateLost}
                    </p>
                    {item.lastSeen && (
                      <p>
                        <span className="font-semibold">Last Seen:</span> {item.lastSeen}
                      </p>
                    )}
                    {item.reward && (
                      <p>
                        <span className="font-semibold">Reward:</span>{" "}
                        <span className="text-green-600">{item.reward}</span>
                      </p>
                    )}
                    {item.contactName && (
                      <p>
                        <span className="font-semibold">Contact:</span> {item.contactName}
                      </p>
                    )}
                  </div>
                  <Button variant="destructive" onClick={() => handleDeleteItem(item.id)} className="w-full">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Post
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
