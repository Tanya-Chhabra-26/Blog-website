"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { BlogStorage } from "@/lib/blog-storage"
import type { BlogPost } from "@/types"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<BlogPost[]>([])
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    // Load recent posts when dialog opens
    if (open) {
      const allPosts = BlogStorage.getAllPosts()
      setRecentPosts(allPosts.slice(0, 5))
    }
  }, [open])

  useEffect(() => {
    if (query.trim()) {
      const searchResults = BlogStorage.searchPosts({ query })
      setResults(searchResults.slice(0, 8)) // Limit to 8 results
    } else {
      setResults([])
    }
  }, [query])

  const handleResultClick = () => {
    onOpenChange(false)
    setQuery("")
    setResults([])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Search Articles</DialogTitle>
          <DialogDescription>Find articles by title, content, or tags</DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
            autoFocus
          />
        </div>

        <ScrollArea className="max-h-96">
          {query.trim() ? (
            <div className="space-y-2">
              {results.length > 0 ? (
                <>
                  <p className="text-sm text-muted-foreground mb-3">
                    Found {results.length} result{results.length !== 1 ? "s" : ""}
                  </p>
                  {results.map((post) => (
                    <Link key={post.id} href={`/blog/${post.id}`} onClick={handleResultClick}>
                      <div className="p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer group">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium group-hover:text-primary transition-colors truncate">
                              {post.title}
                            </h4>
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{post.excerpt}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline" className="text-xs capitalize">
                                {post.category}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{post.readTime} min</span>
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </>
              ) : (
                <div className="text-center py-8">
                  <Search className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No articles found for "{query}"</p>
                  <p className="text-sm text-muted-foreground">
                    Try different keywords or browse recent articles below
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground mb-3">Recent Articles</p>
              {recentPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`} onClick={handleResultClick}>
                  <div className="p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer group">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium group-hover:text-primary transition-colors truncate">
                          {post.title}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{post.excerpt}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs capitalize">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{post.publishedAt.toLocaleDateString()}</span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </ScrollArea>

        <div className="text-xs text-muted-foreground text-center pt-2 border-t">
          Press <kbd className="px-1 py-0.5 bg-muted rounded text-xs">Esc</kbd> to close
        </div>
      </DialogContent>
    </Dialog>
  )
}
