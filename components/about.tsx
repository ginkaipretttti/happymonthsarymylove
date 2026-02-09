'use client'

import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AboutProps {
  onBackToGallery: () => void
}

export function About({ onBackToGallery }: AboutProps) {
  const letterParagraphs = [
    "Hello mahal ko, happy happy monthsary to us. I just want to start by saying thank you for being part of my life. Thank you for loving me the way you do. I just want you to know that I love you so much, more than words can explain. You are my safe place, my comfort, and my peace. Ikaw yung tao na palagi kong hinahanap kahit pagod na pagod na ako.",
    "You mean a lot to me, mahal ko, sobra sobra. I am always thankful for everything you've done for me, big or small. Kahit simpleng bagay lang, sobrang laki na nun para sakin. The way you care, the way you listen, and the way you understand me kahit hindi ko na ma-explain sarili ko minsan.",
    "There are times when my mind is full of stress, overthinking, and problems. Mga araw na ang bigat ng dibdib ko at parang wala na akong gana sa lahat. Pero kahit ganun, you never left my side. You stayed with me even when I was not okay. You stayed even when I was silent, cold, or distant.",
    "I know there were days when I changed a lot. Days when I was not the person you fell in love with. Days when I ruined us because of my actions, my attitude, and my mistakes. I hurt you, and I admit that. Palagi akong nagsisisi sa mga bagay na nagawa ko sayo, mahal ko. Yung sakit na binigay ko sayo, dala-dala ko pa rin hanggang ngayon.",
    "But even after all that, you still waited for me. You didn't give up. You chose me again and again. You keep choosing me every day, kahit mahirap, kahit masakit. And that is something I will forever be thankful for. That kind of love is rare, and I will never take it for granted.",
    "Because of you, I learned what real love is. Love that stays, love that waits, and love that understands. That's why I promise you that I will always love you no matter what. Kahit anong mangyari, kahit anong pagsubok, ikaw at ikaw pa rin ang pipiliin ko.",
    "I promise that I am doing my best to make myself better. I am trying to fix my flaws, my mistakes, and my weaknesses. I assure you that I will change, not overnight, but little by little. I want to be someone you can be proud of. Someone who will protect your heart and make you feel loved every day.",
    "I also promise that the path we went through before, the painful situation that almost broke us, will not bring us back there again. Ayoko nang masaktan ka ulit. Ayoko nang umiyak ka dahil sakin. I want us to move forward, stronger, wiser, and more in love.",
    "Thank you, mahal ko, for your patience. Thank you for staying even when it was easier to leave. Thank you for understanding me when I didn't even understand myself. Thank you for believing in me when I was doubting myself.",
    "You are my blessing, my answered prayer, and my greatest gift. I will always be thankful for you. I will always appreciate you. And I will always love you with all my heart.",
    "Happy monthsary, mahal ko. I love you today, tomorrow, and always. 🤍"
  ]

  const letterContent = letterParagraphs.join('\n\n');

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Museum frame border */}
        <div className="border-8 border-amber-700 rounded-2xl p-12 bg-white shadow-2xl opacity-0 animate-fadeIn" style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}>
          {/* Header decorations */}
          <div className="flex justify-center gap-3 mb-8">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent to-primary"></div>
            <div className="text-2xl">✦</div>
            <div className="w-16 h-1 bg-gradient-to-l from-transparent to-primary"></div>
          </div>

          {/* Title */}
          <h1 className="font-playfair text-4xl text-primary text-center mb-2">
            A Letter For You
          </h1>
          <p className="text-center text-muted-foreground text-sm uppercase tracking-widest mb-8">
            Words from my heart
          </p>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8"></div>

          {/* Letter content */}
          <div className="bg-gradient-to-br from-white to-secondary/10 rounded-lg p-8 border-2 border-amber-100 mb-8">
            <div className="space-y-6 text-foreground leading-8 text-base font-lora">
              {letterParagraphs.map((paragraph, index) => (
                <p key={index} className="text-justify">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8"></div>

          {/* Footer decorations */}
          <div className="flex justify-center gap-3 mb-8">
            <Heart className="w-6 h-6 text-primary fill-primary animate-pulse" />
            <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
            <Heart className="w-6 h-6 text-primary fill-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>

          {/* Back button */}
          <div className="text-center">
            <Button
              onClick={onBackToGallery}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6 text-lg font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-110 transform transition-all duration-300"
            >
              ← Return to Our Gallery
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
