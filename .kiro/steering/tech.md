# Technology Stack & Build System

## Core Technologies
- **Frontend**: Vanilla HTML5, CSS3, and JavaScript (no framework dependencies)
- **CSS Architecture**: Custom CSS with Flexbox and Grid for layout
- **Build System**: None - direct file serving for rapid development and deployment
- **Assets**: Optimized images, fonts, and media matching Minecraft branding

## Development Approach
- Vanilla JavaScript for maximum performance and minimal dependencies
- CSS custom properties for consistent theming and Minecraft color scheme
- Semantic HTML5 for accessibility and SEO
- Progressive enhancement for cross-browser compatibility

## File Organization
```
project-root/
├── index.html
├── css/
│   ├── main.css
│   └── responsive.css
├── js/
│   └── main.js
├── images/
│   ├── logo.png
│   ├── hero-bg.jpg
│   └── game-screenshots/
└── fonts/
    └── minecraft-font.woff2
```

## Common Commands
Since this is a vanilla HTML/CSS/JS project with no build system:

- **Development**: Open `index.html` directly in browser or use a simple HTTP server
- **Local Server**: `python -m http.server 8000` or `npx serve .`
- **Testing**: Manual testing across browsers and devices
- **Validation**: Use W3C HTML/CSS validators
- **Performance**: Run Lighthouse audits in Chrome DevTools

## Performance Standards
- Page load times under 3 seconds
- Lazy loading for images
- Minified CSS and optimized assets
- Progressive image loading with placeholders
- Smooth 60fps animations and transitions