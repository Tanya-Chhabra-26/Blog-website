"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  href: string
  description?: string
}

interface SectionNavProps {
  title: string
  items: NavItem[]
  className?: string
}

export default function SectionNav({ title, items, className }: SectionNavProps) {
  const pathname = usePathname()

  return (
    <div className={cn("bg-background/95 backdrop-blur border rounded-lg p-4 mb-8", className)}>
      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">{title}</h3>
      <nav className="space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block p-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              <div className="font-medium">{item.label}</div>
              {item.description && <div className="text-xs opacity-80 mt-1">{item.description}</div>}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
