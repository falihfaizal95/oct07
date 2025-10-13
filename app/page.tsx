'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Play, Shuffle, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'

// Components
import Header from './(components)/Header'
import Footer from './(components)/Footer'
import Section from './(components)/Section'
import YearCard from './(components)/YearCard'
import PhotoPolaroid from './(components)/PhotoPolaroid'
import Milestone from './(components)/Milestone'
import TimelineNav from './(components)/TimelineNav'
import Confetti from './(components)/Confetti'
import AnimatedHeart from './(components)/AnimatedHeart'

// Data
import { timeline, favorites } from './(data)/timeline'
import { scrollToSection } from './(lib)/utils'

export default function Home() {
  const [confettiTrigger, setConfettiTrigger] = useState(false)

  const handleShuffleMemory = () => {
    // Implementation for shuffle memory
    console.log('Shuffling memory...')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Our Story — Falih ♥ Samaira',
        text: 'Check out our beautiful love story timeline!',
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      // You could show a toast notification here
    }
  }

  const handleReplay = () => {
    setConfettiTrigger(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-purple-50 to-lavender-100">
      {/* Floating Hearts */}
      <AnimatedHeart className="top-20 left-10" delay={1} />
      <AnimatedHeart className="top-40 right-20" delay={2} size={16} />
      <AnimatedHeart className="top-60 left-1/4" delay={3} size={24} />
      <AnimatedHeart className="top-80 right-1/3" delay={4} size={18} />
      <AnimatedHeart className="top-96 left-2/3" delay={5} size={20} />
      <AnimatedHeart className="top-32 left-1/3" delay={1.5} size={22} />
      <AnimatedHeart className="top-72 right-1/4" delay={2.5} size={14} />
      <AnimatedHeart className="top-100 left-3/4" delay={3.5} size={19} />
      <AnimatedHeart className="top-50 right-2/5" delay={4.5} size={21} />
      <AnimatedHeart className="top-88 left-1/5" delay={5.5} size={17} />
      <AnimatedHeart className="top-120 left-1/2" delay={6} size={23} />
      <AnimatedHeart className="top-140 right-1/3" delay={6.5} size={15} />

      <Header onShuffleMemory={handleShuffleMemory} onShare={handleShare} />
      <TimelineNav />
      <Confetti trigger={confettiTrigger} onComplete={() => setConfettiTrigger(false)} />

      <main className="pt-20">
        {/* Hero Section */}
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
          {/* Background Collage */}
          <div className="absolute inset-0 opacity-30">
            <div className="grid grid-cols-3 grid-rows-3 h-full w-full">
              <div className="relative h-full w-full">
                <Image src="/assets/IMG_2181.jpg" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/IMG_0478_Original.JPG" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/IMG_0393.JPG" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/01JB5ZCCFJ5BKTHCJ2HWNESH6V-low-res-branded-.jpeg" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/lp_image.jpg" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/IMG_8017.jpg" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/y1-prom-night.jpg" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/y1-bus-selfie.jpg" alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="relative h-full w-full">
                <Image src="/assets/y1-couch-moment.JPG" alt="" fill className="object-cover" sizes="33vw" />
              </div>
            </div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
                className="flex items-center justify-center gap-3 mb-6"
              >
                <Heart className="h-12 w-12 text-lavender-500 fill-lavender-500" />
                <span className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                  3 Years of Sanafalu
                </span>
                <Heart className="h-12 w-12 text-lavender-500 fill-lavender-500" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
              >
                {timeline.couple.you} ♥ {timeline.couple.partner}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex items-center justify-center gap-4 text-lg text-muted-foreground"
              >
                <span>{new Date(timeline.couple.startedOn).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}</span>
                <ArrowDown className="h-4 w-4 rotate-90" />
                <span>{new Date(timeline.couple.anniversary).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Button
                  onClick={() => scrollToSection('year-1')}
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Start Our Story
                </Button>
                
                <Button
                  onClick={handleShuffleMemory}
                  variant="outline"
                  size="lg"
                  className="border-lavender-300 text-lavender-600 hover:bg-lavender-50"
                >
                  <Shuffle className="h-5 w-5 mr-2" />
                  Shuffle a Memory
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Year 1 Section */}
        <Section id="year-1" title="Year 1: Honeymoon Phase">
          <AnimatedHeart className="absolute top-10 left-5" delay={7} size={18} />
          <AnimatedHeart className="absolute top-20 right-10" delay={7.5} size={16} />
          <AnimatedHeart className="absolute top-40 left-1/4" delay={8} size={20} />
          <div className="space-y-12">
            <YearCard year={timeline.years[0]} index={0} />
            
            {timeline.years[0].photos && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {timeline.years[0].photos.map((photo, index) => (
                  <PhotoPolaroid key={index} photo={photo} index={index} />
                ))}
              </motion.div>
            )}

            {timeline.years[0].milestones && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {timeline.years[0].milestones.map((milestone, index) => (
                  <Milestone key={index} milestone={milestone} index={index} />
                ))}
              </motion.div>
            )}
          </div>
        </Section>

        {/* Year 2 Section */}
        <Section id="year-2" title="Year 2: Long Distance Relationship">
          <AnimatedHeart className="absolute top-10 right-5" delay={8.5} size={19} />
          <AnimatedHeart className="absolute top-30 left-10" delay={9} size={17} />
          <AnimatedHeart className="absolute top-50 right-1/4" delay={9.5} size={21} />
          <div className="space-y-12">
            <YearCard year={timeline.years[1]} index={1} />
            
            {timeline.years[1].photos && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {timeline.years[1].photos.map((photo, index) => (
                  <PhotoPolaroid key={index} photo={photo} index={index} />
                ))}
              </motion.div>
            )}

            {timeline.years[1].milestones && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {timeline.years[1].milestones.map((milestone, index) => (
                  <Milestone key={index} milestone={milestone} index={index} />
                ))}
              </motion.div>
            )}
          </div>
        </Section>

        {/* Year 3 Section */}
        <section id="year-3" className="py-16 px-4 relative">
          {/* Background Image */}
          <div className="absolute inset-0 opacity-20">
            <Image src="/assets/lp_image.jpg" alt="" fill className="object-cover" sizes="100vw" />
          </div>
          
          <div className="container mx-auto relative z-10">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
                Year 3: Decatur x Athens Babies
              </h2>
            </motion.div>
            
            <AnimatedHeart className="absolute top-10 left-5" delay={10} size={18} />
            <AnimatedHeart className="absolute top-25 right-10" delay={10.5} size={16} />
            <AnimatedHeart className="absolute top-45 left-1/3" delay={11} size={20} />
            <div className="space-y-12">
            <YearCard year={timeline.years[2]} index={2} />
            
            {timeline.years[2].photos && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {timeline.years[2].photos.map((photo, index) => (
                  <PhotoPolaroid key={index} photo={photo} index={index} />
                ))}
              </motion.div>
            )}

            {timeline.years[2].milestones && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {timeline.years[2].milestones.map((milestone, index) => (
                  <Milestone key={index} milestone={milestone} index={index} />
                ))}
              </motion.div>
            )}
          </div>
          </div>
        </section>

        {/* Favorites Section */}
        <Section id="favorites" title="Our Favorites" subtitle="">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">
                The Little Things That Make Us Smile
              </h2>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">🍜 Favorite Foods</h3>
                <div className="flex flex-wrap gap-2">
                  {favorites.foods.map((food, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="secondary" className="bg-lavender-100 text-lavender-700 text-base px-4 py-2 cursor-pointer">
                        {food}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">🎵 Favorite Artists</h3>
                <div className="flex flex-wrap gap-2">
                  {favorites.artists.map((artist, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-base px-4 py-2 cursor-pointer">
                        {artist}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">📍 Favorite Places</h3>
                <div className="flex flex-wrap gap-2">
                  {favorites.places.map((place, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="secondary" className="bg-green-100 text-green-700 text-base px-4 py-2 cursor-pointer">
                        {place}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">🎯 Favorite Activities</h3>
                <div className="flex flex-wrap gap-2">
                  {favorites.activities.map((activity, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-base px-4 py-2 cursor-pointer">
                        {activity}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 md:col-span-2 lg:col-span-2">
                <h3 className="text-xl font-semibold text-foreground">😄 Inside Jokes</h3>
                <div className="flex flex-wrap gap-2">
                  {favorites.insideJokes.map((joke, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 text-base px-4 py-2 cursor-pointer">
                        {joke}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* Finale Section */}
        <Section id="finale" title="To My Love">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-purple-100 via-purple-50 to-lavender-100 rounded-2xl p-8 md:p-12 shadow-lg"
            >
              <p className="text-lg md:text-xl leading-relaxed text-muted-foreground mb-6">
                {timeline.finale.message}
              </p>
              
              {timeline.finale.quote && (
                <blockquote className="text-xl md:text-2xl font-medium text-foreground italic border-l-4 border-lavender-400 pl-6">
                  &ldquo;{timeline.finale.quote}&rdquo;
                </blockquote>
              )}
            </motion.div>

            {timeline.finale.surpriseHref && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-lavender-300 text-lavender-600 hover:bg-lavender-50"
                >
                  <a href={timeline.finale.surpriseHref}>
                    Open a Surprise ✨
                  </a>
                </Button>
              </motion.div>
            )}
          </motion.div>
        </Section>
      </main>

      <Footer onReplay={handleReplay} />
    </div>
  )
}