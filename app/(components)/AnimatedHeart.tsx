'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useEffect, useState } from 'react'

interface AnimatedHeartProps {
  className?: string
  size?: number
  delay?: number
  duration?: number
}

export default function AnimatedHeart({ 
  className = '', 
  size = 20, 
  delay = 0,
  duration = 3 
}: AnimatedHeartProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [delay])

  if (!isVisible) return null

  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 0.4, 0.2, 0.4, 0.2],
        scale: [0, 1, 1.1, 1, 1.1],
        y: [0, -10, -20, -10, 0]
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <Heart 
        size={size} 
        className="text-lavender-400 fill-lavender-400/20" 
      />
    </motion.div>
  )
}
