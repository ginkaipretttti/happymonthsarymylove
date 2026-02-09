'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'

interface NavigationProps {
  currentPage: 'gallery' | 'about'
  onPageChange: (page: 'gallery' | 'about') => void
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const { logout } = useAuth()

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="font-playfair text-2xl text-primary">Our Love Story</h1>

        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <button
              onClick={() => onPageChange('gallery')}
              className={`text-sm font-medium transition-colors pb-2 ${
                currentPage === 'gallery'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Gallery
            </button>
            <button
              onClick={() => onPageChange('about')}
              className={`text-sm font-medium transition-colors pb-2 ${
                currentPage === 'about'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              A Letter For You
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="text-muted-foreground hover:text-foreground bg-transparent"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}
