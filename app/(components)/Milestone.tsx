'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
// import { cn } from '../(lib)/utils'
import { Milestone as MilestoneType } from '../(lib)/types'

interface MilestoneProps {
  milestone: MilestoneType
  index: number
}

export default function Milestone({ milestone, index }: MilestoneProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      <Card className="h-full bg-white/80 backdrop-blur-sm border-0 shadow-md hover:shadow-lg transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {milestone.emoji && (
              <motion.div
                className="text-3xl flex-shrink-0"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1 + 0.2,
                  type: "spring",
                  stiffness: 200
                }}
              >
                {milestone.emoji}
              </motion.div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {milestone.title}
                </h3>
                <span className="text-sm text-muted-foreground font-medium">
                  {new Date(milestone.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              
              {milestone.description && (
                <p className="text-muted-foreground leading-relaxed">
                  {milestone.description}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
