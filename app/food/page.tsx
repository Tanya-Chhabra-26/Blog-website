"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogCard from "@/components/blog-card"
import BreadcrumbNav from "@/components/breadcrumb-nav"
import SectionNav from "@/components/section-nav"
import { Clock, ChefHat, Utensils } from "lucide-react"
import Link from "next/link"
import { BlogStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/types"

export default function FoodPage() {
  const [foodPosts, setFoodPosts] = useState<BlogPost[]>([])
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFoodPosts = () => {
      const allPosts = BlogStorage.getAllPosts()
      const publishedFoodPosts = allPosts.filter((post) => post.isPublished && post.category === "food")

      if (publishedFoodPosts.length > 0) {
        setFeaturedPost(publishedFoodPosts[0])
        setFoodPosts(publishedFoodPosts)
      }

      setLoading(false)
    }

    loadFoodPosts()
  }, [])

  const foodNavItems = [
    { label: "All Recipes", href: "/food", description: "Browse all recipes" },
    { label: "Quick Meals", href: "/food/quick", description: "30 minutes or less" },
    { label: "Healthy", href: "/food/healthy", description: "Nutritious options" },
    { label: "Baking", href: "/food/baking", description: "Breads & desserts" },
    { label: "International", href: "/food/international", description: "World cuisines" },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading food content...</p>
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
          <section className="relative bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Utensils className="h-8 w-8 text-orange-600" />
                  <Badge variant="secondary">Featured Recipe</Badge>
                </div>
                <h1 className="text-5xl font-bold mb-6 text-balance">{featuredPost.title}</h1>
                <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-center gap-6 mb-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{featuredPost.readTime} min read</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChefHat className="h-4 w-4" />
                    <span>Recipe & Guide</span>
                  </div>
                </div>
                <Link href={`/blog/${featuredPost.id}`}>
                  <Button size="lg" className="mr-4">
                    Get Recipe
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
              <SectionNav title="Recipe Categories" items={foodNavItems} />
            </aside>

            <div className="flex-1">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Food & Recipes</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Discover delicious recipes, cooking tips, and culinary adventures from around the world. From quick
                  weeknight dinners to elaborate weekend projects.
                </p>
              </div>

              {foodPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {foodPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg mb-4">No food posts available yet.</p>
                  <Link href="/admin">
                    <Button>Create Your First Recipe</Button>
                  </Link>
                </div>
              )}

              <div className="text-center">
                <div className="max-w-md mx-auto bg-card p-6 rounded-lg border">
                  <ChefHat className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Recipe Requests</h3>
                  <p className="text-muted-foreground mb-4">
                    Have a recipe you'd like me to try? Send me your suggestions and I'll create a detailed guide.
                  </p>
                  <Link href="/admin">
                    <Button>Submit Recipe Idea</Button>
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
