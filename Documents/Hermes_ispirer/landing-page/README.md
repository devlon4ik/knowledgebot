# UI Architecture Course Landing Page

A premium landing page for Ispirer's "A Start-to-Finish UI Architecture: Components & Interface Logic" course.

## Design Features

- **Modern, Premium Aesthetic**: Inspired by Stripe, Linear, Vercel, and NN/g design systems
- **Ispirer Branding**: Black primary color with red (#CC0000) accent
- **Typography**: Arial font family (Ispirer preference)
- **12-Column Responsive Grid**: Mobile-first responsive design
- **8px Spacing System**: Consistent visual rhythm throughout
- **Subtle Animations**: Hover effects, scroll animations, floating hero cards
- **Premium Components**: Modern cards, gradients, shadows, and micro-interactions

## Sections

1. **Navigation**: Fixed navbar with smooth scroll
2. **Hero**: Gradient background, animated cards, stats
3. **Problem Statement**: Common mistakes vs. right approach
4. **Methodology**: 7-step process with visual diagram
5. **Core Principles**: 6 fundamental UI architecture principles
6. **Curriculum**: 8 modules with topic breakdowns
7. **Design Tokens**: Colors, typography, spacing, grid system
8. **CTA**: Enrollment section with features
9. **Footer**: Company info and navigation

## Files

- `index.html` - Main HTML structure
- `styles.css` - Complete styling with CSS variables
- `script.js` - Interactive features and animations
- `logo.png` - Ispirer logo

## Running Locally

```bash
cd landing-page
python3 -m http.server 8080
```

Then open http://localhost:8080 in your browser.

## Design Tokens

### Colors
- Primary: `#000000` (Black)
- Accent: `#CC0000` (Ispirer Red)
- Surface: `#FFFFFF` (White)
- Background: `#FAFAFA` (Light Gray)

### Typography
- Font Family: Arial, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- Sizes: 12px, 14px, 16px, 18px, 20px, 24px, 30px, 36px, 48px, 60px
- Weights: 400 (Normal), 500 (Medium), 600 (SemiBold), 700 (Bold), 800 (ExtraBold)

### Spacing (8px Grid)
- 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px

### Border Radius
- 4px, 8px, 12px, 16px, 24px, 9999px (Full)

### Shadows
- xs, sm, md, lg, xl, 2xl (progressive elevation)

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: ≥ 1024px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Content Source

Content based on Essilor_UX_UI.pdf presentation by Ispirer.

## Visual References

Design style inspired by NN/g (Nielsen Norman Group) promotional materials:
- Clean card layouts
- Generous whitespace
- Subtle gradients
- Modern illustrations
- Professional typography

---

© 2024 Ispirer. All rights reserved.
