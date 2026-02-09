'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/lib/auth-context'
import { useApp } from '@/lib/app-context'
import { Heart } from 'lucide-react'

export function ValentineQuestion() {
  const { role } = useAuth()
  const { valentineResponse, setValentineResponse, girlfriendMessage, setGirlfriendsMessage, hasSubmittedMessage, setHasSubmittedMessage } = useApp()
  const [userMessage, setUserMessage] = useState(girlfriendMessage)
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const handleNoClick = () => {
    // Make NO button run away
    if (noButtonRef.current) {
      const randomX = Math.random() * 200 - 100
      const randomY = Math.random() * 200 - 100
      noButtonRef.current.style.transform = `translate(${randomX}px, ${randomY}px)`
    }
  }

  const handleYesClick = () => {
    setValentineResponse('yes')
  }

  const handleMessageSubmit = () => {
    if (userMessage.trim()) {
      setGirlfriendsMessage(userMessage)
      setHasSubmittedMessage(true)
    }
  }

  // Owner view - show submission
  if (role === 'owner') {
    return (
      <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-border text-center">
            <Heart className="w-16 h-16 text-primary mx-auto mb-6 animate-pulse" />
            <h1 className="font-playfair text-4xl text-primary mb-6">
              Her Response
            </h1>

            {hasSubmittedMessage ? (
              <>
                <div className="mb-8 p-6 bg-secondary/30 rounded-lg">
                  <p className="text-lg text-foreground font-medium italic">
                    "{girlfriendMessage}"
                  </p>
                </div>
                <p className="text-muted-foreground mb-4">
                  She said YES to being your Valentine!
                </p>
                {valentineResponse === 'yes' && (
                  <p className="text-primary font-playfair text-2xl">
                    Message submitted on her heart
                  </p>
                )}
              </>
            ) : (
              <div>
                {valentineResponse === 'yes' ? (
                  <p className="text-lg text-muted-foreground">
                    She said YES! Waiting for her message...
                  </p>
                ) : (
                  <p className="text-lg text-muted-foreground">
                    No response yet
                  </p>
                )}
              </div>
            )}

            <Button
              onClick={() => window.location.reload()}
              className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Back to Gallery
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Girlfriend view
  if (valentineResponse === 'yes' && !hasSubmittedMessage) {
    return (
      <div className="min-h-screen bg-background py-12 px-4 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-border">
            <div className="text-center mb-8">
              <Heart className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
              <h1 className="font-playfair text-4xl text-primary mb-2">
                You Said YES!
              </h1>
              <p className="text-muted-foreground">
                Our date is set. Be ready and wear your most breathtaking outfit, my love.
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg p-6 mb-6 border border-rose-200">
              <p className="text-sm text-muted-foreground mb-4">
                Now, tell me something sweet... What's in your heart?
              </p>
              <Input
                type="text"
                placeholder="Write a message for your love..."
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                className="w-full mb-4 bg-white border-rose-200"
              />
              <Button
                onClick={handleMessageSubmit}
                disabled={!userMessage.trim()}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Send Message
              </Button>
            </div>

            {hasSubmittedMessage && (
              <div className="text-center p-6 bg-secondary/30 rounded-lg">
                <p className="text-primary font-playfair text-xl mb-2">
                  Your message has been sent
                </p>
                <p className="text-muted-foreground text-sm">
                  I'll treasure these words forever
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Initial Valentine question
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background py-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        {/* Museum frame border */}
        <div className="border-8 border-amber-700 rounded-3xl p-12 bg-white shadow-2xl">
          {/* Decorative elements - museum style */}
          <div className="flex justify-between items-start mb-8">
            <div className="text-3xl">✦</div>
            <div className="flex justify-center gap-4">
              <Heart className="w-8 h-8 text-primary fill-primary animate-bounce" style={{ animationDelay: '0s' }} />
              <Heart className="w-10 h-10 text-primary fill-primary animate-bounce" style={{ animationDelay: '0.1s' }} />
              <Heart className="w-8 h-8 text-primary fill-primary animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
            <div className="text-3xl">✦</div>
          </div>

          {/* Divider line */}
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8"></div>

          <h1 className="font-playfair text-6xl text-primary mb-2 animate-pulse text-center">
            Will You Be My Valentine?
          </h1>
          <p className="text-center text-muted-foreground text-sm uppercase tracking-widest mb-12">
            Museum Exhibition of Love
          </p>

          {/* Decorative line */}
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-12"></div>

          <p className="text-xl text-center text-foreground mb-4 font-semibold">
            Let's make this moment magical
          </p>
          <p className="text-lg text-center text-primary mb-12 font-playfair italic">
            Forever and ever... 💫
          </p>

          {/* Button container - equal alignment */}
          <div className="flex items-center justify-center gap-8 mb-12">
            <Button
              onClick={handleYesClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-16 py-8 text-2xl font-bold rounded-full shadow-2xl transition-all duration-200 hover:scale-110 transform"
            >
              YES
            </Button>

            <Button
              ref={noButtonRef}
              onClick={handleNoClick}
              className="px-16 py-8 text-2xl font-bold rounded-full transition-all duration-300 bg-white text-primary border-4 border-primary hover:bg-secondary relative"
            >
              NO
            </Button>
          </div>

          {/* Decorative elements */}
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8"></div>

          <p className="text-sm text-center text-muted-foreground">
            I'm waiting for your answer, my love 💕
          </p>

          {/* Museum footer */}
          <div className="flex justify-between items-end mt-8 text-xs text-muted-foreground">
            <span>✦</span>
            <span className="uppercase tracking-widest">A Moment to Treasure</span>
            <span>✦</span>
          </div>
        </div>
      </div>
    </div>
  )
}
