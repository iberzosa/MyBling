---
name: appgile-brand-dark
description: Creates professional interactive HTML documents with Appgile dark mode branding featuring purple accents on dark backgrounds, elevated card components, Heroicons, animations, and responsive design. Use for landing pages, reports, dashboards, documentation requiring Appgile corporate identity with dark theme.
---

# Appgile Brand Dark Documents Skill

This skill creates stunning, interactive HTML documents with Appgile's dark mode theme. Perfect for professional documents, dashboards, and applications where dark theme is preferred.

## When to Use

Use this skill when creating:
- Dark mode dashboards and applications
- Night-friendly documentation
- Modern admin panels
- Any HTML content requiring Appgile branding with dark theme

## Design Philosophy

**"Purple Accents on Dark Canvas"** - This approach creates:
1. **Header**: Purple gradient maintains brand presence
2. **Main Content**: Dark background (#1a1a1f) reduces eye strain
3. **Cards & Components**: Elevated dark surfaces with subtle borders
4. **Accents**: Purple highlights for interactive elements
5. **Footer**: Darker shade with white logo

## Core Features

All Appgile Brand Dark documents include:
- **Animated Header**: Purple gradient with white logo
- **Dark Cards**: Elevated surfaces with hover effects
- **Heroicons Integration**: Consistent iconography
- **Theme Toggle**: Switch between light/dark modes
- **Responsive**: Works on all devices
- **Accessibility**: Proper contrast ratios

## Brand Elements (Required)

### Dark Mode Color Palette
```css
/* Dark Theme Variables */
--bg-primary: #1a1a1f;           /* Main background */
--bg-secondary: #222228;         /* Header, sidebar */
--bg-surface: #2a2a32;           /* Cards, containers */
--bg-elevated: #3a3a44;          /* Hover states */
--border-color: rgba(255, 255, 255, 0.08);

/* Appgile Purple (same as light) */
--appgile-purple: #7445AD;
--appgile-purple-dark: #5A3699;
--appgile-purple-light: #8E5DC4;

/* Text Colors - Dark Mode */
--text-primary: #FFFFFF;
--text-secondary: rgba(255, 255, 255, 0.7);
--text-tertiary: rgba(255, 255, 255, 0.5);
```

### Typography
- **Font Family**: Inter (Google Fonts)
- Same scale as light mode, adjusted colors for contrast

## Component Styles

### Cards (Dark Surface)
```css
.card {
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 32px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(116, 69, 173, 0.2);
    border-color: rgba(116, 69, 173, 0.3);
}
```

### Buttons (Purple Accent)
```css
.btn-primary {
    background: linear-gradient(135deg, #7445AD 0%, #5A3699 100%);
    color: white;
    box-shadow: 0 4px 15px rgba(116, 69, 173, 0.4);
}

.btn-secondary {
    background: transparent;
    color: #8E5DC4;
    border: 2px solid #7445AD;
}
```

## Theme Toggle Implementation

Include in header:
```html
<button class="theme-toggle" onclick="toggleTheme()">
    <svg class="icon-sun">...</svg>
    <svg class="icon-moon">...</svg>
</button>
```

JavaScript:
```javascript
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', 
        document.body.classList.contains('dark-theme') ? 'dark' : 'light'
    );
}
```

## Checklist

When creating an Appgile Brand Dark document:
- [ ] Uses Inter font from Google Fonts
- [ ] Purple gradient header with white logo
- [ ] Dark page background (#1a1a1f)
- [ ] Elevated dark cards with borders
- [ ] Purple accent colors
- [ ] All icons from Heroicons
- [ ] Theme toggle in header
- [ ] Proper WCAG contrast
- [ ] Responsive design
- [ ] "Developing Future" tagline in footer

## Important Notes

- Maintain 4.5:1 contrast ratio for text
- Use purple accents sparingly for impact
- Cards should have subtle borders for definition
- Test in both light and dark modes
