"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import BlogCard from "@/components/blog-card"
import BreadcrumbNav from "@/components/breadcrumb-nav"
import SectionNav from "@/components/section-nav"
import { Heart, Leaf, Sparkles, Clock } from "lucide-react"
import Link from "next/link"
import { BlogStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/types"

export default function WellnessPage() {
  const [wellnessPosts, setWellnessPosts] = useState<BlogPost[]>([])
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadWellnessPosts = () => {
      const allPosts = BlogStorage.getAllPosts()
      const publishedWellnessPosts = allPosts.filter((post) => post.isPublished && post.category === "wellness")

      if (publishedWellnessPosts.length > 0) {
        setFeaturedPost(publishedWellnessPosts[0])
        setWellnessPosts(publishedWellnessPosts)
      }

      setLoading(false)
    }

    loadWellnessPosts()
  }, [])

  const wellnessNavItems = [
    { label: "All Wellness", href: "/wellness", description: "Browse all wellness content" },
    { label: "Mindfulness", href: "/wellness/mindfulness", description: "Meditation & mental health" },
    { label: "Nutrition", href: "/wellness/nutrition", description: "Healthy eating guides" },
    { label: "Fitness", href: "/wellness/fitness", description: "Exercise & movement" },
    { label: "Self-Care", href: "/wellness/self-care", description: "Daily wellness practices" },
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading wellness content...</p>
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
          <section className="relative bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Sparkles className="h-8 w-8 text-green-600" />
                  <Badge variant="secondary">Featured Wellness</Badge>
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
                    <Heart className="h-4 w-4" />
                    <span>Wellness Guide</span>
                  </div>
                </div>
                <Link href={`/blog/${featuredPost.id}`}>
                  <Button size="lg" className="mr-4">
                    Read Wellness Guide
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
              <SectionNav title="Wellness Topics" items={wellnessNavItems} />
            </aside>

            <div className="flex-1">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Wellness & Self-Care</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Nurture your mind, body, and soul with practical wellness tips, self-care routines, and holistic
                  approaches to living your best life.
                </p>
              </div>

              {wellnessPosts.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {wellnessPosts.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg mb-4">No wellness posts available yet.</p>
                  <Link href="/admin">
                    <Button>Create Your First Wellness Post</Button>
                  </Link>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-lg border text-center">
                  <Heart className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Daily Wellness Tips</h3>
                  <p className="text-muted-foreground mb-4">
                    Subscribe to receive daily wellness tips and inspiration delivered to your inbox.
                  </p>
                  <Button variant="outline">Subscribe Now</Button>
                </div>

                <div className="bg-card p-6 rounded-lg border text-center">
                  <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Wellness Community</h3>
                  <p className="text-muted-foreground mb-4">
                    Join our community of wellness enthusiasts sharing their journey to better health.
                  </p>
                  <Link href="/admin">
                    <Button variant="outline">Share Your Story</Button>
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
