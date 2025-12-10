---
name: appgile-brand
description: Creates professional interactive HTML documents and pages with Appgile branding featuring purple headers, light body backgrounds, modern card components, Heroicons, animations, and responsive design. Use for landing pages, reports, dashboards, documentation, and any web content requiring Appgile corporate identity with maximum visual impact.
---

# Appgile Brand Documents Skill

This skill creates stunning, interactive HTML documents that combine Appgile's corporate purple header with a clean, light-themed body. Perfect for professional documents, landing pages, reports, and dashboards.

## When to Use

Use this skill when creating:
- Landing pages and marketing content
- Professional reports and documentation
- Interactive dashboards
- Product pages and feature showcases
- Any HTML content requiring Appgile branding with a light theme

## Design Philosophy

**"Purple Header, Light Body"** - This approach creates visual hierarchy:
1. **Header**: Bold purple gradient establishes brand presence
2. **Hero Section**: Optional purple hero with white text
3. **Main Content**: Clean white/light gray background for readability
4. **Cards & Components**: Elevated white cards with subtle shadows
5. **Footer**: Dark gray with white logo

## Core Features

All Appgile brand documents include:
- **Animated Header**: Gradient background with logo and navigation
- **Interactive Cards**: Hover effects, elevations, and transitions
- **Heroicons Integration**: Consistent iconography throughout
- **Responsive Grid System**: Flexible layouts for all screen sizes
- **Micro-interactions**: Subtle animations for engagement
- **Accessibility**: WCAG-compliant contrast and navigation

## Brand Elements (Required)

### Color Palette
```css
--appgile-purple: #7445AD;           /* Primary brand color */
--appgile-purple-dark: #5A3699;      /* Gradient end, hover states */
--appgile-purple-light: #8E5DC4;     /* Accents, links */
--appgile-gray-dark: #3B424A;        /* Text, footer background */
--appgile-gray-light: #F7F7F7;       /* Page background */
--appgile-white: #FFFFFF;            /* Cards, content areas */
--appgile-shadow: rgba(0, 0, 0, 0.08); /* Box shadows */
--appgile-border: rgba(59, 66, 74, 0.1); /* Subtle borders */
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif

### Typography Scale
| Element | Size | Weight | Color |
|---------|------|--------|-------|
| H1 | 2.5rem | 700 | Purple |
| H2 | 2rem | 600 | Dark Gray |
| H3 | 1.5rem | 600 | Dark Gray |
| H4 | 1.25rem | 500 | Dark Gray |
| Body | 1rem | 400 | Dark Gray |

### Icons - Heroicons (Mandatory)
All icons MUST use **Heroicons** (https://heroicons.com/):
- `stroke="currentColor"` for color inheritance
- `stroke-width="1.5"` or `2` for consistency
- Sizes: 20px (small), 24px (default), 32px (large), 48px (feature)

## Document Structure

```
┌──────────────────────────────────────┐
│ HEADER (purple gradient + logo)      │
├──────────────────────────────────────┤
│ HERO (optional - purple background)  │
├──────────────────────────────────────┤
│                                      │
│         MAIN CONTENT                 │
│     (light gray background)          │
│                                      │
│   ┌─────┐  ┌─────┐  ┌─────┐        │
│   │CARD │  │CARD │  │CARD │        │
│   └─────┘  └─────┘  └─────┘        │
│                                      │
├──────────────────────────────────────┤
│ FOOTER (dark gray + white logo)      │
└──────────────────────────────────────┘
```

## Component Library

### Header (Purple Gradient)
```css
header {
    background: linear-gradient(135deg, #7445AD 0%, #5A3699 100%);
    padding: 20px 40px;
    color: white;
}
```

### Cards (White with Shadow)
```css
.card {
    background: white;
    border-radius: 16px;
    padding: 32px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(59, 66, 74, 0.08);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 40px rgba(116, 69, 173, 0.15);
}
```

### Feature Card (with Icon)
```css
.feature-card {
    background: white;
    border-radius: 20px;
    padding: 40px;
    text-align: center;
}

.feature-icon {
    width: 64px;
    height: 64px;
    background: linear-gradient(135deg, #7445AD 0%, #8E5DC4 100%);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
}

.feature-icon svg {
    width: 32px;
    height: 32px;
    color: white;
}
```

### Stat Card
```css
.stat-card {
    background: linear-gradient(135deg, #7445AD 0%, #5A3699 100%);
    color: white;
    border-radius: 16px;
    padding: 32px;
    text-align: center;
}

.stat-number {
    font-size: 3rem;
    font-weight: 700;
}
```

### Buttons
```css
/* Primary Button */
.btn-primary {
    background: linear-gradient(135deg, #7445AD 0%, #5A3699 100%);
    color: white;
    padding: 14px 32px;
    border-radius: 12px;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(116, 69, 173, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(116, 69, 173, 0.4);
}

/* Secondary Button */
.btn-secondary {
    background: transparent;
    color: #7445AD;
    border: 2px solid #7445AD;
    padding: 12px 30px;
    border-radius: 12px;
}

.btn-secondary:hover {
    background: #7445AD;
    color: white;
}
```

## Grid Systems

### Feature Grid (3 columns)
```css
.grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
}
```

### Card Grid (Auto-fit)
```css
.grid-auto {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 32px;
}
```

## Animations

### Fade In Up (on scroll/load)
```css
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-in {
    animation: fadeInUp 0.8s ease-out forwards;
}
```

### Staggered Animations
Cards should appear with staggered delays:
- Card 1: 0.1s delay
- Card 2: 0.2s delay
- Card 3: 0.3s delay

## Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 1024px) {
    .grid-3 { grid-template-columns: repeat(2, 1fr); }
}

/* Mobile */
@media (max-width: 768px) {
    .grid-3 { grid-template-columns: 1fr; }
    header { padding: 16px 24px; }
    h1 { font-size: 2rem; }
}
```

## Implementation Process

### Step 1: Copy Template
Use `assets/document-template.html` as the base.

### Step 2: Customize Content
- Update header navigation
- Add hero section content (optional)
- Create card layouts with Heroicons
- Customize footer information

### Step 3: Add Interactions
- Implement hover effects on cards
- Add scroll animations if needed
- Include form interactions if applicable

## Bundled Resources

### Assets
- `assets/document-template.html` - Complete HTML template with all styles

## Checklist

When creating an Appgile brand document:
- [ ] Uses Inter font from Google Fonts
- [ ] Purple gradient header with white logo
- [ ] Light gray page background (#F7F7F7)
- [ ] White cards with shadows
- [ ] All icons from Heroicons
- [ ] Purple accent colors on hover/active
- [ ] Dark footer with white logo
- [ ] "Developing Future" tagline
- [ ] Responsive at 1024px and 768px
- [ ] Hover animations on interactive elements
- [ ] Proper color contrast (WCAG)

## Logo Implementation

### Header Logo (White on Purple)
Use the inline SVG white logo in the header.

### Footer Logo (White on Dark)
Use the same white logo in the footer.

## Important Notes

- Always embed logos as inline SVG
- Maintain 8px spacing grid (8, 16, 24, 32, 40, 48, 64, 80)
- Use `border-radius: 12px-20px` for modern rounded corners
- Cards should have `box-shadow` for depth
- Test color contrast for accessibility
- Include "Developing Future" tagline in footer
