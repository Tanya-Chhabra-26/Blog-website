"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Search, Menu, Settings } from "lucide-react"
import Link from "next/link"
import SearchDialog from "./search-dialog"

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <>
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-primary">LifeStyle</h2>
              <span className="text-sm text-muted-foreground hidden sm:inline">Blog</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/travel" className="text-sm font-medium hover:text-primary transition-colors">
              Travel
            </Link>
            <Link href="/food" className="text-sm font-medium hover:text-primary transition-colors">
              Food
            </Link>
            <Link href="/wellness" className="text-sm font-medium hover:text-primary transition-colors">
              Wellness
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/admin" className="text-sm font-medium hover:text-primary transition-colors">
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="hidden sm:flex" onClick={() => setIsSearchOpen(true)}>
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              Subscribe
            </Button>
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <SearchDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}
