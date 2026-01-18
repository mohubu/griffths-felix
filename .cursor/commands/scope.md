# Cursor AI Implementation Guide
## Griffiths & Felix Consulting Website

This guide will help you build the entire website efficiently using Cursor AI's coding assistant features.

---

## Prerequisites Setup

### 1. Install Required Tools
```bash
# Install Node.js (v18 or higher)
# Download from nodejs.org

# Install Cursor
# Download from cursor.sh
```

### 2. Create Project Folder
```bash
mkdir griffiths-felix-website
cd griffiths-felix-website
```

---

## Phase 1: Project Initialization (Day 1)

### Step 1: Initialize Vite + React Project

**Cursor Prompt:**
```
Create a new Vite React project with the following:
- TypeScript support
- React Router DOM for navigation
- Tailwind CSS configured
- Folder structure: src/components, src/pages, src/hooks, src/utils, src/styles
- Primary brand color #92d050 configured in Tailwind
- Install framer-motion for animations
```

**Expected Cursor Actions:**
- Run `npm create vite@latest . -- --template react-ts`
- Install dependencies
- Configure Tailwind
- Create folder structure
- Update tailwind.config.js with custom color

### Step 2: Setup Project Structure

**Cursor Prompt:**
```
Create the following component files in src/components:
- Navbar.tsx (sticky navigation with mobile menu)
- Footer.tsx (company info, links, contact)
- Hero.tsx (landing section with stats)
- ServiceCard.tsx (reusable service display card)
- TeamMember.tsx (team profile card)
- Button.tsx (primary and secondary variants)
- InsightCard.tsx (for market insights)

Use TypeScript interfaces for all props.
```

### Step 3: Configure Routing

**Cursor Prompt:**
```
Setup React Router in App.tsx with these 5 main routes:
- / (Home)
- /about (About Us)
- /services (Services)
- /insights (Market Insights)
- /careers (Careers)

Include a Layout component that wraps all pages with Navbar and Footer.
```

---

## Phase 2: HOME PAGE (Day 2)

### Step 4: Build Hero Section

**Cursor Prompt:**
```
Create a modern Hero section component for the HOME page with:
- Full viewport height
- Gradient background using #92d050
- Main headline: "Changing the world, one day at a time"
- Subheadline: "Consulting and advisory services for technology, media, and telecom"
- Two CTA buttons: "Our Services" (links to /services) and "Contact Us"
- Use framer-motion for entrance animations
- Fully responsive for mobile
```

### Step 5: Stats Section (Home)

**Cursor Prompt:**
```
Create an animated statistics section for HOME page showing:
- 70% youth workforce (modal age 27)
- 43% women representation
- 5+ years of experience
- 15+ short-term projects completed
- Use animated counters that trigger on scroll
- Grid layout: 4 columns on desktop, 2x2 on tablet, 1 column on mobile
- Use brand color #92d050 for accents
```

### Step 6: Services Preview Section (Home)

**Cursor Prompt:**
```
Create a Services preview section for HOME page with:
- Section title: "What We Do"
- Brief intro paragraph
- 4 service category cards (just titles and short descriptions):
  1. Research & Advisory in TMT Industry
  2. Market Research Services
  3. Project Management
  4. Specialised Statistical Services
- Each card has icon, title (2-3 words), one-sentence description
- "View All Services" button linking to /services
- Grid layout: 2x2 on desktop, 1 column on mobile
- Hover animations with subtle lift effect
- Use lucide-react for icons
```

### Step 7: Trust Indicators Section (Home)

**Cursor Prompt:**
```
Create a trust/credibility section for HOME page showing:
- PPADB recognized (Code 311 & 317)
- Prince2 methodology certified
- Network across 6 countries badge (Botswana, Zambia, Kenya, Nigeria, UK, USA)
- Modern card-based design with icons
- Horizontal layout on desktop, stacked on mobile
```

### Step 8: CTA Section (Home)

**Cursor Prompt:**
```
Create a call-to-action section at bottom of HOME page with:
- Background using brand color #92d050
- Headline: "Ready to change the world together?"
- Subtext: "Let's discuss your project"
- "Get in Touch" button
- "View Open Positions" secondary link to /careers
```

---

## Phase 3: ABOUT US PAGE (Day 3)

### Step 9: About Hero & Story

**Cursor Prompt:**
```
Create the ABOUT US page with these sections:

1. Page Hero:
   - Title: "About Griffiths & Felix"
   - Subtitle with founding info (March 2021, founded by Noble Katse)
   
2. Our Story Section:
   - Paragraph about Griffiths (Felix's dad) and Felix (Noble's dad)
   - Values: commitment, consistency, credibility
   - Principles: self-discipline and respect for people
   - Use elegant typography with brand color accents

3. Location & Network Section:
   - Map or graphic showing Gaborone, Botswana headquarters
   - Network visualization showing 6 countries
   - Intent to expand to South Africa mentioned
```

### Step 10: Team Section (About)

**Cursor Prompt:**
```
Create the Team section for ABOUT US page with:
- Section title: "Our Team"
- Introduction: "We pride ourselves in our strong work ethic, relevant work experience 
  and academic backgrounds which drive us to excel in our service delivery."
- Grid of team member cards (3 columns desktop, 1 mobile):

Team members:
1. Noble Katse - Chief Consultant
2. Nonofo Godwin Kgaodi - Senior Consultant: Project Management & Technology
3. Kesaobaka Itseng - Team Leader: Research & Business Development
4. Obonye Rankaga - Consultant: Research & Business Development
5. Kesego Shambi - Consultant: Research & Business Development
6. Disang Thato Disang - Consultant: Project Management & Technology

Each card:
- Gradient placeholder avatar (use initials)
- Name and title
- Hover effect to show contact/LinkedIn icon
- Click to expand bio in modal
```

### Step 11: Values & Culture (About)

**Cursor Prompt:**
```
Add a Values section to ABOUT US page:
- Three value cards:
  1. Commitment - "Our leadership leads by example"
  2. Consistency - "Excellence in every interaction"
  3. Credibility - "Built on trust and expertise"
- Each with icon and description
- Side-by-side layout on desktop
```

---

## Phase 4: SERVICES PAGE (Day 4-5)

### Step 12: Services Page Header

**Cursor Prompt:**
```
Create the SERVICES page with:

1. Page Hero:
   - Title: "Our Services"
   - Subtitle: "Comprehensive consulting solutions for technology, media, and telecom"
   - Brief description of expertise

2. Introduction paragraph:
   - "We are a firm of business strategists, market researchers, economists, 
     statisticians, communication/IT engineers and project managers."
```

### Step 13: TMT Research & Advisory Section

**Cursor Prompt:**
```
Create an expandable accordion section for "Research & Advisory in TMT Industry" 
on the SERVICES page with these 11 services:

1. Net Promoter Surveys (NPS)
   Description: "We use tried and tested tools to determine customer loyalty of 
   your customer base. The methodologies are applicable to B2B, B2C and B2G."

2. Design of Business Models and Operating Models
   Description: "We have adopted the use of business modelling canvas technique 
   to derive appropriate position of business at various levels. Our design 
   methodologies are anchored on community, shareholder and customer value 
   propositions of the business."

3. Strategy for Managing the Regulator
   Description: "Regulators primarily use the law to run the industry. We design 
   an all-encompassing strategy for compliance, lobbying, and influencing regulation."

4. Guidance and support in obtaining ICT licence
   Description: "We provide guidance on licence application procedure for Type 
   Approval, Radio Licences, NFP licence and SAP licences."

5. Regulatory compliance
   Description: "We design a multi-year regulatory compliance program that averts 
   contravention of license conditions."

6. Market insights/analysis and future trends
   Description: "We offer advice on areas to focus on based on Smart Botswana, 
   National Broadband Strategy, and other developmental plans."

7. Situation Analysis
   Description: "We use various tools to present situation analysis supported by 
   compelling market data from credible secondary sources."

8. ICT Needs Assessments and Needs Profiling
   Description: "We analyse community economies and provide detailed description 
   of communication needs (telecom, Internet, radio, TV, postal)."

9. Industry Regulation
   Description: "Advisory services on pricing regulation, licensing, numbering 
   management, spectrum management, and regulatory fees."

10. Network quality performance management
    Description: "Hybrid methodology combining service provider metrics with user 
    experience obtained through research."

Each item should:
- Have an icon on the left
- Expand/collapse smoothly with framer-motion
- Show chevron indicator
- Use brand color for active state
```

### Step 14: Market Research Services Section

**Cursor Prompt:**
```
Create an expandable accordion section for "Market Research Services" on the 
SERVICES page with these 8 services:

1. Facilitation of Focus Group Discussions
   Description: "Indispensable qualitative research solution. Our strength is in 
   designing end-to-end methodology: identifying problems, selecting participants, 
   facilitating discussions, and preparing reports."

2. Consumer Surveys and Consumer Satisfaction Surveys
   Description: "Purpose designed surveys to extract compelling data and determine 
   customer satisfaction as an indicator of how customers perceive your services."

3. Perception Surveys
   Description: "Understanding stakeholder perceptions to guide strategic decisions."

4. Benchmarking
   Description: "We identify operations or companies as benchmarks for industry 
   trends, averages, and best practices."

5. Product/Service Demand Surveys
   Description: "We provide insights on short term and long term demand, relying 
   on expert opinion for long-term forecasts."

6. Customer Profiling and Market Segmentation
   Description: "Thorough profiling to understand customer personas and design 
   compelling value propositions."

7. Analysis of Competition - Market Strength and Positioning
   Description: "We measure market share and advise on market strength against 
   major competitors in specified segments."

8. Policy Impact Analysis
   Description: "We use PIA to determine policy impact on business, community, 
   and environment before implementation."

Use same accordion styling as previous section.
```

### Step 15: Project Management Section

**Cursor Prompt:**
```
Create an accordion section for "Project Management" on SERVICES page:

1. Project Management and Monitoring of infrastructure rollout
   Description: "PPADB recognised in Project Management (Code 311). We are Prince2 
   methodology oriented and have put our skills to practice in over 15 short term 
   projects and numerous long term projects in 5 years."

Include badges/icons for:
- PPADB Code 311
- Prince2 Certified
```

### Step 16: Statistical Services Section

**Cursor Prompt:**
```
Create an accordion section for "Specialised Statistical Services" on SERVICES page:

1. Forecasting
   Description: "We combine scientific and expert judgement to create compelling 
   qualitative and quantitative market forecasts for planning and decision making."

2. Sampling for market surveys
   Description: "Statistical sampling designs representative of target population, 
   guided by survey objectives and constraints."

3. Queuing Systems for Banks, Shops, Post Office, Government Offices
   Description: "We design queueing models that provide optimal number of service 
   points to minimise queueing time throughout the month and day."

Use same accordion styling as previous sections.
```

### Step 17: Services Page CTA

**Cursor Prompt:**
```
Add a CTA section at bottom of SERVICES page:
- "Interested in our services?"
- "Let's discuss how we can help your organization"
- Contact button
- Background with brand color
```

---

## Phase 5: MARKET INSIGHTS PAGE (Day 6)

### Step 18: Insights Page Structure

**Cursor Prompt:**
```
Create the MARKET INSIGHTS page with:

1. Page Hero:
   - Title: "Market Insights & Events"
   - Subtitle: "Analysis and developments in technology, media, and telecom"

2. Featured Insight Section:
   - Large card for most recent/featured article
   - Image placeholder
   - Title, excerpt, date, category tag
   - "Read More" button

3. Insights Grid:
   - Card grid for other insights (3 columns desktop, 1 mobile)
   - Each card: image, title, excerpt, date, category
   - Hover effect with lift animation

4. Categories Filter:
   - Tabs or pills for: All, TMT Industry, Regulations, Market Trends, Events
   - Filters the insights displayed

5. Empty State:
   - Message: "No insights available at the moment. Check back soon!"
   - Display when no content from CMS
```

### Step 19: Insights CMS Integration

**Cursor Prompt:**
```
Setup Sanity CMS integration for Market Insights:

1. Install @sanity/client

2. Create TypeScript interface for Insight:
   - id: string
   - title: string
   - excerpt: string
   - content: string (rich text)
   - category: string
   - date: Date
   - image?: string
   - author?: string

3. Create fetchInsights() function with:
   - Error handling
   - Loading states
   - Sorting by date (newest first)

4. Implement infinite scroll or pagination (10 per page)

5. Individual insight view (modal or separate route /insights/:id)
```

---

## Phase 6: CAREERS PAGE (Day 7)

### Step 20: Careers Page Structure

**Cursor Prompt:**
```
Create the CAREERS page with:

1. Page Hero:
   - Title: "Join Our Team"
   - Subtitle: "Be part of a team that's changing the world"
   - Stats highlight: "70% youth, 43% women, modal age 27"

2. Why Join Us Section:
   - 3-4 cards highlighting:
     * Youth-focused culture
     * Values-driven (commitment, consistency, credibility)
     * Multi-country exposure (6 country network)
     * Growth opportunities
   - Use icons and brief descriptions

3. Open Positions Section:
   - Job listing cards from CMS
   - Each card shows:
     * Job title
     * Department/Category
     * Location (default: Gaborone, Botswana)
     * Posted date
     * "Apply Now" button
   - Filter by department

4. Empty State:
   - When no jobs available:
   - "No open positions at the moment"
   - "Submit your CV for future opportunities" with email/form
   - Subscribe to job alerts option
```

### Step 21: Job Details & Application

**Cursor Prompt:**
```
Create job detail view and application flow for CAREERS page:

1. Job Modal/Page includes:
   - Full job title
   - Department
   - Location
   - Description
   - Requirements (bullet list)
   - Responsibilities (bullet list)
   - How to apply
   - Deadline
   - "Apply" button

2. Application options:
   - Email link (opens email client)
   - OR embedded application form:
     * Name
     * Email
     * Phone
     * LinkedIn (optional)
     * Cover letter (textarea)
     * CV upload (file input)
     * Submit button

3. Success message after submission
```

### Step 22: Careers CMS Integration

**Cursor Prompt:**
```
Setup Sanity CMS integration for Careers:

1. Create TypeScript interface for JobPosting:
   - id: string
   - title: string
   - department: string
   - location: string
   - description: string
   - requirements: string[]
   - responsibilities: string[]
   - deadline: Date
   - postedDate: Date
   - isActive: boolean

2. Create fetchJobs() function:
   - Only fetch active jobs
   - Error handling
   - Loading states
   - Sort by posted date

3. Implement form submission:
   - Use Web3Forms or Formspree
   - Validate all fields
   - Show success/error messages
   - Clear form on success
```

---

## Phase 7: Shared Components & Navigation (Day 8)

### Step 23: Navigation Component

**Cursor Prompt:**
```
Create a comprehensive Navbar component with:

Navigation Items (Desktop):
- Logo (left) - links to /
- Home
- About Us
- Services
- Market Insights
- Careers
- Contact Us button (primary style, right side)

Mobile:
- Logo and hamburger menu
- Full-screen menu overlay when opened
- Smooth animations
- Close button

Features:
- Sticky on scroll
- Shadow appears on scroll
- Active page indicator (brand color underline)
- Smooth transitions
- Fully accessible (keyboard navigation)
```

### Step 24: Footer Component

**Cursor Prompt:**
```
Create a comprehensive Footer component with:

Layout (4 columns on desktop, stacked on mobile):

Column 1 - Company:
- Logo
- Tagline: "Changing the world, one day at a time"
- Location: Gaborone, Botswana
- Network mention (6 countries)

Column 2 - Quick Links:
- Home
- About Us
- Services
- Market Insights
- Careers

Column 3 - Services:
- TMT Research & Advisory
- Market Research
- Project Management
- Statistical Services

Column 4 - Connect:
- Email (placeholder)
- Phone (placeholder)
- LinkedIn
- Social media icons

Bottom Bar:
- Copyright © 2026 Griffiths & Felix
- "PPADB Recognised: Code 311, 317"
- Privacy Policy | Terms of Service

Use brand color for accents and hover states.
```

### Step 25: Contact Section/Modal

**Cursor Prompt:**
```
Create a Contact form component (can be modal or section) with:

Contact Information Display:
- Office location: Gaborone, Botswana
- Email placeholder
- Phone placeholder
- Business hours

Contact Form:
- Name (required)
- Email (required)
- Company (optional)
- Service of Interest (dropdown with all service categories)
- Message (required, textarea)
- Submit button with loading state

Form Features:
- Validation for all required fields
- Email format validation
- Success/error messages
- Use Web3Forms or Formspree for submission
- Clear form on successful submission

Styling:
- Use brand colors
- Fully responsive
- Accessible form labels
```

---

## Phase 8: CMS Setup (Day 9)

### Step 26: Sanity Studio Setup

**Cursor Prompt:**
```
Create Sanity CMS schema configuration:

1. Install Sanity CLI and create studio in /studio folder

2. Define schemas for:

JobPosting:
{
  name: 'jobPosting',
  title: 'Job Posting',
  type: 'document',
  fields: [
    title (string, required),
    department (string, required),
    location (string, default: 'Gaborone, Botswana'),
    description (text, required),
    requirements (array of strings),
    responsibilities (array of strings),
    deadline (datetime),
    postedDate (datetime, default: now),
    isActive (boolean, default: true)
  ]
}

MarketInsight:
{
  name: 'marketInsight',
  title: 'Market Insight',
  type: 'document',
  fields: [
    title (string, required),
    slug (slug, from title),
    excerpt (text, required, max 200 chars),
    content (block content, rich text),
    category (string, options: TMT Industry, Regulations, Market Trends, Events),
    coverImage (image),
    publishDate (datetime, default: now),
    author (string)
  ]
}

TeamMember (optional for future updates):
{
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    name (string, required),
    role (string, required),
    bio (text),
    photo (image),
    order (number, for sorting),
    linkedIn (url)
  ]
}

3. Configure CORS for your domain
4. Deploy Sanity Studio
```

### Step 27: Environment Variables Setup

**Cursor Prompt:**
```
Setup environment configuration:

1. Create .env file with:
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
VITE_WEB3FORMS_ACCESS_KEY=your_key

2. Create .env.example file (without actual values)

3. Add to .gitignore:
.env
.env.local

4. Create src/config/sanity.ts:
- Export Sanity client configuration
- Use environment variables

5. Update README.md with setup instructions
```

---

## Phase 9: Polish & Optimization (Day 10)

### Step 28: Animations & Micro-interactions

**Cursor Prompt:**
```
Add animations and interactions throughout the site:

1. Page transitions using framer-motion
2. Scroll-triggered fade-in for sections (use Intersection Observer)
3. Smooth scroll behavior for anchor links
4. Button hover states with scale/shadow effects
5. Card hover effects (lift + shadow)
6. Loading skeletons for CMS content
7. Parallax effect on hero sections (subtle)
8. Counter animations for stats

Ensure all animations respect prefers-reduced-motion.
```

### Step 29: Responsive Design Audit

**Cursor Prompt:**
```
Audit and fix responsive design for all pages:

Breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

Check each page:
- Home
- About Us
- Services
- Market Insights
- Careers

Fix:
- Text sizes (min 16px on mobile)
- Spacing and padding
- Button sizes (min 44x44px touch targets)
- Image scaling
- Navigation (hamburger on mobile)
- Form inputs (proper mobile keyboards)
- Grid layouts (proper stacking)
```

### Step 30: SEO & Meta Tags

**Cursor Prompt:**
```
Implement SEO optimizations:

1. Install react-helmet-async

2. Create SEO component with props for:
   - title
   - description
   - keywords
   - ogImage
   - url

3. Add to each page:

Home: "Griffiths & Felix | Consulting & Advisory Services | Botswana"
About: "About Us | Griffiths & Felix"
Services: "Our Services | Consulting in TMT, Research & Project Management"
Insights: "Market Insights & Events | Griffiths & Felix"
Careers: "Join Our Team | Careers at Griffiths & Felix"

4. Add Open Graph tags for social sharing
5. Add proper meta descriptions (150-160 chars)
6. Create sitemap.xml
7. Create robots.txt
8. Add favicon and apple-touch-icon
```

### Step 31: Performance Optimization

**Cursor Prompt:**
```
Optimize site performance:

1. Image optimization:
   - Use WebP format with fallback
   - Add loading="lazy" to images
   - Proper image sizes (srcset)

2. Code splitting:
   - Lazy load routes
   - Dynamic imports for heavy components

3. Bundle optimization:
   - Analyze bundle with vite-bundle-visualizer
   - Remove unused dependencies
   - Tree-shaking verification

4. Caching strategy:
   - Setup SWR or React Query for data fetching
   - Cache Sanity responses

5. Build for production:
   - Minify CSS and JS
   - Remove console.logs
   - Optimize fonts (preload)

Target: Lighthouse score > 90 for all metrics
```

---

## Phase 10: Deployment (Day 10)

### Step 32: Pre-deployment Checklist

**Cursor Prompt:**
```
Create pre-deployment checklist and verify:

Functionality:
- [ ] All 5 pages render correctly
- [ ] Navigation works (all links)
- [ ] Contact form submits successfully
- [ ] CMS content loads (with fallback for empty state)
- [ ] Job applications work
- [ ] Insights display correctly
- [ ] Mobile menu opens/closes

Performance:
- [ ] Images optimized
- [ ] Lazy loading works
- [ ] No console errors
- [ ] Fast page loads

SEO:
- [ ] Meta tags on all pages
- [ ] Sitemap generated
- [ ] Robots.txt configured
- [ ] Social sharing images

Accessibility:
- [ ] Keyboard navigation works
- [ ] Screen reader friendly
- [ ] Proper heading hierarchy
- [ ] Alt text on images
- [ ] Form labels

Browser Testing:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari
- [ ] Mobile Chrome
```

### Step 33: Deploy to Vercel

**Cursor Prompt:**
```
Setup Vercel deployment:

1. Create vercel.json:
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}

2. In package.json, ensure scripts:
{
  "build": "tsc && vite build",
  "preview": "vite preview"
}

3. Push to GitHub repository

4. Connect to Vercel:
   - Import GitHub repo
   - Add environment variables
   - Deploy

5. Setup custom domain (if available)

6. Configure:
   - Auto-deploy from main branch
   - Preview deployments for PRs
```

### Step 34: Post-Deployment

**Cursor Prompt:**
```
Post-deployment tasks:

1. Verify production site:
   - Test all pages
   - Check CMS connection
   - Submit test forms
   - Test on real mobile devices

2. Setup monitoring:
   - Vercel Analytics (free tier)
   - Error tracking (optional: Sentry)

3. Create documentation:
   - README.md with project overview
   - DEPLOYMENT.md with deployment instructions
   - CONTENT_MANAGEMENT.md for client

4. Backup:
   - Export Sanity dataset
   - Document all configurations

5. Handover:
   - Provide CMS login credentials
   - Schedule training session
   - Share documentation
```

---

## Advanced Cursor Tips & Tricks

### Using Cursor Composer (Cmd+I / Ctrl+I)

**For Multi-File Changes:**
```
"Update the navigation across Home, About, Services, Insights, and Careers pages 
to include a sticky scroll indicator. Update Navbar.tsx and add necessary CSS."
```

### Using Cursor Chat (Cmd+L / Ctrl+L)

**For Questions:**
```
"What's the best way to structure the Services page with 4 collapsible sections?"
"How should I handle image optimization for team member photos?"
"Show me how to implement scroll-to-section navigation"
```

### Using Cursor Edit (Cmd+K / Ctrl+K)

**For Quick Changes:**
- Select code block
- Press Cmd+K
- Type: "Make this mobile responsive" or "Add loading state"

### Cursor Codebase Context

**Create .cursorrules file:**
```
# Griffiths & Felix Project Context

## Brand
- Primary color: #92d050
- Company: Griffiths & Felix Consulting
- Location: Gaborone, Botswana

## Tech Stack
- React + TypeScript + Vite
- Tailwind CSS for styling
- Framer Motion for animations
- Sanity CMS for content
- React Router for navigation

## Pages Structure
1. Home - Hero, stats, services preview, CTA
2. About Us - Story, team, values
3. Services - 4 main service categories with details
4. Market Insights - Blog-style insights from CMS
5. Careers - Job listings from CMS with application

## Coding Standards
- Always use TypeScript with proper interfaces
- Use Tailwind CSS (no custom CSS unless necessary)
- Make all components responsive-first
- Include framer-motion animations
- Add loading states for async operations
- Follow accessibility best practices (WCAG 2.1 AA)
- Use semantic HTML
- Keep components small and reusable

## File Organization
- Pages in src/pages/
- Reusable components in src/components/
- Utilities in src/utils/
- Types in src/types/
- CMS config in src/config/

## Important Notes
- CMS content may be empty - always show appropriate empty states
- All forms need validation and error handling
- Brand color #92d050 should be used for CTAs and accents
- Target audience: business professionals and job seekers in Botswana
```

---

## Prompt Templates for Common Tasks

### Adding a New Component
```
Create a reusable [ComponentName] component in src/components/ that:
- Accepts these props: [list props with types]
- Uses Tailwind CSS with brand color #92d050
- Includes hover/active states
- Is fully responsive
- Has TypeScript interfaces
- Includes JSDoc comments for documentation
```

### Debugging Issues
```
I'm getting this error: [error message]
File: [filename]
The code is trying to: [describe intent]
Here's the relevant code: [paste code]

How can I fix this while maintaining [specific requirements]?
```

### Refactoring Code
```
Refactor [component/function] to:
- Improve performance
- Follow React best practices
- Better TypeScript types
- More maintainable code
Keep all existing functionality.
```

---

## Page-Specific Quick Reference

### Home Page Components
- Hero with CTA
- Animated stats (4 metrics)
- Services preview (4 cards)
- Trust indicators
- Bottom CTA

### About Us Page Components
- Story section
- Team grid (6 members)
- Values cards (3 values)

### Services Page Components
- 4 accordion sections:
  1. TMT Research (11 items)
  2. Market Research (8 items)
  3. Project Management (1 item)
  4. Statistical Services (3 items)

### Market Insights Page Components
- Featured insight card
- Insights grid
- Category filters
- Empty state

### Careers Page Components
- Why join us (4 cards)
- Job listings grid
- Job detail modal
- Application form
- Empty state

---

## Testing Checklist by Page

### Home Page
- [ ] Hero animations work
- [ ] Stats counter animates on scroll
- [ ] Service preview cards link correctly
- [ ] CTA buttons navigate properly

### About Us Page
- [ ] Team member cards display
- [ ] Modal opens for team bios
- [ ] Values section renders

### Services Page
- [ ] All 4 accordions expand/collapse
- [ ] Icons display correctly
- [ ] Mobile layout works
- [ ] Smooth animations

### Market Insights Page
- [ ] Insights load from CMS
- [ ] Filter by category works
- [ ] Empty state shows when no content
- [ ] Individual insight view opens

### Careers Page
- [ ] Jobs load from CMS
- [ ] Job details modal works
- [ ] Application form validates
- [ ] Form submission successful
- [ ] Empty state displays correctly

---

## Client Training Guide

### Content Management Responsibilities

**What Client Can Update via CMS:**
1. **Market Insights** - Add new articles, events, analysis
2. **Job Postings** - Add/remove positions, update descriptions
3. **Team Members** - Update bios, add new members (if enabled)

**What Requires Developer:**
- Services descriptions (hard-coded for stability)
- Company information (hard-coded)
- Design changes
- New page sections

### CMS Training Outline

**Cursor Prompt to Create Training Doc:**
```
Create a comprehensive CONTENT_MANAGEMENT_GUIDE.md that explains:

1. How to log into Sanity Studio
2. How to add a new Market Insight:
   - Required fields explanation
   - Image size recommendations (1200x630px for featured image)
   - How to use rich text editor
   - Categories available
   - Publishing workflow

3. How to add a Job Posting:
   - Required fields
   - How to structure requirements list
   - Setting deadline dates
   - Activating/deactivating posts

4. Best practices:
   - Writing compelling titles (under 60 chars for SEO)
   - Excerpt length (150# scope

Write your command content here.

This command will be available in chat with /scope
