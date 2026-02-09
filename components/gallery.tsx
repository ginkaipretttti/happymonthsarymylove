'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import { ValentineQuestion } from './valentine-question'

interface PhotoFrame {
  id: number
  title: string
  message: string
  imageUrl: string
}

// CHANGE THESE IMAGE PATHS TO YOUR OWN IMAGES
// Replace the image URLs below with your own photos
// Place your images in /public/images/ folder
// Example: /images/photo1.jpg, /images/photo2.jpg, etc.
const PHOTO_FRAMES: PhotoFrame[] = [
  {
    id: 1,
    title: 'Our First Moment',
    message: 'The day everything changed',
    imageUrl: '/images/photo1.jpg',
  },
  {
    id: 2,
    title: 'Sweet Times Together',
    message: 'Every moment with you is precious',
    imageUrl: '/images/photo2.jpg',
  },
  {
    id: 3,
    title: 'Laughter and Love',
    message: 'Your smile brightens my world',
    imageUrl: '/images/photo3.jpeg',
  },
  {
    id: 4,
    title: 'Adventures Together',
    message: 'Building memories one moment at a time',
    imageUrl: '/images/photo4.jpg',
  },
  {
    id: 5,
    title: 'Forever With You',
    message: 'My heart belongs to you',
    imageUrl: '/images/photo5.jpg',
  },
]

// CHANGE THIS TO YOUR MUSIC FILE
// Place your audio file in /public/audio/ folder
// Example: /audio/love-song.mp3
const MUSIC_URL = '/audio/love-song.mp3'

export function Gallery() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showValentine, setShowValentine] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      const handleEnded = () => setIsPlaying(false)
      audio.addEventListener('ended', handleEnded)
      return () => audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  if (showValentine) {
    return <ValentineQuestion />
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      {/* Music player */}
      <div className="fixed top-24 right-4 z-40">
        <Button
          onClick={handlePlayPause}
          className="rounded-full w-14 h-14 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg flex items-center justify-center"
          title={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? (
            <div className="flex gap-1">
              <div className="w-1 h-4 bg-primary-foreground rounded-full animate-pulse"></div>
              <div className="w-1 h-6 bg-primary-foreground rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-1 h-4 bg-primary-foreground rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          ) : (
            <div className="w-4 h-4">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21"></polygon>
              </svg>
            </div>
          )}
        </Button>
        {/* Hidden audio element - UPDATE MUSIC_URL ABOVE */}
        <audio
          ref={audioRef}
          src={MUSIC_URL}
          crossOrigin="anonymous"
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Museum header with framing */}
        <div className="text-center mb-20 border-b-4 border-amber-700 pb-12">
          <div className="flex justify-center gap-3 mb-6">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-primary"></div>
            <div className="text-3xl">✦</div>
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
          <h1 className="font-playfair text-6xl text-primary mb-4">
            Our Love Museum
          </h1>
          <p className="text-muted-foreground text-lg italic mb-4">
            A curated collection of precious moments
          </p>
          <p className="text-foreground font-medium uppercase text-sm tracking-widest">
            that make my heart skip a beat
          </p>
        </div>

        {/* Photo frames grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {PHOTO_FRAMES.map((frame, index) => (
            <div
              key={frame.id}
              className="group opacity-0 animate-fadeIn"
              style={{
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'forwards',
              }}
            >
              {/* Museum frame outer border */}
              <div className="border-8 border-amber-700 p-4 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-amber-50">
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 border-4 border-amber-200">
                  {/* Frame top */}
                  <div className="relative">
                    {/* Photo with museum frame effect */}
                    <div className="border-4 border-amber-900/30 p-2 bg-gradient-to-br from-amber-50 to-white rounded-sm mb-6 overflow-hidden">
                      <img
                        src={frame.imageUrl || "/placeholder.svg"}
                        alt={frame.title}
                        className="aspect-square rounded-sm flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300 relative w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Heart decoration */}
                    <div className="absolute -top-6 -right-6 bg-primary rounded-full p-3 shadow-lg group-hover:scale-125 group-hover:animate-bounce transition-all duration-300 border-4 border-amber-100">
                      <Heart className="w-6 h-6 fill-primary text-primary-foreground" />
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="border-t-2 border-amber-200 pt-4">
                    <h3 className="font-playfair text-lg text-primary mb-2 group-hover:text-accent transition-colors">
                      {frame.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground transition-colors">
                      {frame.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery end section with museum closing */}
        <div className="text-center py-16 border-t-4 border-amber-700 pt-16">
          <div className="flex justify-center gap-3 mb-12">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-primary"></div>
            <div className="text-3xl">✦</div>
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-primary"></div>
          </div>

          <div className="mb-12 animate-fadeIn" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
            <div className="flex justify-center gap-3 mb-8">
              <Heart className="w-10 h-10 text-primary fill-primary animate-bounce" />
              <Heart className="w-12 h-12 text-primary fill-primary animate-bounce" style={{ animationDelay: '0.1s' }} />
              <Heart className="w-10 h-10 text-primary fill-primary animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
            <p className="text-muted-foreground mb-4 text-lg font-semibold">
              Thank you for these beautiful memories 💕
            </p>
            <p className="font-playfair text-4xl text-primary mb-3">
              You make every moment special
            </p>
            <p className="text-accent text-lg font-playfair">
              And this one is about to get even more magical... ✨
            </p>
          </div>

          <Button
            onClick={() => setShowValentine(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-14 py-7 text-lg font-bold rounded-full shadow-2xl hover:scale-110 transform transition-all duration-300 mb-12"
          >
            Continue to the Final Exhibit
          </Button>

          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        </div>
      </div>
    </div>
  )
}
