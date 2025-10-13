'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
// import { cn } from '../(lib)/utils'
import { YearBlock } from '../(lib)/types'
import MusicPlayer from './MusicPlayer'

interface YearCardProps {
  year: YearBlock
  index: number
}

export default function YearCard({ year, index }: YearCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="w-full max-w-4xl mx-auto"
    >
      <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-white to-cream-50">
        <CardHeader className="text-center pb-6">
          <motion.h3 
            className="text-2xl md:text-3xl font-bold text-lavender-600 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {year.yearLabel}
          </motion.h3>
          <motion.p 
            className="text-base md:text-lg text-muted-foreground leading-7 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {year.summary}
          </motion.p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Music Player */}
          {year.song && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <MusicPlayer song={year.song} />
            </motion.div>
          )}

          {/* Favorites Chips */}
          {year.favorites && year.favorites.length > 0 && (
            <motion.div
              className="flex flex-wrap gap-2 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              {year.favorites.map((favorite, idx) => (
                <Badge 
                  key={idx}
                  variant="secondary"
                  className="px-3 py-1 bg-lavender-100 text-lavender-700 hover:bg-lavender-200 transition-colors"
                >
                  {favorite}
                </Badge>
              ))}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
