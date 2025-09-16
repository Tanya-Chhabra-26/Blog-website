"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, Clock } from "lucide-react"
import Link from "next/link"
import type { BlogPost } from "@/types"

interface BlogCardProps {
  post: BlogPost
  featured?: boolean
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const getCategoryGradient = (category: string) => {
    switch (category) {
      case "travel":
        return "bg-gradient-to-br from-blue-100 to-cyan-100"
      case "food":
        return "bg-gradient-to-br from-orange-100 to-red-100"
      case "wellness":
        return "bg-gradient-to-br from-green-100 to-emerald-100"
      default:
        return "bg-gradient-to-br from-purple-100 to-pink-100"
    }
  }

  return (
    <Link href={`/blog/${post.id}`}>
      <Card
        className={`group hover:shadow-lg transition-all duration-300 cursor-pointer ${featured ? "md:col-span-2" : ""}`}
      >
        <div
          className={`aspect-video ${post.imageUrl ? "" : getCategoryGradient(post.category)} rounded-t-lg ${featured ? "aspect-[2/1]" : ""} overflow-hidden`}
        >
          {post.imageUrl ? (
            <img
              src={post.imageUrl || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : null}
        </div>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="capitalize">
              {post.category}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
          <CardTitle className={`group-hover:text-primary transition-colors ${featured ? "text-xl" : ""}`}>
            {post.title}
          </CardTitle>
          <CardDescription className={featured ? "text-base" : ""}>{post.excerpt}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback>{post.author.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">{post.author}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <button className="hover:text-primary transition-colors" onClick={(e) => e.preventDefault()}>
                <Heart className="h-4 w-4" />
              </button>
              <button className="hover:text-primary transition-colors" onClick={(e) => e.preventDefault()}>
                <MessageCircle className="h-4 w-4" />
              </button>
              <button className="hover:text-primary transition-colors" onClick={(e) => e.preventDefault()}>
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
