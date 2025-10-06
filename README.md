# Creativity Inc - Voice Coaching Website (Next.js)

A modern, professional voice coaching website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- ✨ Modern, responsive design with gradient accents
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Built with Next.js 15 App Router for optimal performance
- 🎨 Styled with Tailwind CSS
- 💪 TypeScript for type safety
- 🔍 SEO optimized with metadata
- 🎯 Consistent navigation across all pages
- 🌐 Server-side rendering for fast page loads

## 📄 Pages

- **Home** (`/`) - Hero section, features, services preview, testimonials
- **About** (`/about`) - Mission, values, team members
- **Services** (`/services`) - Detailed service offerings with pricing
- **Programs** (`/programs`) - Training programs with comparison table
- **Contact** (`/contact`) - Contact form and information

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Linting:** ESLint
- **Package Manager:** npm

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
creativity-nextjs/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── programs/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
└── README.md
```

## 🎨 Customization

### Colors

Edit Tailwind colors in [tailwind.config.ts](tailwind.config.ts) or use the default color scheme:
- Primary: Indigo (indigo-600)
- Secondary: Purple (purple-600)
- Accent: Amber (amber-500)

### Content

Simply edit the page files in the `app/` directory to update content.

### Components

Reusable components are in the `components/` directory. The Navbar and Footer are shared across all pages via the root layout.

## 🚢 Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm run build
vercel deploy
```

### Other Platforms

Build the production version:

```bash
npm run build
npm start
```

Can be deployed to:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Any platform supporting Next.js

## 📝 Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Development Features

- **Fast Refresh** - Instant feedback on code changes
- **Turbopack** - Ultra-fast bundler for development
- **TypeScript** - Type checking and IntelliSense
- **ESLint** - Code quality and consistency

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Performance

- Server-side rendering for fast initial loads
- Optimized images and assets
- Code splitting for efficient loading
- Tailwind CSS for minimal CSS bundle size

## 📧 Contact

For questions or support, contact info@creativityinc.com

## 📄 License

This project is created for Creativity Inc.

---

Built with ❤️ using Next.js and Tailwind CSS
