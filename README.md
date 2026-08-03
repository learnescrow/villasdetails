# Truus Website Clone

A pixel-perfect, highly responsive, interactive clone of [truus.co](https://truus.co/) built with Next.js 14 App Router, Tailwind CSS, Framer Motion, and custom interactive SVG animations.

---

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI & Styling**: React 18, Tailwind CSS, Vanilla CSS animations
- **Animation Library**: Framer Motion
- **Interactivity**: Canvas Confetti, HTML5 Audio, Web APIs

---

## ✨ Features & Components

### 1. Navigation Header ([`Navbar.jsx`](components/Navbar.jsx))
- Adaptive theme switcher (`light` and `dark` detection based on active section).
- Interactive mobile hamburger drawer menu with staggered entrance animations.

### 2. Hero Section ([`WeMakeAdvertising.jsx`](components/WeMakeAdvertising.jsx))
- Animated headlines ("we make advertising for the new mainstream").
- Floating interactive video cards with custom video modal player & hover state hints.

### 3. Infinite Marquee ([`Marquee.jsx`](components/Marquee.jsx))
- Continuous horizontal ticker featuring brand slogans, emojis, and vector badges.

### 4. Agency Built for the Future ([`AnAgencyBuiltForTheFuture.jsx`](components/AnAgencyBuiltForTheFuture.jsx))
- Scroll-driven SVG path drawing animations.
- Overlapping card composition with responsive mobile scaling, floating pill tags, green hands-love sticker badge, and title underline SVG.

### 5. Super In De Markt ([`SuperInDeMarkt.jsx`](components/SuperInDeMarkt.jsx))
- Interactive trophy section with confetti celebration upon click.
- Fullscreen video modal player with sound toggle controls.

### 6. Young Future-Proof Team ([`WeAreAYoungFutureProofTeam.jsx`](components/WeAreAYoungFutureProofTeam.jsx))
- Interactive grid of team member cards.
- Modal popups with detailed team member bios & social links.

### 7. Capability Cards ([`CallUsIfYouNeed.jsx`](components/CallUsIfYouNeed.jsx))
- Desktop horizontal spread card deck.
- **Medium (`md`) Screen**: 2x2 grid layout + 1 centered card at the bottom.
- **Mobile (`< 640px`)**: Stacking card deck on scroll.

### 8. Client Marquee ([`ProudToHaveWorkedWith.jsx`](components/ProudToHaveWorkedWith.jsx))
- **Desktop (`>= 1024px`)**: Dual vertical infinite marquee columns (moving Up and Down).
- **Mobile & Medium (`< 1024px`)**: Dual horizontal infinite marquee rows (moving Right-to-Left and Left-to-Right).

### 9. Interactive Footer ([`Footer.jsx`](components/Footer.jsx))
- Giant handwritten "truus" SVG logo path animation.
- Interactive floating sticker badges (*BAM*, *Smiley*, *Hands Love*, *Camera*, *Pink 100*, *Dark Red Heart*).
- 2-column grid layout on `md` screen, 3-column layout on `lg` desktop.

### 10. Custom Cursor ([`CustomCursor.jsx`](components/CustomCursor.jsx))
- Magnet cursor follower with click states, hover scaling, and context hints.

### 11. Custom 404 Page ([`not-found.jsx`](app/not-found.jsx))
- Brand-matching 404 page with floating animated stickers, giant 404 typography, and navigation CTA buttons.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18.x or later
- npm / yarn / pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Indhumathi2312/Truss-Clone.git
cd Truss-Clone
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build & Production

Build the production bundle:
```bash
npm run build
```

Start the production server:
```bash
npm run start
```