# DesiDupe - Landing Page

A modern, clean landing page for DesiDupe - an India-focused ChatGPT app that finds cheaper product alternatives across Indian e-commerce platforms.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Vercel-ready

## 📁 Project Structure

```
desidupe-website/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Home page
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Global styles
│   │   ├── privacy/
│   │   │   └── page.tsx      # Privacy Policy
│   │   └── terms/
│   │       └── page.tsx      # Terms of Service
│   └── components/
│       ├── Hero.tsx          # Hero section
│       ├── Features.tsx      # Features section
│       ├── HowItWorks.tsx    # How it works section
│       ├── Platforms.tsx     # Supported platforms
│       └── Footer.tsx        # Footer
├── public/
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🛠 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Design

- **Primary Color:** Saffron/Orange (#f97316) - Indian theme
- **Background:** White with subtle gradients
- **Typography:** System fonts for fast loading
- **Responsive:** Mobile-first design

## 📄 Pages

1. **Home (/)** - Main landing page with:
   - Hero section with CTA
   - Features section
   - How it works
   - Supported platforms
   - Footer

2. **Privacy Policy (/privacy)** - Privacy policy for ChatGPT app

3. **Terms of Service (/terms)** - Terms and conditions

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

Or use Vercel CLI:

```bash
npx vercel
```

### Custom Domain

Configure `desidupe.com` in Vercel dashboard after deployment.

## 📱 Supported Platforms

DesiDupe searches across:
- Flipkart
- Amazon India
- Meesho
- Myntra
- Ajio
- Tata CLiQ

## 📄 License

All rights reserved © DesiDupe
