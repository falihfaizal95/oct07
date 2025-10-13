'use client'

import { motion } from 'framer-motion'
import { Heart, Share2, Shuffle } from 'lucide-react'
import { Button } from '@/components/ui/button'
// import { cn } from '../(lib)/utils'
import { getRandomElement } from '../(lib)/utils'
import { timeline } from '../(data)/timeline'

interface HeaderProps {
  onShuffleMemory: () => void
  onShare: () => void
}

export default function Header({ onShuffleMemory, onShare }: HeaderProps) {
  const handleShuffleMemory = () => {
    // Get all milestones from all years
    const allMilestones = timeline.years.flatMap(year => year.milestones || [])
    const randomMilestone = getRandomElement(allMilestones)
    
    if (randomMilestone) {
      // You could show this in a modal or toast
      console.log('Random memory:', randomMilestone)
      onShuffleMemory()
    }
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-sm border-b border-white/20"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Heart className="h-6 w-6 text-lavender-500 fill-lavender-500" />
            <span className="text-xl font-bold text-foreground">
              Our Story
            </span>
          </motion.div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShuffleMemory}
              className="text-muted-foreground hover:text-foreground"
            >
              <Shuffle className="h-4 w-4 mr-2" />
              Shuffle Memory
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onShare}
              className="text-muted-foreground hover:text-foreground"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
