# 💕 Our Story — Interactive Timeline Website

A beautiful, scroll-based timeline website celebrating **3 years of love** between Falih and Samaira. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

![Our Story Preview](https://img.shields.io/badge/Status-Ready%20to%20Deploy-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-cyan)

## ✨ Features

- **🎨 Beautiful Design**: Soft pink/cream aesthetic with smooth animations
- **📱 Responsive**: Works perfectly on desktop, tablet, and mobile
- **🎭 Smooth Animations**: Framer Motion powered scroll-triggered animations
- **🎵 Music Integration**: Spotify embeds and HTML5 audio support
- **📸 Photo Gallery**: Polaroid-style photo cards with modal views
- **🎯 Interactive Navigation**: Sticky timeline navigation with smooth scrolling
- **🎊 Confetti Effects**: Celebration animations for special moments
- **♿ Accessible**: Full keyboard navigation and screen reader support
- **📊 Data-Driven**: Easy content management through timeline data

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd our-story
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
our-story/
├── app/
│   ├── (components)/          # React components
│   │   ├── Header.tsx         # Top navigation
│   │   ├── Footer.tsx         # Bottom section
│   │   ├── AnimatedHeart.tsx  # Floating heart particles
│   │   ├── Section.tsx        # Reusable section wrapper
│   │   ├── YearCard.tsx       # Year summary cards
│   │   ├── PhotoPolaroid.tsx  # Photo display component
│   │   ├── Milestone.tsx      # Milestone cards
│   │   ├── MusicPlayer.tsx    # Audio/Spotify player
│   │   ├── TimelineNav.tsx    # Sticky navigation
│   │   └── Confetti.tsx       # Celebration effects
│   ├── (lib)/                 # Utility functions
│   │   ├── utils.ts          # Helper functions
│   │   └── types.ts          # TypeScript types
│   ├── (data)/               # Content data
│   │   └── timeline.ts       # Main timeline data
│   ├── (assets)/             # Images and media
│   │   ├── *.svg            # Placeholder images
│   │   └── create-placeholders.js # Image generator
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/ui/            # shadcn/ui components
├── tailwind.config.ts       # Tailwind configuration
└── README.md               # This file
```

## 🖼️ Adding Your Photos

### Option 1: Replace Placeholder Images
1. **Navigate to the assets folder:**
   ```bash
   cd app/(assets)/
   ```

2. **Replace the SVG placeholders** with your actual photos:
   - `y1-first-meeting.jpg` - Your first meeting photo
   - `y1-early-days.jpg` - Early relationship photos
   - `y1-first-date.jpg` - First date memories
   - `y2-santa-house.jpg` - Santa's House photo
   - `y2-city-rooftop.jpg` - City rooftop moments
   - `y2-tropical-vacation.jpg` - Vacation photos
   - `y2-indoor-moment.jpg` - Intimate indoor moments
   - `y3-anniversary-celebration.jpg` - Anniversary celebrations
   - `y3-supporting-each-other.jpg` - Supporting each other

3. **Recommended image specs:**
   - **Size**: 400x500px (4:5 aspect ratio)
   - **Format**: JPG or PNG
   - **File size**: Under 500KB each
   - **Quality**: High resolution, well-lit

### Option 2: Use the Image Generator
1. **Open the placeholder generator:**
   ```bash
   open app/(assets)/placeholder-generator.html
   ```

2. **Generate placeholder images** and download them

3. **Replace with your actual photos** following the same naming convention

### Image Optimization Tips

**Compress your images:**
- [Squoosh.app](https://squoosh.app) - Google's free image compressor
- [TinyPNG](https://tinypng.com) - Online PNG/JPG compression
- [ImageOptim](https://imageoptim.com) - Mac app for batch optimization

**Batch resize:**
- **Preview (Mac)**: Tools → Adjust Size
- **GIMP**: Image → Scale Image
- **Online**: [ResizePixel](https://www.resizepixel.com)

## 🎵 Adding Music

### Spotify Integration
1. **Find your song on Spotify**
2. **Copy the track URL**
3. **Update the timeline data** in `app/(data)/timeline.ts`:
   ```typescript
   song: { 
     label: "Your Song Title - Artist", 
     spotifyUrl: "https://open.spotify.com/track/your-track-id" 
   }
   ```

### Local Audio Files
1. **Add MP3 files** to `app/(assets)/`
2. **Update the timeline data**:
   ```typescript
   song: { 
     label: "Your Song Title", 
     audioSrc: "/assets/your-song.mp3" 
   }
   ```

## 📝 Customizing Content

### Edit Timeline Data
All content is managed in `app/(data)/timeline.ts`:

```typescript
export const timeline: Timeline = {
  couple: {
    you: "Falih",
    partner: "Samaira", 
    startedOn: "2022-10-07",
    anniversary: "2025-10-07"
  },
  years: [
    // Your year data here
  ],
  finale: {
    message: "Your heartfelt message...",
    quote: "Optional quote",
    surpriseHref: "/surprise"
  }
}
```

### Update Favorites
Edit the favorites section in the same file:

```typescript
export const favorites = {
  foods: ["Asian Food 🍜", "Indian Food 🍛"],
  artists: ["Sabrina Carpenter 🎤"],
  places: ["Atlanta, GA 🏙️"],
  activities: ["Road Trips 🚗"],
  insideJokes: ["That one time we got lost 🗺️"]
}
```

## 🎨 Customizing Design

### Colors
Edit `tailwind.config.ts` to change the color palette:

```typescript
colors: {
  rose: {
    50: "#fff1f2",
    500: "#f43f5e",
    // ... other shades
  }
}
```

### Typography
Update font sizes in the same config file:

```typescript
fontSize: {
  "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
  "6xl": ["3.75rem", { lineHeight: "1" }],
}
```

### Animations
Modify animation settings in components or add new ones to `tailwind.config.ts`.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy automatically

3. **Custom domain (optional):**
   - Add your domain in Vercel dashboard
   - Update DNS settings

### Deploy to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`

### Deploy to Other Platforms

The project works on any platform that supports Next.js:
- **Railway**: Connect GitHub repo
- **Render**: Connect GitHub repo  
- **DigitalOcean App Platform**: Connect GitHub repo

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Adding New Sections

1. **Create a new section** in `app/page.tsx`:
   ```jsx
   <Section id="new-section" title="New Section">
     <YourContent />
   </Section>
   ```

2. **Add to navigation** in `TimelineNav.tsx`:
   ```typescript
   const sections = [
     // ... existing sections
     { id: 'new-section', label: 'New Section', emoji: '🎉' }
   ]
   ```

### Adding New Components

1. **Create component** in `app/(components)/`
2. **Export from component file**
3. **Import and use** in `page.tsx`

## 🎯 Features in Detail

### Smooth Scrolling
- Automatic smooth scrolling between sections
- Keyboard navigation with `[` and `]` keys
- Sticky navigation with active section highlighting

### Photo Gallery
- Polaroid-style photo cards with subtle rotations
- Click to enlarge in modal view
- Responsive grid layout
- Alt text and captions for accessibility

### Music Player
- Spotify embed integration
- HTML5 audio fallback for local files
- Play/pause controls with visual feedback

### Animations
- Framer Motion powered scroll-triggered animations
- Staggered animations for lists and grids
- Floating heart particles
- Confetti celebration effects
- Reduced motion support for accessibility

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🛠️ Troubleshooting

### Common Issues

**Images not loading:**
- Check file paths in `timeline.ts`
- Ensure images are in `app/(assets)/` folder
- Verify file extensions match

**Spotify embeds not working:**
- Check Spotify URL format
- Ensure track is publicly available
- Try refreshing the page

**Build errors:**
- Run `npm run lint` to check for errors
- Ensure all imports are correct
- Check TypeScript types

### Performance Optimization

**Image optimization:**
- Use WebP format when possible
- Compress images to under 500KB
- Use appropriate dimensions (400x500px)

**Bundle optimization:**
- Run `npm run build` to check bundle size
- Consider lazy loading for heavy components
- Use dynamic imports for large dependencies

## 📱 Mobile Optimization

The website is fully optimized for mobile devices:
- Touch-friendly navigation
- Responsive image galleries
- Optimized typography for small screens
- Fast loading on mobile networks

## 🔒 Privacy & Security

- No tracking or analytics by default
- All content is client-side rendered
- No personal data collection
- Secure by default with Next.js

## 🤝 Contributing

Want to add features or fix bugs?

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💝 Support

If you love this project:
- ⭐ Star the repository
- 🐛 Report bugs
- 💡 Suggest features
- 📤 Share with others

---

**Made with ❤️ for Falih & Samaira**

*Celebrating 3 years of love, laughter, and beautiful memories together.*
