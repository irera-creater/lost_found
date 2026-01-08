"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ContactModal } from "@/components/contact-modal"
import { useItems } from "../providers"
import { Trash2 } from "lucide-react"


const mockItems = [
  {
    id: "1",
    title: "Black Wallet",
    description: "Found near Central Park. Contains ID and cards.",
    category: "Wallet",
    location: "Central Park, New York",
    date: "2024-01-15",
    image: "/black-wallet.jpg",
    postedBy: "Sarah Johnson",
  },
  {
    id: "2",
    title: "Silver Earphones",
    description: "Apple AirPods found at subway station.",
    category: "Electronics",
    location: "Times Square Station, New York",
    date: "2024-01-14",
    image: "/silver-earphones.jpg",
    postedBy: "Michael Chen",
  },
  {
    id: "3",
    title: "Red Backpack",
    description: "Found in coffee shop with laptop inside.",
    category: "Bag",
    location: "Greenwich Village, New York",
    date: "2024-01-13",
    image: "/red-backpack.jpg",
    postedBy: "Emma Wilson",
  },
]

export default function ItemsPage() {
 
  const { foundItems, deleteFoundItem } = useItems()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [contactModal, setContactModal] = useState<{
    isOpen: boolean
    itemId: string
    itemTitle: string
    finderName: string
  }>({
    isOpen: false,
    itemId: "",
    itemTitle: "",
    finderName: "",
  })

  const categories = ["All", "Electronics", "Wallet", "Bag", "Keys", "Phone", "Other"]

  const allItems = [...mockItems, ...foundItems]

  const filteredItems = allItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleContactClick = (itemId: string, itemTitle: string, finderName: string) => {
    setContactModal({
      isOpen: true,
      itemId,
      itemTitle,
      finderName,
    })
  }

 
  const handleDeleteItem = (itemId: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteFoundItem(itemId)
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
            <Link href="/post-item">
              <Button>Post Found Item</Button>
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
            <p className="text-lg text-muted-foreground">No items found. Try adjusting your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-muted">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription>{item.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-foreground">{item.description}</p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-semibold">Location:</span> {item.location}
                    </p>
                    <p>
                      <span className="font-semibold">Date:</span> {item.date}
                    </p>
                    <p>
                      <span className="font-semibold">Posted by:</span> {item.postedBy}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={() => handleContactClick(item.id || "", item.title || "", item.postedBy || "")}>
                      Contact Finder
                    </Button>
                    {item.id && item.id.length > 10 && (
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteItem(item.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <ContactModal
        isOpen={contactModal.isOpen}
        onClose={() => setContactModal({ ...contactModal, isOpen: false })}
        itemId={contactModal.itemId}
        itemTitle={contactModal.itemTitle}
        finderName={contactModal.finderName}
      />
    </main>
  )
}
