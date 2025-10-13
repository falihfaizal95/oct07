'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
// import { useInView } from 'react-intersection-observer'
import { cn } from '../(lib)/utils'

const sections = [
  { id: 'hero', label: 'Home', emoji: '🏠' },
  { id: 'year-1', label: 'Honeymoon', emoji: '💫' },
  { id: 'year-2', label: 'Long Distance', emoji: '🚀' },
  { id: 'year-3', label: 'Decatur x Athens', emoji: '🌱' },
  { id: 'favorites', label: 'Favorites', emoji: '💕' },
  { id: 'finale', label: 'Finale', emoji: '✨' }
]

export default function TimelineNav() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id)
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
    >
      <div className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg border border-white/20">
        <div className="space-y-2">
          {sections.map((section) => (
            <motion.button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={cn(
                "relative w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 group",
                activeSection === section.id
                  ? "bg-lavender-500 text-white shadow-lg"
                  : "bg-white/50 text-muted-foreground hover:bg-lavender-100 hover:text-lavender-600"
              )}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-lg">{section.emoji}</span>
              
              {/* Tooltip */}
              <div className="absolute right-full mr-3 px-3 py-1 bg-foreground text-background text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                {section.label}
                <div className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-l-4 border-l-foreground border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
