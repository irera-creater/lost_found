import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
     
      <header className="border-b border-border">
        <nav className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">Lost & Found</div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </nav>
      </header>

     
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Help Others Find What They've Lost
          </h1>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with your community. Post found items, search for lost belongings, and help reunite people with
            their precious possessions.
          </p>
          <div className="mt-10 flex gap-4 justify-center flex-wrap">
            <Link href="/items">
              <Button size="lg">Browse Found Items</Button>
            </Link>
            <Link href="/lost-items">
              <Button size="lg">Search Lost Items</Button>
            </Link>
            <Link href="/post-item">
              <Button size="lg" variant="outline">
                Post Found Item
              </Button>
            </Link>
            <Link href="/post-lost-item">
              <Button size="lg" variant="outline">
                Report Lost Item
              </Button>
            </Link>
          </div>
        </div>
      </section>

    
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border border-border bg-background">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-semibold mb-2">Post Your Item</h3>
              <p className="text-muted-foreground">
                Easily post found items with photos and details to help locate their owners.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">Search & Find</h3>
              <p className="text-muted-foreground">Browse through posted items and search for your lost belongings.</p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2">Connect & Reunite</h3>
              <p className="text-muted-foreground">
                Message other users to arrange pickups and reunite items with owners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Help?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Join thousands of community members helping reunite lost items with their owners.
        </p>
        <Link href="/auth/signup">
          <Button size="lg">Get Started Now</Button>
        </Link>
      </section>
    </main>
  )
}
