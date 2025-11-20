# Adidas Emoji Guessing Game - Project Specification

## Project Overview
An interactive web app where users guess Adidas products based on emoji clues. Click to flip cards and reveal the answer!

## Game Products & Emoji Clues

### 1. Stan Smith
- **Emojis**: 🎾 👟
- **Product**: Stan Smith (Classic tennis shoe)

### 2. Superstar
- **Emojis**: ⭐ 🐚 👟
- **Product**: Superstar (Iconic shell-toe sneaker)

### 3. Ultraboost
- **Emojis**: 🚀 ☁️ 👟
- **Product**: Ultraboost (Premium running shoe)

### 4. Samba
- **Emojis**: ⚽ 🇧🇷 👟
- **Product**: Samba (Classic soccer-inspired shoe)

### 5. Predator
- **Emojis**: ⚽ 🦖 👟
- **Product**: Predator (Performance soccer cleat)

### 6. Gazelle
- **Emojis**: 🦌 🏃 👟
- **Product**: Gazelle (Retro suede sneaker)

### 7. NMD
- **Emojis**: 🏙️ 🚊 👟
- **Product**: NMD (Nomad - urban lifestyle shoe)

### 8. Tiro Training Pants
- **Emojis**: ⚽ 👖 3️⃣
- **Product**: Tiro (Iconic 3-stripe training pants)

### 9. Terrex
- **Emojis**: ⛰️ 🥾 🌲
- **Product**: Terrex (Outdoor/hiking footwear)

### 10. Adilette Slides
- **Emojis**: 🏖️ 🩴 😎
- **Product**: Adilette (Classic slides)

## Technical Requirements

### Features
- **Card Flip Animation**: 3D flip effect when clicking
- **Sequential Display**: Show one product at a time with navigation
- **Responsive Design**: Works on all screen sizes
- **Adidas Branding**: Use Adidas colors (black, white, and accent colors)

### Technology Stack
- **HTML5**: Structure
- **CSS3**: Styling and animations
- **Vanilla JavaScript**: Interactivity (no frameworks needed)

## UI/UX Design

### Layout
```
┌─────────────────────────────┐
│      ADIDAS EMOJI GAME      │
│   Guess the Product! 🎯     │
├─────────────────────────────┤
│                             │
│     ┌─────────────┐        │
│     │             │        │
│     │  🎾 👟     │        │  ← Card (click to flip)
│     │             │        │
│     └─────────────┘        │
│                             │
│    Product 1 of 10          │
│                             │
│    [← Prev]    [Next →]    │
└─────────────────────────────┘
```

### Color Scheme
- **Primary**: #000000 (Black)
- **Secondary**: #FFFFFF (White)
- **Accent**: #767676 (Adidas Gray)
- **Highlight**: #00A85D (Optional green accent)

### Card Design
- **Front**: Large emojis (4-6rem font size) on white background
- **Back**: Product name + small Adidas logo or stripes
- **Animation**: 3D flip on Y-axis (0.6s transition)

## File Structure
```
adidas-emoji-game/
│
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Game logic
└── README.md           # Documentation
```

## Core Functionality

### 1. Game State Management
```javascript
const products = [
  { emojis: "🎾 👟", name: "Stan Smith" },
  { emojis: "⭐ 🐚 👟", name: "Superstar" },
  // ... rest of products
];

let currentIndex = 0;
let isFlipped = false;
```

### 2. Card Flip Logic
- Click on card to flip
- Flip back when moving to next/previous card
- Smooth 3D transform animation

### 3. Navigation
- Previous/Next buttons
- Disable Previous on first card
- Disable Next on last card
- Show current position (e.g., "1 of 10")

### 4. Keyboard Support (Optional Enhancement)
- Arrow keys for navigation
- Spacebar to flip
- Better accessibility

## CSS Animation Example
```css
.card {
  transform-style: preserve-3d;
  transition: transform 0.6s;
}

.card.flipped {
  transform: rotateY(180deg);
}

.card-front, .card-back {
  backface-visibility: hidden;
}

.card-back {
  transform: rotateY(180deg);
}
```

## Deployment Options

### Option 1: GitHub Pages (Recommended)
1. Create GitHub repository
2. Push files
3. Enable GitHub Pages in Settings
4. Share the URL with your team

### Option 2: Netlify/Vercel
1. Drag and drop folder
2. Instant deployment
3. Get shareable URL

### Option 3: Local/Network Demo
1. Open `index.html` in browser
2. Use for presentation directly
3. Or run local server: `python -m http.server 8000`

## Enhancement Ideas

### For Future Iterations
- ⏱️ Timer mode (guess within time limit)
- 🏆 Score tracking
- 🎵 Sound effects on flip
- 📱 Better mobile gestures (swipe)
- 🌐 Multiple languages
- 🎨 Custom emoji sets for different product lines
- 💾 Save progress in localStorage

## Presentation Tips

1. **Start with a Hook**: "Who thinks they know Adidas products?"
2. **Interactive Demo**: Have team members guess before flipping
3. **Fun Facts**: Share interesting product history when revealing
4. **Competition Element**: See who can guess all 10 correctly

## Development Checklist

- [ ] Set up HTML structure with card container
- [ ] Create CSS for flip animation
- [ ] Implement JavaScript game logic
- [ ] Add all 10 products with emojis
- [ ] Style with Adidas brand colors
- [ ] Test on different browsers
- [ ] Add navigation buttons
- [ ] Make responsive for mobile
- [ ] Test card flip animation
- [ ] Deploy to hosting platform
- [ ] Share link with team

## Quick Start Command
Once you have the HTML file ready, simply open it in a browser or use:
```bash
# If you have Python installed
python -m http.server 8000
# Then open: http://localhost:8000
```

## Success Metrics
- ✅ All 10 products displayed correctly
- ✅ Smooth flip animation
- ✅ Easy navigation between products
- ✅ Works on presentation screen
- ✅ Team members engaged and having fun!

---

**Ready to build?** Use this spec with Claude Code to generate the HTML, CSS, and JS files. The game should be fun, interactive, and show off both Adidas knowledge and coding skills! 🎯👟
