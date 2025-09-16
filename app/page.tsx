"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogCard from "@/components/blog-card"
import { Calendar, Clock, Heart, MapPin, Utensils, Sparkles } from "lucide-react"
import Link from "next/link"
import { BlogStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/types"

export default function HomePage() {
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null)
  const [latestPosts, setLatestPosts] = useState<BlogPost[]>([])
  const [travelPosts, setTravelPosts] = useState<BlogPost[]>([])
  const [foodPosts, setFoodPosts] = useState<BlogPost[]>([])
  const [wellnessPosts, setWellnessPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPosts = () => {
      const allPosts = BlogStorage.getAllPosts()
      const publishedPosts = allPosts.filter((post) => post.isPublished)

      // Set featured post (most recent)
      if (publishedPosts.length > 0) {
        setFeaturedPost(publishedPosts[0])
        setLatestPosts(publishedPosts.slice(1, 7)) // Next 6 posts
      }

      setTravelPosts(publishedPosts.filter((post) => post.category === "travel").slice(0, 3))
      setFoodPosts(publishedPosts.filter((post) => post.category === "food").slice(0, 3))
      setWellnessPosts(publishedPosts.filter((post) => post.category === "wellness").slice(0, 3))

      setLoading(false)
    }

    loadPosts()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading content...</p>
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
        {/* Featured Post Section */}
        {featuredPost && (
          <section className="relative bg-gradient-to-br from-primary/5 to-secondary/5 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge className="mb-4" variant="secondary">
                  Featured Post
                </Badge>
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
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime} min read</span>
                  </div>
                </div>
                <Link href={`/blog/${featuredPost.id}`}>
                  <Button size="lg" className="mr-4">
                    Read Full Story
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  <Heart className="h-4 w-4 mr-2" />
                  Save for Later
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Latest Stories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold">Latest Stories</h2>
              <Link href="/blog">
                <Button variant="outline">View All Posts</Button>
              </Link>
            </div>

            {latestPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg mb-4">No blog posts available yet.</p>
                <Link href="/admin">
                  <Button>Create Your First Post</Button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {travelPosts.length > 0 && (
          <section className="py-16 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                  <MapPin className="h-8 w-8 text-blue-600" />
                  <h2 className="text-3xl font-bold">Travel Adventures</h2>
                </div>
                <Link href="/travel">
                  <Button variant="outline">Explore More</Button>
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {travelPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>
        )}

        {foodPosts.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                  <Utensils className="h-8 w-8 text-orange-600" />
                  <h2 className="text-3xl font-bold">Food & Recipes</h2>
                </div>
                <Link href="/food">
                  <Button variant="outline">See All Recipes</Button>
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {foodPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>
        )}

        {wellnessPosts.length > 0 && (
          <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-8 w-8 text-green-600" />
                  <h2 className="text-3xl font-bold">Wellness & Mindfulness</h2>
                </div>
                <Link href="/wellness">
                  <Button variant="outline">Discover More</Button>
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {wellnessPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter Section */}
        <section className="bg-card py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Inspired</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get weekly stories about travel, food, wellness, and lifestyle delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-input rounded-md bg-background"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
