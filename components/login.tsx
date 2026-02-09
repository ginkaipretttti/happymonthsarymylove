'use client'

import React from "react"

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

export function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Fixed accounts
  const OWNER_EMAIL = 'owner@love.com'
  const OWNER_PASSWORD = 'owner123'
  const GIRLFRIEND_EMAIL = 'girlfriend@love.com'
  const GIRLFRIEND_PASSWORD = 'girlfriend123'

  const handleLogin = () => {
    setError('')

    if (!email || !password) {
      setError('Please enter email and password')
      return
    }

    if (email === OWNER_EMAIL && password === OWNER_PASSWORD) {
      login('owner')
    } else if (email === GIRLFRIEND_EMAIL && password === GIRLFRIEND_PASSWORD) {
      login('girlfriend')
    } else {
      setError('Invalid email or password')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="p-8">
          {/* Decorative header */}
          <div className="text-center mb-8">
            <h1 className="font-playfair text-4xl text-primary mb-2">
              Our Love Museum
            </h1>
            <p className="text-muted-foreground text-sm">
              Step inside our beautiful journey together
            </p>
          </div>

          {/* Login form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button
              onClick={handleLogin}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base font-medium"
            >
              Enter
            </Button>
          </div>


        </div>
      </Card>
    </div>
  )
}
