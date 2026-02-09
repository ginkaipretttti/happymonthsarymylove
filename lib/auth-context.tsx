'use client'

import React, { createContext, useContext, useState } from 'react'

type UserRole = 'owner' | 'girlfriend' | null

interface AuthContextType {
  role: UserRole
  login: (role: 'owner' | 'girlfriend') => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>(null)

  const login = (newRole: 'owner' | 'girlfriend') => {
    setRole(newRole)
    // Store in sessionStorage to persist during session
    typeof window !== 'undefined' &&
      window.sessionStorage?.setItem('userRole', newRole)
  }

  const logout = () => {
    setRole(null)
    typeof window !== 'undefined' && window.sessionStorage?.removeItem('userRole')
  }

  const isAuthenticated = role !== null

  return (
    <AuthContext.Provider value={{ role, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
