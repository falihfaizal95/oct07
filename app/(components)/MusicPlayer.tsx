'use client'

import { motion } from 'framer-motion'
import { Play, Pause, Music } from 'lucide-react'
import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

interface Song {
  label: string
  spotifyUrl?: string
  audioSrc?: string
}

interface MusicPlayerProps {
  song: Song
}

export default function MusicPlayer({ song }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSpotifyEmbed, setIsSpotifyEmbed] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handlePlayPause = () => {
    if (song.spotifyUrl) {
      // For Spotify, we'll show an embed instead
      setIsSpotifyEmbed(true)
    } else if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  if (isSpotifyEmbed && song.spotifyUrl) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Music className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Now Playing</h3>
            </div>
            <p className="text-green-100 mb-4">{song.label}</p>
            <iframe
              src={song.spotifyUrl.replace('/track/', '/embed/track/')}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-lg"
            />
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={handlePlayPause}
              size="lg"
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5 ml-1" />
              )}
            </Button>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Music className="h-4 w-4" />
                <span className="text-sm font-bold">Song of the Year</span>
              </div>
              <p className="text-red-50 font-medium">{song.label}</p>
            </div>
          </div>
          
          {song.audioSrc && (
            <audio
              ref={audioRef}
              src={song.audioSrc}
              onEnded={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
