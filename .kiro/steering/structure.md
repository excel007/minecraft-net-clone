# Project Structure & Organization

## Directory Layout
```
minecraft-clone/
├── index.html              # Main homepage
├── css/
│   ├── main.css           # Core styles and layout
│   └── responsive.css     # Media queries and responsive design
├── js/
│   └── main.js           # Interactive functionality
├── images/
│   ├── logo.png          # Minecraft logo
│   ├── hero-bg.jpg       # Hero section background
│   └── game-screenshots/ # Game images and media
├── fonts/
│   └── minecraft-font.woff2 # Minecraft typography
└── .kiro/
    ├── specs/            # Project specifications
    └── steering/         # AI assistant guidance
```

## Component Architecture
- **Header Component**: Logo, navigation menu, mobile hamburger menu
- **Hero Section**: Background image/video, call-to-action buttons, featured content
- **Content Sections**: Game information cards, news updates, community links
- **Footer**: Additional navigation, legal links, social media

## CSS Organization
- Use CSS custom properties for Minecraft color scheme and consistent theming
- Separate responsive styles into dedicated responsive.css file
- Follow BEM methodology for CSS class naming when applicable
- Group styles by component (header, hero, content, footer)

## JavaScript Structure
- Keep JavaScript minimal and focused on essential interactions
- Implement smooth scrolling, mobile menu toggle, and hover effects
- Use vanilla JavaScript - no external libraries or frameworks
- Handle image loading errors and provide fallbacks

## Asset Management
- Optimize all images for web delivery (WebP format preferred)
- Use appropriate image sizes for different screen densities
- Implement lazy loading for performance optimization
- Maintain consistent file naming conventions (kebab-case)

## Development Conventions
- Use semantic HTML5 elements for accessibility
- Follow mobile-first responsive design approach
- Ensure WCAG accessibility compliance
- Test across multiple browsers and devices
- Validate HTML and CSS markup regularly