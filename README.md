# Premium Portfolio Website

A modern, professional portfolio website built with Next.js 14, featuring advanced animations with GSAP and Framer Motion. Designed with a premium black and deep maroon color scheme.

![Portfolio Preview](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🎨 **Premium Design**: High-contrast black and deep maroon color scheme
- ⚡ **Next.js 14**: Built with the latest App Router for optimal performance
- 🎭 **Advanced Animations**: GSAP scroll-triggered animations and Framer Motion micro-interactions
- 📱 **Fully Responsive**: Optimized for all devices from mobile to desktop
- 🎯 **SEO Optimized**: Comprehensive meta tags and semantic HTML
- ♿ **Accessible**: WCAG compliant with proper contrast and semantic structure
- 🚀 **Performance**: Optimized images, fonts, and code splitting

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: 
  - GSAP (Scroll-triggered animations)
  - Framer Motion (Page transitions & micro-interactions)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter & JetBrains Mono)

## 📂 Project Structure

```
My-Portfolio-1/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section with typing animation
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills showcase
│   ├── Projects.tsx        # Featured projects
│   ├── ProjectCard.tsx     # Individual project card
│   ├── Experience.tsx      # Work experience timeline
│   ├── Contact.tsx         # Contact form
│   ├── RecommendationForm.tsx  # Recommendation submission
│   ├── Footer.tsx          # Footer component
│   ├── AnimatedSection.tsx # GSAP wrapper component
│   └── Button.tsx          # Reusable button component
├── lib/
│   └── animations.ts       # Animation utilities
└── public/
    └── ...                 # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/my-portfolio.git
cd my-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`components/Hero.tsx`):
   - Update name and roles in the typing animation
   - Modify intro text

2. **About Section** (`components/About.tsx`):
   - Replace bio text with your story
   - Add profile image (optional)

3. **Skills Section** (`components/Skills.tsx`):
   - Update tech stack and skill levels
   - Add or remove skills

4. **Projects Section** (`components/Projects.tsx`):
   - Replace project data with your own
   - Add project images
   - Update links to live demos and GitHub repos

5. **Experience Section** (`components/Experience.tsx`):
   - Update work history
   - Modify company names, roles, and descriptions

6. **Contact Section** (`components/Contact.tsx`):
   - Update email address
   - Modify social media links

7. **Footer** (`components/Footer.tsx`):
   - Update copyright information
   - Modify social links

### Color Customization

Edit `tailwind.config.ts` to change the maroon color palette:

```typescript
colors: {
  maroon: {
    // Customize these values
    900: '#6B0017',
    950: '#4A0011',
  },
},
```

## 📋 Sections

1. **Hero**: Full-screen hero with typing animation and CTAs
2. **About**: Professional summary with scroll animations
3. **Skills**: Tech stack showcase with animated progress bars
4. **Projects**: Featured projects with hover effects
5. **Experience**: Work timeline with scroll-triggered reveals
6. **Contact**: Contact form with validation
7. **Recommendations**: Form for colleagues to leave recommendations
8. **Footer**: Social links and copyright

## 🎬 Animations

### GSAP Animations
- Scroll-triggered section reveals
- Stagger effects for lists and grids
- Timeline animations for experience section

### Framer Motion
- Hover effects on cards and buttons
- Page transition animations
- Micro-interactions for UI elements

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## 📱 Responsive Breakpoints

- Mobile: 0 - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Muhammad Talal**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourusername)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- GSAP for powerful animation library
- Framer Motion for smooth micro-interactions
- Tailwind CSS for the utility-first CSS framework

---

Made with ❤️ and ☕
