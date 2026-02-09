'use client'

import React, { createContext, useContext, useState } from 'react'

interface AppContextType {
  valentineResponse: 'yes' | 'no' | null
  setValentineResponse: (response: 'yes' | 'no') => void
  girlfriendMessage: string
  setGirlfriendsMessage: (message: string) => void
  hasSubmittedMessage: boolean
  setHasSubmittedMessage: (submitted: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [valentineResponse, setValentineResponse] = useState<
    'yes' | 'no' | null
  >(null)
  const [girlfriendMessage, setGirlfriendsMessage] = useState('')
  const [hasSubmittedMessage, setHasSubmittedMessage] = useState(false)

  return (
    <AppContext.Provider
      value={{
        valentineResponse,
        setValentineResponse,
        girlfriendMessage,
        setGirlfriendsMessage,
        hasSubmittedMessage,
        setHasSubmittedMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
