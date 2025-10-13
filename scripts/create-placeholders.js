// Simple script to create placeholder images
// Run with: node create-placeholders.js

const fs = require('fs');
const path = require('path');

// Create simple SVG placeholders
const createPlaceholder = (filename, title) => {
  const svg = `
<svg width="400" height="500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#fecdd3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#fda4af;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="400" height="500" fill="url(#grad)"/>
  <text x="200" y="220" font-family="Arial, sans-serif" font-size="24" font-weight="bold" text-anchor="middle" fill="white">${title}</text>
  <text x="200" y="250" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.8)">Placeholder Image</text>
  <text x="200" y="270" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="rgba(255,255,255,0.6)">400 x 500px</text>
  <circle cx="200" cy="150" r="30" fill="none" stroke="white" stroke-width="3" opacity="0.5"/>
  <path d="M185 150 L195 160 L215 140" fill="none" stroke="white" stroke-width="3" opacity="0.5"/>
</svg>`;

  fs.writeFileSync(filename.replace('.jpg', '.svg'), svg);
  console.log(`Created ${filename.replace('.jpg', '.svg')}`);
};

// Create all placeholder images
const images = [
  ['y1-first-meeting.svg', 'First Meeting'],
  ['y1-early-days.svg', 'Early Days'],
  ['y1-first-date.svg', 'First Date'],
  ['y2-santa-house.svg', 'Santa House'],
  ['y2-city-rooftop.svg', 'City Rooftop'],
  ['y2-tropical-vacation.svg', 'Tropical Vacation'],
  ['y2-indoor-moment.svg', 'Indoor Moment'],
  ['y3-anniversary-celebration.svg', 'Anniversary'],
  ['y3-supporting-each-other.svg', 'Supporting Each Other']
];

images.forEach(([filename, title]) => {
  createPlaceholder(filename, title);
});

console.log('\n✅ All placeholder images created!');
console.log('\n📝 Next steps:');
console.log('1. Replace these SVG files with your actual photos');
console.log('2. Convert to JPG/PNG format for better performance');
console.log('3. Keep the same filenames (without .svg extension)');
console.log('4. Recommended size: 400x500px (4:5 aspect ratio)');
