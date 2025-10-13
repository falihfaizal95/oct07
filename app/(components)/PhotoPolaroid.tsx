'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Card } from '@/components/ui/card'
// import { cn } from '../(lib)/utils'
import { MemoryPhoto } from '../(lib)/types'
import Image from 'next/image'

interface PhotoPolaroidProps {
  photo: MemoryPhoto
  index: number
}

export default function PhotoPolaroid({ photo, index }: PhotoPolaroidProps) {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.2,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05, 
        rotate: index % 2 === 0 ? 2 : -2,
        transition: { duration: 0.2 }
      }}
      className="cursor-pointer"
    >
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Card className="overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 p-4">
            <div className="relative aspect-[4/5] w-full max-w-xs mx-auto">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            {photo.caption && (
              <div className="mt-4 text-center">
                <p className="text-sm text-muted-foreground font-medium">
                  {photo.caption}
                </p>
                {photo.date && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(photo.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                )}
                {photo.location && (
                  <p className="text-xs text-muted-foreground">
                    {photo.location}
                  </p>
                )}
              </div>
            )}
          </Card>
        </DialogTrigger>
        
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <div className="space-y-4">
            <div className="relative aspect-video w-full">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-contain rounded-lg"
                sizes="100vw"
              />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">{photo.alt}</h3>
              {photo.caption && (
                <p className="text-muted-foreground">{photo.caption}</p>
              )}
              <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                {photo.date && (
                  <span>
                    {new Date(photo.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                )}
                {photo.location && (
                  <span>{photo.location}</span>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
