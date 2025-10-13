'use client'

import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
// import { cn } from '../(lib)/utils'

interface FooterProps {
  onReplay: () => void
}

export default function Footer({ onReplay }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    onReplay()
  }

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-purple-100 via-purple-50 to-lavender-100 py-12"
    >
      <div className="container mx-auto px-4 text-center">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-6 w-6 text-lavender-500 fill-lavender-500" />
            <span className="text-2xl font-bold text-foreground">
              Made with Love
            </span>
            <Heart className="h-6 w-6 text-lavender-500 fill-lavender-500" />
          </div>
          
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thank you for being part of our beautiful journey. Here&apos;s to many more years 
            of love, laughter, and adventures together.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={scrollToTop}
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <ArrowUp className="h-5 w-5 mr-2" />
              Replay Our Story
            </Button>
          </motion.div>
          
            <div className="pt-6 border-t border-lavender-200">
            <p className="text-sm text-muted-foreground">
              © 2025 Falih & Samaira
            </p>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  )
}
