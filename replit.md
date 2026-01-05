# Turf Pro Digital

## Overview

Turf Pro Digital is a marketing agency website built specifically for the landscaping and lawn care industry. The application serves as a lead generation and sales platform, showcasing services like web design, local SEO, and Google Ads management targeted at green industry businesses.

The site features a modern, conversion-focused design with multiple sections including a hero area, service features, portfolio showcase, pricing packages, testimonials, an ROI calculator, FAQ, and a contact form for free website audits.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **React 18 with TypeScript**: Chosen for type safety, component reusability, and modern React features
- **Vite**: Used as the build tool for fast development server and optimized production builds
- **React Router DOM v7**: Handles client-side routing between Home, Blog, and About pages

### Styling Approach
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Custom brand colors**: Extended Tailwind config with green-themed palette (brand-50 through brand-950)
- **Plus Jakarta Sans**: Custom Google Font for modern typography
- **Custom animations**: Blob animations, float effects, and glass-card effects defined in CSS

### Component Architecture
- **Page-based routing**: Three main pages (Home, Blog, About) with dedicated components
- **Modular components**: Reusable UI sections (Navigation, Hero, Features, Pricing, etc.)
- **Single-page scroll design**: Home page uses anchor links for smooth scrolling to sections

### State Management
- **Local component state**: Uses React's useState for interactive elements like pricing toggle and ROI calculator
- **No global state**: Application is primarily static/marketing content with minimal state requirements

### Design Patterns
- **Component composition**: Home page assembles multiple section components
- **Responsive design**: Mobile-first approach with Tailwind breakpoints (sm, md, lg)
- **Progressive enhancement**: Core content works without JavaScript, interactions enhance experience

## External Dependencies

### Backend Server
- **Express**: Lightweight backend server running on port 3001 for handling form submissions
- **Resend**: Email service integration for sending lead notifications to team members
- The backend handles the contact form submissions and sends email notifications to justin@aryocg.com and frank.sturm@greenacelawncare.com

### Email Notifications
- When someone submits the free audit form, an email is sent with subject "New Lead, Turf Pro Digital"
- Recipients: justin@aryocg.com, frank.sturm@greenacelawncare.com

### Backend/Database
- **Supabase JS SDK**: Installed as a dependency, likely planned for form submissions or future CMS functionality (not yet implemented in visible code)

### Third-Party Services
- **Google Fonts**: Plus Jakarta Sans font family loaded via CDN
- **Lucide React**: Icon library for consistent iconography throughout the site

### Static Assets
- Portfolio images and logos stored in public directory
- Portfolio clients: Green Ace Lawn Care, Turf Pro MA, Mulch Masters
- Avatar images from pravatar.cc for testimonial placeholders

### Calendly Integration
- Contact form shows embedded Calendly scheduler after submission
- Booking link: https://calendly.com/franksturm4/30min

### Development Tools
- **ESLint with TypeScript**: Code quality and consistency
- **PostCSS with Autoprefixer**: CSS processing for browser compatibility