"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogCard from "@/components/blog-card"
import BreadcrumbNav from "@/components/breadcrumb-nav"
import SectionNav from "@/components/section-nav"
import { MapPin, Calendar, Camera, Plane } from "lucide-react"
import Link from "next/link"
import { BlogStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/types"

export default function TravelPage() {
  const [travelPosts, setTravelPosts] = useState<BlogPost[]>([])
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTravelPosts = () => {
      const allPosts = BlogStorage.getAllPosts()
      const publishedTravelPosts = allPosts.filter((post) => post.isPublished && post.category === "travel")

      if (publishedTravelPosts.length > 0) {
        setFeaturedPost(publishedTravelPosts[0])
        setTravelPosts(publishedTravelPosts)
      }

      setLoading(false)
    }

    loadTravelPosts()
  }, [])

  const travelNavItems = [
    { label: "All Destinations", href: "/travel", description: "Browse all travel posts" },
    { label: "Europe", href: "/travel/europe", description: "European adventures" },
    { label: "Asia", href: "/travel/asia", description: "Asian destinations" },
    { label: "Adventure", href: "/travel/adventure", description: "Outdoor activities" },
    { label: "Travel Tips", href: "/travel/tips", description: "Planning guides" },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading travel content...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {featuredPost && (
          <section className="relative bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Plane className="h-8 w-8 text-blue-600" />
                  <Badge variant="secondary">Featured Destination</Badge>
                </div>
                <h1 className="text-5xl font-bold mb-6 text-balance">{featuredPost.title}</h1>
                <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-center gap-6 mb-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredPost.publishedAt.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>Travel Adventure</span>
                  </div>
                </div>
                <Link href={`/blog/${featuredPost.id}`}>
                  <Button size="lg" className="mr-4">
                    Read Travel Story
                  </Button>
                </Link>
                <Link href="/blog">
                  <Button variant="outline" size="lg">
                    View All Posts
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        )}

        <div className="container mx-auto px-4 py-8">
          <BreadcrumbNav />

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <SectionNav title="Travel Categories" items={travelNavItems} />
            </aside>

            <div className="flex-1">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Travel Adventures</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Join me on incredible journeys around the world. From hidden gems to iconic destinations, discover
                  places that will inspire your next adventure.
                </p>
              </div>

              {travelPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {travelPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg mb-4">No travel posts available yet.</p>
                  <Link href="/admin">
                    <Button>Create Your First Travel Post</Button>
                  </Link>
                </div>
              )}

              <div className="text-center">
                <div className="max-w-md mx-auto bg-card p-6 rounded-lg border">
                  <Camera className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Share Your Journey</h3>
                  <p className="text-muted-foreground mb-4">
                    Have a travel story to share? I'd love to feature your adventures on the blog.
                  </p>
                  <Link href="/admin">
                    <Button>Submit Your Story</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
