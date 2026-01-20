# Griffiths & Felix Website

A modern, responsive website for Griffiths & Felix, a consulting and advisory firm based in Gaborone, Botswana.

## 🚀 Features

- **Modern Design**: Clean, professional UI with brand color (#92d050)
- **Fully Responsive**: Mobile-first design that works on all devices
- **5 Main Pages**:
  - Home: Hero section, stats, services preview, trust indicators
  - About Us: Company story, team members, values
  - Services: Detailed service offerings with expandable accordions
  - Market Insights: Blog-style insights with category filtering
  - Careers: Job listings with application forms
- **Animations**: Smooth animations using Framer Motion
- **SEO Optimized**: Meta tags and structured data
- **Accessible**: WCAG 2.1 AA compliant

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **React Helmet Async** for SEO
- **Lucide React** for icons

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Griffths
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build

To build for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/       # Reusable components
│   ├── Button.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── InsightCard.tsx
│   ├── Layout.tsx
│   ├── Navbar.tsx
│   ├── ServiceAccordion.tsx
│   ├── ServiceCard.tsx
│   └── TeamMember.tsx
├── pages/            # Page components
│   ├── About.tsx
│   ├── Careers.tsx
│   ├── Home.tsx
│   ├── Insights.tsx
│   └── Services.tsx
├── hooks/            # Custom React hooks
│   └── useScrollAnimation.ts
├── types/            # TypeScript type definitions
│   └── index.ts
├── utils/            # Utility functions
│   └── counter.ts
├── App.tsx           # Main app component with routing
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## 🎨 Brand Colors

- Primary: `#92d050` (brand)
- Dark: `#7ab83a` (brand-dark)
- Light: `#a8d870` (brand-light)

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
VITE_WEB3FORMS_ACCESS_KEY=your_key
```

## 🚀 Deployment

This project can be deployed to multiple platforms. See detailed guides in `.github/`:

### Quick Deploy Options

#### 1. Vercel (Recommended - Fastest)
- Already configured with `vercel.json`
- Push to GitHub → Auto-deploys
- [Deploy to Vercel](https://vercel.com)

#### 2. Render (Simple & Reliable)
- Free tier with generous limits
- See `.github/RENDER_DEPLOYMENT.md` for detailed guide
- [Deploy to Render](https://render.com)

#### 3. GitHub Pages (Free & Simple)
- Already configured with GitHub Actions
- See `.github/DEPLOYMENT.md` for setup
- Auto-deploys on push to `main`

#### 4. Other Platforms
- **Netlify**: Add `netlify.toml` configuration
- **AWS S3 + CloudFront**: Manual setup required
- **Any static hosting**: Build with `npm run build` and upload `dist/` folder

### Multi-Platform Deployment

You can deploy to multiple platforms simultaneously for redundancy. See `.github/DEPLOYMENT_COMPARISON.md` for a detailed comparison.

## 📄 License

Copyright © 2024 Griffiths & Felix. All rights reserved.

## 👥 Team

- **Noble Katse** - Chief Consultant
- **Nonofo Godwin Kgaodi** - Senior Consultant: Project Management & Technology
- **Kesaobaka Itseng** - Team Leader: Research & Business Development
- **Obonye Rankaga** - Consultant: Research & Business Development
- **Kesego Shambi** - Consultant: Research & Business Development
- **Disang Thato Disang** - Consultant: Project Management & Technology

## 📞 Contact

- **Location**: Gaborone, Botswana
- **Email**: info@griffithsfelix.com
- **Network**: Botswana, Zambia, Kenya, Nigeria, UK, USA

---

**Changing the world, one day at a time** 🌍
