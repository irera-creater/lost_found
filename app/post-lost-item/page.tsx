"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Upload, X, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useItems } from "../providers"

export default function PostLostItemPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Other",
    location: "",
    dateLost: "",
    lastSeen: "",
    reward: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    image: null as File | null,
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [showContact, setShowContact] = useState(false)
  const [loading, setLoading] = useState(false)
  const [postedItem, setPostedItem] = useState<typeof formData | null>(null)
  const items = useItems()
  const [currentItemId, setCurrentItemId] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }))
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }))
    setImagePreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.description || !formData.location || !formData.dateLost) {
      alert("Please fill in all required fields")
      return
    }

    if (showContact && (!formData.contactName || !formData.contactEmail)) {
      alert("Please fill in your name and email")
      return
    }

    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      const itemId = Date.now().toString()
      setCurrentItemId(itemId)
      items.addLostItem({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        location: formData.location,
        date: formData.dateLost,
        dateLost: formData.dateLost,
        lastSeen: formData.lastSeen,
        reward: formData.reward,
        contactName: formData.contactName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        imagePreview: imagePreview,
      })
      setPostedItem(formData)
      setFormData({
        title: "",
        description: "",
        category: "Other",
        location: "",
        dateLost: "",
        lastSeen: "",
        reward: "",
        contactName: "",
        contactEmail: "",
        contactPhone: "",
        image: null,
      })
      setImagePreview(null)
      setShowContact(false)
    }, 1000)
  }

  const handleDeletePostedItem = () => {
    if (postedItem) {
      items.deleteLostItem(currentItemId)
      setPostedItem(null)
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
            <Link href="/items">
              <Button variant="outline">Browse Items</Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline">Login</Button>
            </Link>
          </div>
        </nav>
      </header>

     
      {postedItem && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Card className="border-blue-200 bg-blue-50 mb-12">
            <CardContent className="pt-6">
              <div className="text-center mb-6">
                <div className="mb-4 text-4xl">✓</div>
                <h2 className="text-2xl font-bold text-blue-900 mb-2">Lost Item Posted Successfully!</h2>
                <p className="text-blue-700">
                  Your lost item has been shared with the community. Good luck finding it!
                </p>
              </div>

              <div className="bg-white rounded-lg border border-blue-200 p-6">
                <h3 className="text-lg font-semibold mb-4">Posted Item Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {imagePreview && (
                    <div className="md:col-span-2">
                      <img
                        src={imagePreview || "/placeholder.svg"}
                        alt={postedItem.title}
                        className="w-full h-64 object-cover rounded-lg border border-border"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-muted-foreground">Title</p>
                    <p className="font-semibold text-lg">{postedItem.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>
                    <p className="font-semibold">{postedItem.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location Lost</p>
                    <p className="font-semibold">{postedItem.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date Lost</p>
                    <p className="font-semibold">{postedItem.dateLost}</p>
                  </div>
                  {postedItem.lastSeen && (
                    <div className="md:col-span-2">
                      <p className="text-sm text-muted-foreground">Last Seen</p>
                      <p className="font-semibold">{postedItem.lastSeen}</p>
                    </div>
                  )}
                  {postedItem.reward && (
                    <div>
                      <p className="text-sm text-muted-foreground">Reward</p>
                      <p className="font-semibold text-green-600">{postedItem.reward}</p>
                    </div>
                  )}
                  <div className="md:col-span-2">
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-semibold">{postedItem.description}</p>
                  </div>
                  {showContact && postedItem.contactName && (
                    <>
                      <div>
                        <p className="text-sm text-muted-foreground">Contact Name</p>
                        <p className="font-semibold">{postedItem.contactName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Contact Email</p>
                        <p className="font-semibold">{postedItem.contactEmail}</p>
                      </div>
                      {postedItem.contactPhone && (
                        <div>
                          <p className="text-sm text-muted-foreground">Contact Phone</p>
                          <p className="font-semibold">{postedItem.contactPhone}</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <Button onClick={() => setPostedItem(null)} className="flex-1">
                  Post Another Item
                </Button>
                <Link href={`/lost-items?category=${encodeURIComponent(postedItem.category)}`} className="flex-1">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    View in {postedItem.category} Category
                  </Button>
                </Link>
                <Link href="/lost-items" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    View All Items
                  </Button>
                </Link>
                <Button variant="destructive" onClick={handleDeletePostedItem} className="flex-1">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Post
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      
      {!postedItem && (
        <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>Post a Lost Item</CardTitle>
              <CardDescription>
                Report a lost item to help our community find it. Add as many details as possible to increase chances of
                recovery.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Item Title *</label>
                  <Input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Black Wallet with Red Stripe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option>Electronics</option>
                    <option>Wallet</option>
                    <option>Bag</option>
                    <option>Keys</option>
                    <option>Phone</option>
                    <option>Jewelry</option>
                    <option>Documents</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description *</label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the item in detail... Include colors, brand, distinctive marks, etc."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Location Lost *</label>
                  <Input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g., Central Park, New York"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Date Lost *</label>
                  <Input type="date" name="dateLost" value={formData.dateLost} onChange={handleChange} required />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Last Seen (Optional)</label>
                  <Input
                    type="text"
                    name="lastSeen"
                    value={formData.lastSeen}
                    onChange={handleChange}
                    placeholder="Where and when was it last seen?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Reward Amount (Optional)</label>
                  <Input
                    type="text"
                    name="reward"
                    value={formData.reward}
                    onChange={handleChange}
                    placeholder="e.g., $50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Item Photo (Optional)</label>
                  {imagePreview ? (
                    <div className="relative inline-block w-full">
                      <img
                        src={imagePreview || "/placeholder.svg"}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-md border border-border"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center w-full border-2 border-dashed border-border rounded-md p-6 cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                      <div className="text-center">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted-foreground mt-1">PNG, JPG, GIF up to 5MB</p>
                      </div>
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  )}
                </div>

                <div className="border-t border-border pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Checkbox
                      id="show-contact"
                      checked={showContact}
                      onCheckedChange={(checked) => setShowContact(checked as boolean)}
                    />
                    <Label htmlFor="show-contact" className="cursor-pointer">
                      I want to be contacted if someone finds my item
                    </Label>
                  </div>

                  {showContact && (
                    <div className="space-y-4 bg-muted/50 p-4 rounded-md">
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Name *</label>
                        <Input
                          type="text"
                          name="contactName"
                          value={formData.contactName}
                          onChange={handleChange}
                          placeholder="Full name"
                          required={showContact}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <Input
                          type="email"
                          name="contactEmail"
                          value={formData.contactEmail}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required={showContact}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Phone (Optional)</label>
                        <Input
                          type="tel"
                          name="contactPhone"
                          value={formData.contactPhone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? "Posting..." : "Post Lost Item"}
                  </Button>
                  <Link href="/items" className="flex-1">
                    <Button type="button" variant="outline" className="w-full bg-transparent">
                      Cancel
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </section>
      )}
    </main>
  )
}
