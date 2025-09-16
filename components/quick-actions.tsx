"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Search, BarChart3, Settings } from "lucide-react"
import Link from "next/link"

export default function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Quick Actions
        </CardTitle>
        <CardDescription>Manage your blog efficiently</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Link href="/admin" className="block">
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <Plus className="h-4 w-4" />
            Create New Post
          </Button>
        </Link>
        <Link href="/search" className="block">
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <Search className="h-4 w-4" />
            Search Articles
          </Button>
        </Link>
        <Link href="/admin" className="block">
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <BarChart3 className="h-4 w-4" />
            View Analytics
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
