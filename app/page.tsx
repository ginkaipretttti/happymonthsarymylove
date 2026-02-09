'use client'

import { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import { AppProvider } from '@/lib/app-context'
import { Login } from '@/components/login'
import { Gallery } from '@/components/gallery'
import { About } from '@/components/about'
import { Navigation } from '@/components/navigation'

function PageContent() {
  const { isAuthenticated } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [currentPage, setCurrentPage] = useState<'gallery' | 'about'>('gallery')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {currentPage === 'gallery' && <Gallery />}
        {currentPage === 'about' && (
          <About onBackToGallery={() => setCurrentPage('gallery')} />
        )}
      </main>
    </div>
  )
}

export default function Page() {
  return (
    <AuthProvider>
      <AppProvider>
        <PageContent />
      </AppProvider>
    </AuthProvider>
  )
}
