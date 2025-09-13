// ===== MOBILE MENU TOGGLE FUNCTIONALITY =====

document.addEventListener('DOMContentLoaded', function() {
    // Get mobile menu elements
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Check if elements exist
    if (!mobileMenuToggle || !navMenu) {
        console.warn('Mobile menu elements not found');
        return;
    }
    
    // Toggle mobile menu
    function toggleMobileMenu() {
        const isActive = mobileMenuToggle.classList.contains('active');
        
        if (isActive) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }
    
    // Open mobile menu
    function openMobileMenu() {
        mobileMenuToggle.classList.add('active');
        navMenu.classList.add('active');
        document.body.classList.add('menu-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
        
        // Add smooth animation delay for menu items
        navLinks.forEach((link, index) => {
            link.style.animationDelay = `${index * 0.1}s`;
            link.classList.add('fade-in');
        });
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Remove animation classes
        navLinks.forEach(link => {
            link.style.animationDelay = '';
            link.classList.remove('fade-in');
        });
    }
    
    // Event listeners
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close menu when clicking on nav links (for single-page navigation)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 767) {
                closeMobileMenu();
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 767 && 
            !mobileMenuToggle.contains(e.target) && 
            !navMenu.contains(e.target) &&
            navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close menu on window resize to desktop size
    window.addEventListener('resize', () => {
        if (window.innerWidth > 767 && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Handle keyboard navigation
    mobileMenuToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMobileMenu();
        }
    });
    
    // Escape key to close menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
});

// ===== SMOOTH SCROLLING NAVIGATION =====

document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links that point to sections on the same page
    const navLinks = document.querySelectorAll('.nav-link[href^="#"], .footer-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" (home link)
            if (href === '#') {
                e.preventDefault();
                // Smooth scroll to top for home link
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                updateActiveNavLink(document.querySelector('.nav-link[href="#"]'));
                return;
            }
            
            const targetSection = document.querySelector(href);
            
            if (targetSection) {
                e.preventDefault();
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                // Smooth scroll to target with easing
                smoothScrollTo(targetPosition, 800);
                
                // Update active nav link
                updateActiveNavLink(this);
                
                // Add visual feedback
                targetSection.classList.add('section-highlight');
                setTimeout(() => {
                    targetSection.classList.remove('section-highlight');
                }, 1000);
            }
        });
    });
    
    // Enhanced smooth scroll function with easing
    function smoothScrollTo(targetPosition, duration) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        // Easing function for smooth animation
        function easeInOutQuad(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }
        
        requestAnimationFrame(animation);
    }
    
    // Update active navigation link
    function updateActiveNavLink(activeLink) {
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
            link.setAttribute('aria-current', 'false');
        });
        
        // Add active class to clicked link
        if (activeLink) {
            activeLink.classList.add('active');
            activeLink.setAttribute('aria-current', 'page');
        }
    }
    
    // Update active link on scroll with intersection observer
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (correspondingLink) {
                    updateActiveNavLink(correspondingLink);
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
});

// ===== HEADER SCROLL EFFECT =====

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    function handleHeaderScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class when scrolling down
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll direction (optional enhancement)
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.classList.add('header-hidden');
        } else {
            header.classList.remove('header-hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
    }
    
    // Throttled scroll listener for header
    let headerTicking = false;
    window.addEventListener('scroll', () => {
        if (!headerTicking) {
            requestAnimationFrame(() => {
                handleHeaderScroll();
                headerTicking = false;
            });
            headerTicking = true;
        }
    });
});

// ===== HERO SECTION ENHANCEMENTS =====

document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    const heroButtons = document.querySelectorAll('.hero .btn');
    
    // Parallax effect for hero background (subtle)
    function handleHeroParallax() {
        if (window.innerWidth > 768) { // Only on desktop
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (heroSection) {
                heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            }
        }
    }
    
    // Throttled parallax scroll listener
    let parallaxTicking = false;
    window.addEventListener('scroll', () => {
        if (!parallaxTicking) {
            requestAnimationFrame(() => {
                handleHeroParallax();
                parallaxTicking = false;
            });
            parallaxTicking = true;
        }
    });
    
    // Hero image loading with fade-in effect
    if (heroImage) {
        heroImage.addEventListener('load', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(1)';
        });
        
        // Error handling for hero image
        heroImage.addEventListener('error', function() {
            console.warn('Hero image failed to load');
            // Hide the image container if image fails to load
            const heroMedia = this.closest('.hero-media');
            if (heroMedia) {
                heroMedia.style.display = 'none';
            }
        });
        
        // Initial state for fade-in animation
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'scale(0.95)';
        heroImage.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    }
    
    // Enhanced button interactions
    heroButtons.forEach(button => {
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Add hover sound effect placeholder (can be enhanced with actual audio)
        button.addEventListener('mouseenter', function() {
            // Placeholder for hover sound effect
            // In a real implementation, you could play a Minecraft-style sound here
        });
    });
    
    // Intersection Observer for hero animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe hero elements for animation
    const heroElements = document.querySelectorAll('.hero-title, .hero-description, .hero-actions');
    heroElements.forEach(element => {
        heroObserver.observe(element);
    });
});

// ===== LAZY LOADING AND IMAGE OPTIMIZATION =====

document.addEventListener('DOMContentLoaded', function() {
    // Implement Intersection Observer for lazy loading
    const lazyImageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                loadImage(img);
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px', // Start loading 50px before image enters viewport
        threshold: 0.01
    });

    // Handle all images on the page
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        // Add loading placeholder immediately
        addImageLoadingState(img);
        
        // Store original src and clear it for lazy loading
        if (img.src && !img.dataset.src) {
            img.dataset.src = img.src;
            img.src = ''; // Clear src to prevent immediate loading
        }
        
        // Observe image for lazy loading
        lazyImageObserver.observe(img);
    });

    // Handle non-lazy images (critical images like logo, hero)
    const criticalImages = document.querySelectorAll('img:not([loading="lazy"])');
    criticalImages.forEach(img => {
        addImageLoadingState(img);
        loadImage(img);
    });

    function loadImage(img) {
        // Set up event listeners before loading
        img.addEventListener('load', function() {
            handleImageLoad(this);
        });
        
        img.addEventListener('error', function() {
            handleImageError(this);
        });
        
        // Load the image
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
        
        // If image is already loaded (cached)
        if (img.complete && img.naturalHeight !== 0) {
            handleImageLoad(img);
        }
    }
    
    function addImageLoadingState(img) {
        const container = img.parentElement;
        
        // Add loading class to container
        container.classList.add('image-loading');
        
        // Create progressive loading placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'image-placeholder';
        
        // Create low-quality placeholder with gradient
        const gradientBg = generatePlaceholderGradient();
        placeholder.style.background = gradientBg;
        placeholder.style.position = 'absolute';
        placeholder.style.top = '0';
        placeholder.style.left = '0';
        placeholder.style.width = '100%';
        placeholder.style.height = '100%';
        placeholder.style.zIndex = '1';
        
        // Add loading animation
        const loadingBar = document.createElement('div');
        loadingBar.className = 'loading-bar';
        loadingBar.innerHTML = `
            <div class="loading-progress"></div>
            <span class="sr-only">Loading image...</span>
        `;
        placeholder.appendChild(loadingBar);
        
        // Make container relative for absolute positioning
        if (getComputedStyle(container).position === 'static') {
            container.style.position = 'relative';
        }
        
        // Insert placeholder
        container.insertBefore(placeholder, img);
        
        // Set initial image state
        img.style.opacity = '0';
        img.style.transform = 'scale(0.98)';
        img.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        img.style.position = 'relative';
        img.style.zIndex = '2';
    }

    function generatePlaceholderGradient() {
        // Generate a subtle gradient based on Minecraft colors
        const colors = [
            'rgba(0, 212, 170, 0.1)',
            'rgba(116, 185, 255, 0.1)',
            'rgba(253, 203, 110, 0.1)'
        ];
        const randomColor1 = colors[Math.floor(Math.random() * colors.length)];
        const randomColor2 = colors[Math.floor(Math.random() * colors.length)];
        return `linear-gradient(135deg, ${randomColor1}, ${randomColor2})`;
    }
    
    function handleImageLoad(img) {
        const container = img.parentElement;
        const placeholder = container.querySelector('.image-placeholder');
        
        // Remove loading state
        container.classList.remove('image-loading');
        container.classList.add('image-loaded');
        
        // Fade in image with smooth transition
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
        
        // Remove placeholder after image is visible
        if (placeholder) {
            setTimeout(() => {
                placeholder.style.opacity = '0';
                setTimeout(() => {
                    placeholder.remove();
                }, 300);
            }, 200);
        }
        
        // Add success class for additional styling
        img.classList.add('loaded');
        
        // Trigger custom event for analytics/tracking
        img.dispatchEvent(new CustomEvent('imageLoaded', {
            detail: { src: img.src, loadTime: performance.now() }
        }));
    }
    
    function handleImageError(img) {
        const container = img.parentElement;
        const placeholder = container.querySelector('.image-placeholder');
        
        // Remove loading state
        container.classList.remove('image-loading');
        container.classList.add('image-error');
        
        // Remove placeholder
        if (placeholder) {
            placeholder.remove();
        }
        
        // Try fallback image first
        if (!img.dataset.fallbackAttempted) {
            img.dataset.fallbackAttempted = 'true';
            const fallbackSrc = generateFallbackImage(img);
            if (fallbackSrc) {
                img.src = fallbackSrc;
                return;
            }
        }
        
        // Create error placeholder with retry option
        const errorPlaceholder = document.createElement('div');
        errorPlaceholder.className = 'image-error-placeholder';
        errorPlaceholder.innerHTML = `
            <div class="error-content">
                <div class="error-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
                    </svg>
                </div>
                <p class="error-text">Image unavailable</p>
                <button class="retry-btn" onclick="retryImageLoad(this)">Retry</button>
            </div>
        `;
        
        // Store original src for retry
        errorPlaceholder.dataset.originalSrc = img.dataset.src || img.src;
        
        // Replace image with placeholder
        container.replaceChild(errorPlaceholder, img);
        
        // Log error for debugging
        console.warn(`Failed to load image: ${img.dataset.src || img.src}`);
        
        // Trigger custom event for error tracking
        container.dispatchEvent(new CustomEvent('imageError', {
            detail: { src: img.dataset.src || img.src, error: 'Load failed' }
        }));
    }

    function generateFallbackImage(img) {
        // Generate fallback based on image context
        const alt = img.alt.toLowerCase();
        if (alt.includes('logo')) return 'images/logo.svg';
        if (alt.includes('hero')) return 'images/hero-bg.svg';
        return null; // No suitable fallback
    }

    // Global retry function
    window.retryImageLoad = function(button) {
        const errorPlaceholder = button.closest('.image-error-placeholder');
        const container = errorPlaceholder.parentElement;
        const originalSrc = errorPlaceholder.dataset.originalSrc;
        
        if (originalSrc) {
            // Create new image element
            const newImg = document.createElement('img');
            newImg.src = originalSrc;
            newImg.alt = 'Retried image';
            newImg.loading = 'lazy';
            
            // Remove error placeholder
            errorPlaceholder.remove();
            container.classList.remove('image-error');
            
            // Add new image and set up loading
            container.appendChild(newImg);
            addImageLoadingState(newImg);
            loadImage(newImg);
        }
    };
});

// ===== INTERACTIVE HOVER EFFECTS =====

document.addEventListener('DOMContentLoaded', function() {
    // Enhanced card hover effects
    const cards = document.querySelectorAll('.game-card, .news-card, .community-card');
    
    cards.forEach(card => {
        // Mouse enter effect
        card.addEventListener('mouseenter', function() {
            this.classList.add('card-hover');
            
            // Add subtle scale animation
            this.style.transform = 'translateY(-8px) scale(1.02)';
            
            // Enhance image if present
            const cardImage = this.querySelector('img');
            if (cardImage) {
                cardImage.style.transform = 'scale(1.1)';
            }
        });
        
        // Mouse leave effect
        card.addEventListener('mouseleave', function() {
            this.classList.remove('card-hover');
            
            // Reset transform
            this.style.transform = 'translateY(0) scale(1)';
            
            // Reset image
            const cardImage = this.querySelector('img');
            if (cardImage) {
                cardImage.style.transform = 'scale(1)';
            }
        });
        
        // Focus effects for keyboard navigation
        card.addEventListener('focus', function() {
            this.classList.add('card-focus');
        });
        
        card.addEventListener('blur', function() {
            this.classList.remove('card-focus');
        });
        
        // Click animation
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on a link inside the card
            if (e.target.tagName === 'A') return;
            
            // Add click animation
            this.classList.add('card-clicked');
            setTimeout(() => {
                this.classList.remove('card-clicked');
            }, 200);
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('btn-hover');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('btn-hover');
        });
        
        // Enhanced focus for accessibility
        button.addEventListener('focus', function() {
            this.classList.add('btn-focus');
        });
        
        button.addEventListener('blur', function() {
            this.classList.remove('btn-focus');
        });
    });
});

// ===== PERFORMANCE-OPTIMIZED ANIMATIONS AND FEEDBACK =====

document.addEventListener('DOMContentLoaded', function() {
    // Performance monitoring
    const performanceMetrics = {
        startTime: performance.now(),
        imageLoadTimes: [],
        animationFrames: 0
    };

    // Optimized page loading with preloader
    const body = document.body;
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'page-loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-content">
            <div class="minecraft-loader">
                <div class="block"></div>
                <div class="block"></div>
                <div class="block"></div>
                <div class="block"></div>
            </div>
            <p class="loading-text">Loading Minecraft...</p>
            <div class="loading-progress-container">
                <div class="loading-progress-bar"></div>
            </div>
        </div>
    `;
    
    // Add loading overlay
    body.appendChild(loadingOverlay);
    
    // Simulate loading progress
    const progressBar = loadingOverlay.querySelector('.loading-progress-bar');
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 90) progress = 90;
        progressBar.style.width = progress + '%';
    }, 100);
    
    // Remove loading overlay when page is fully loaded
    window.addEventListener('load', function() {
        clearInterval(progressInterval);
        progressBar.style.width = '100%';
        
        setTimeout(() => {
            loadingOverlay.classList.add('fade-out');
            setTimeout(() => {
                loadingOverlay.remove();
                body.classList.add('page-loaded');
                
                // Log performance metrics
                const loadTime = performance.now() - performanceMetrics.startTime;
                console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
            }, 500);
        }, 800);
    });
    
    // Optimized Intersection Observer with performance monitoring
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Optimized stagger animations using requestAnimationFrame
                const children = entry.target.querySelectorAll('.game-card, .news-card, .community-card');
                children.forEach((child, index) => {
                    requestAnimationFrame(() => {
                        setTimeout(() => {
                            child.classList.add('animate-in');
                            performanceMetrics.animationFrames++;
                        }, index * 50); // Reduced delay for smoother experience
                    });
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe sections for animations
    const animatedSections = document.querySelectorAll('.games-section, .news-section, .community-section');
    animatedSections.forEach(section => {
        animationObserver.observe(section);
    });
    
    // Throttled scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    let scrollTicking = false;
    function updateScrollProgress() {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                const scrollTop = window.pageYOffset;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
                progressBar.style.transform = `scaleX(${scrollPercent / 100})`;
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }
    
    // Passive scroll listener for better performance
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    
    // Performance monitoring for images
    document.addEventListener('imageLoaded', (e) => {
        performanceMetrics.imageLoadTimes.push(e.detail.loadTime);
    });
    
    // Cleanup and performance reporting
    window.addEventListener('beforeunload', () => {
        const avgImageLoadTime = performanceMetrics.imageLoadTimes.reduce((a, b) => a + b, 0) / performanceMetrics.imageLoadTimes.length;
        console.log(`Performance Summary:
            - Images loaded: ${performanceMetrics.imageLoadTimes.length}
            - Average image load time: ${avgImageLoadTime?.toFixed(2) || 0}ms
            - Animation frames: ${performanceMetrics.animationFrames}`);
    });
});

// ===== BUTTON RIPPLE EFFECT STYLES (Added via JavaScript) =====

// Add comprehensive styles dynamically
const enhancedStyles = `
    /* Enhanced Loading States */
    .image-loading {
        position: relative;
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        min-height: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }
    
    .image-placeholder {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, 
            rgba(0, 212, 170, 0.1) 0%, 
            rgba(116, 185, 255, 0.1) 50%, 
            rgba(253, 203, 110, 0.1) 100%);
        z-index: 1;
    }
    
    .image-placeholder::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(255, 255, 255, 0.2) 50%, 
            transparent 100%);
        animation: shimmer 2s infinite;
    }
    
    @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(200%); }
    }
    
    .loading-bar {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: rgba(0, 0, 0, 0.1);
        overflow: hidden;
    }
    
    .loading-progress {
        height: 100%;
        background: linear-gradient(90deg, var(--color-primary, #00d4aa), var(--color-secondary, #74b9ff));
        width: 0%;
        animation: loadingProgress 2s ease-in-out infinite;
    }
    
    @keyframes loadingProgress {
        0% { width: 0%; }
        50% { width: 70%; }
        100% { width: 100%; }
    }
    
    /* Error States */
    .image-error-placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 200px;
        background: #f8f8f8;
        color: #666;
        border: 2px dashed #ddd;
        border-radius: 8px;
    }
    
    .error-icon svg {
        opacity: 0.5;
    }
    
    .error-text {
        margin-top: 8px;
        font-size: 14px;
        color: #999;
    }
    
    /* Card Animations */
    .card-hover {
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .card-focus {
        outline: 3px solid #00aa00;
        outline-offset: 2px;
    }
    
    .card-clicked {
        transform: translateY(-4px) scale(0.98) !important;
        transition: transform 0.1s ease-out;
    }
    
    /* Button Effects */
    .btn {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
    }
    
    .btn-hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    }
    
    .btn-focus {
        outline: 3px solid #00aa00;
        outline-offset: 2px;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    /* Enhanced Page Loading */
    .page-loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #1a1a1a 0%, #2d3436 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .page-loading-overlay.fade-out {
        opacity: 0;
        pointer-events: none;
    }
    
    .loading-content {
        text-align: center;
        color: white;
        max-width: 300px;
    }
    
    .minecraft-loader {
        display: flex;
        gap: 12px;
        margin-bottom: 24px;
        justify-content: center;
    }
    
    .minecraft-loader .block {
        width: 16px;
        height: 16px;
        background: linear-gradient(45deg, #00d4aa, #00b894);
        border-radius: 2px;
        animation: minecraft-bounce 1.2s ease-in-out infinite both;
        box-shadow: 0 2px 4px rgba(0, 212, 170, 0.3);
    }
    
    .minecraft-loader .block:nth-child(1) { animation-delay: -0.24s; }
    .minecraft-loader .block:nth-child(2) { animation-delay: -0.12s; }
    .minecraft-loader .block:nth-child(3) { animation-delay: 0s; }
    .minecraft-loader .block:nth-child(4) { animation-delay: 0.12s; }
    
    @keyframes minecraft-bounce {
        0%, 80%, 100% {
            transform: scale(0) rotate(0deg);
            opacity: 0.7;
        }
        40% {
            transform: scale(1) rotate(180deg);
            opacity: 1;
        }
    }
    
    .loading-text {
        font-size: 18px;
        margin: 0 0 20px 0;
        font-weight: 600;
        animation: pulse 2s ease-in-out infinite;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .loading-progress-container {
        width: 200px;
        height: 4px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 2px;
        overflow: hidden;
        margin: 0 auto;
    }
    
    .loading-progress-bar {
        height: 100%;
        background: linear-gradient(90deg, #00d4aa, #74b9ff);
        width: 0%;
        transition: width 0.3s ease-out;
        border-radius: 2px;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
    }
    
    /* Optimized Scroll Progress */
    .scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: linear-gradient(90deg, #00d4aa, #74b9ff);
        z-index: 1000;
        transform-origin: left center;
        transform: scaleX(0);
        transition: transform 0.1s ease-out;
        will-change: transform;
    }
    
    /* Section Highlight */
    .section-highlight {
        animation: section-glow 1s ease-out;
    }
    
    @keyframes section-glow {
        0% { box-shadow: inset 0 0 0 0 rgba(0, 170, 0, 0.1); }
        50% { box-shadow: inset 0 0 20px 5px rgba(0, 170, 0, 0.1); }
        100% { box-shadow: inset 0 0 0 0 rgba(0, 170, 0, 0.1); }
    }
    
    /* Animation States */
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Header Hide/Show */
    .header-hidden {
        transform: translateY(-100%);
        transition: transform 0.3s ease-in-out;
    }
    
    /* Screen Reader Only */
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`;

// ===== PERFORMANCE MONITORING AND OPTIMIZATION =====

// Performance observer for monitoring
if ('PerformanceObserver' in window) {
    const perfObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
            if (entry.entryType === 'largest-contentful-paint') {
                console.log(`LCP: ${entry.startTime.toFixed(2)}ms`);
            }
            if (entry.entryType === 'first-input') {
                console.log(`FID: ${entry.processingStart - entry.startTime}ms`);
            }
        });
    });
    
    try {
        perfObserver.observe({ entryTypes: ['largest-contentful-paint', 'first-input'] });
    } catch (e) {
        console.warn('Performance observer not fully supported');
    }
}

// Resource hints for better loading performance
function addResourceHints() {
    const head = document.head;
    
    // Preload critical images
    const criticalImages = [
        'images/logo.svg',
        'images/hero-bg.svg'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        head.appendChild(link);
    });
    
    // DNS prefetch for external resources
    const externalDomains = [
        '//fonts.googleapis.com',
        '//cdn.jsdelivr.net'
    ];
    
    externalDomains.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = domain;
        head.appendChild(link);
    });
}

// Call resource hints immediately
addResourceHints();

// Optimize images based on device capabilities
function optimizeImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const isSlowConnection = navigator.connection && navigator.connection.effectiveType === 'slow-2g';
    
    if (isSlowConnection) {
        images.forEach(img => {
            // Reduce image quality for slow connections
            if (img.dataset.src) {
                img.dataset.src = img.dataset.src.replace(/\.(jpg|jpeg)$/i, '_low.$1');
            }
        });
    }
}

// Call image optimization
optimizeImageLoading();

// Inject enhanced styles into document head
const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);

// Service Worker registration for caching (if available)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: Service worker would be implemented separately
        console.log('Service Worker support detected - ready for caching implementation');
    });
}

// ===== ACCESSIBILITY AND KEYBOARD NAVIGATION ENHANCEMENTS =====

document.addEventListener('DOMContentLoaded', function() {
    // Enhanced keyboard navigation for cards
    const interactiveCards = document.querySelectorAll('.game-card, .news-card, .community-card');
    
    interactiveCards.forEach(card => {
        // Make cards keyboard accessible
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        
        // Handle keyboard events
        card.addEventListener('keydown', function(e) {
            // Enter or Space key to activate card
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                
                // Find the primary action link in the card
                const primaryLink = this.querySelector('.btn-primary, .card-link');
                if (primaryLink) {
                    primaryLink.click();
                } else {
                    // If no primary link, trigger click event
                    this.click();
                }
                
                // Announce action to screen readers
                announceToScreenReader('Card activated');
            }
            
            // Arrow key navigation between cards
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                focusNextCard(this);
            }
            
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                focusPreviousCard(this);
            }
        });
        
        // Enhanced focus management
        card.addEventListener('focus', function() {
            this.classList.add('keyboard-focused');
            
            // Scroll into view if needed
            this.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        });
        
        card.addEventListener('blur', function() {
            this.classList.remove('keyboard-focused');
        });
    });
    
    // Navigation menu keyboard enhancements
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (navMenu && navLinks.length > 0) {
        navLinks.forEach((link, index) => {
            link.addEventListener('keydown', function(e) {
                let targetIndex;
                
                switch(e.key) {
                    case 'ArrowRight':
                        e.preventDefault();
                        targetIndex = (index + 1) % navLinks.length;
                        navLinks[targetIndex].focus();
                        break;
                        
                    case 'ArrowLeft':
                        e.preventDefault();
                        targetIndex = (index - 1 + navLinks.length) % navLinks.length;
                        navLinks[targetIndex].focus();
                        break;
                        
                    case 'Home':
                        e.preventDefault();
                        navLinks[0].focus();
                        break;
                        
                    case 'End':
                        e.preventDefault();
                        navLinks[navLinks.length - 1].focus();
                        break;
                }
            });
        });
    }
    
    // Enhanced mobile menu keyboard support
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }
    
    // Focus management for mobile menu
    function manageMobileMenuFocus(isOpen) {
        const navMenu = document.querySelector('.nav-menu');
        const firstNavLink = document.querySelector('.nav-link');
        
        if (isOpen && firstNavLink) {
            // Focus first nav link when menu opens
            setTimeout(() => {
                firstNavLink.focus();
            }, 100);
        } else if (!isOpen && mobileMenuToggle) {
            // Return focus to toggle button when menu closes
            mobileMenuToggle.focus();
        }
    }
    
    // Trap focus in mobile menu when open
    document.addEventListener('keydown', function(e) {
        const navMenu = document.querySelector('.nav-menu');
        
        if (e.key === 'Tab' && navMenu && navMenu.classList.contains('active')) {
            const focusableElements = navMenu.querySelectorAll('.nav-link');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    });
    
    // Button keyboard enhancements
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                
                // Add visual feedback
                this.classList.add('btn-pressed');
                setTimeout(() => {
                    this.classList.remove('btn-pressed');
                }, 150);
                
                // Trigger click
                this.click();
            }
        });
    });
    
    // Skip navigation functionality
    const skipNav = document.querySelector('.skip-nav');
    const mainContent = document.querySelector('#main-content');
    
    if (skipNav && mainContent) {
        skipNav.addEventListener('click', function(e) {
            e.preventDefault();
            mainContent.focus();
            mainContent.scrollIntoView({ behavior: 'smooth' });
            
            // Announce to screen readers
            announceToScreenReader('Skipped to main content');
        });
    }
    
    // Utility functions for card navigation
    function focusNextCard(currentCard) {
        const cards = Array.from(document.querySelectorAll('.game-card, .news-card, .community-card'));
        const currentIndex = cards.indexOf(currentCard);
        const nextIndex = (currentIndex + 1) % cards.length;
        cards[nextIndex].focus();
    }
    
    function focusPreviousCard(currentCard) {
        const cards = Array.from(document.querySelectorAll('.game-card, .news-card, .community-card'));
        const currentIndex = cards.indexOf(currentCard);
        const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
        cards[prevIndex].focus();
    }
    
    // Screen reader announcements
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // Remove after announcement
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    // Enhanced error handling with accessibility
    function handleAccessibleError(element, message) {
        // Add error state
        element.setAttribute('aria-invalid', 'true');
        element.classList.add('error-state');
        
        // Create or update error message
        let errorId = element.getAttribute('aria-describedby');
        let errorElement = errorId ? document.getElementById(errorId) : null;
        
        if (!errorElement) {
            errorId = 'error-' + Date.now();
            errorElement = document.createElement('div');
            errorElement.id = errorId;
            errorElement.className = 'field-error sr-only';
            element.setAttribute('aria-describedby', errorId);
            element.parentNode.insertBefore(errorElement, element.nextSibling);
        }
        
        errorElement.textContent = message;
        
        // Announce error
        announceToScreenReader('Error: ' + message);
    }
    
    // Clear error states
    function clearAccessibleError(element) {
        element.removeAttribute('aria-invalid');
        element.classList.remove('error-state');
        
        const errorId = element.getAttribute('aria-describedby');
        if (errorId) {
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                errorElement.remove();
            }
            element.removeAttribute('aria-describedby');
        }
    }
    
    // Enhanced image loading with accessibility
    function handleAccessibleImageLoad(img) {
        img.addEventListener('load', function() {
            this.setAttribute('aria-hidden', 'false');
            announceToScreenReader('Image loaded: ' + this.alt);
        });
        
        img.addEventListener('error', function() {
            this.setAttribute('aria-hidden', 'true');
            handleAccessibleError(this, 'Failed to load image: ' + this.alt);
        });
    }
    
    // Apply to all images
    const images = document.querySelectorAll('img');
    images.forEach(handleAccessibleImageLoad);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Alt + M: Focus main menu
        if (e.altKey && e.key === 'm') {
            e.preventDefault();
            const firstNavLink = document.querySelector('.nav-link');
            if (firstNavLink) {
                firstNavLink.focus();
                announceToScreenReader('Focused main navigation');
            }
        }
        
        // Alt + S: Focus search (if implemented)
        if (e.altKey && e.key === 's') {
            e.preventDefault();
            const searchInput = document.querySelector('input[type="search"]');
            if (searchInput) {
                searchInput.focus();
                announceToScreenReader('Focused search');
            }
        }
        
        // Alt + C: Focus main content
        if (e.altKey && e.key === 'c') {
            e.preventDefault();
            const mainContent = document.querySelector('#main-content');
            if (mainContent) {
                mainContent.focus();
                announceToScreenReader('Focused main content');
            }
        }
        
        // Escape: Close any open menus or modals
        if (e.key === 'Escape') {
            const activeMenu = document.querySelector('.nav-menu.active');
            if (activeMenu) {
                const mobileToggle = document.querySelector('.mobile-menu-toggle');
                if (mobileToggle) {
                    mobileToggle.click();
                }
            }
        }
    });
    
    // Live region for dynamic content updates
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'false');
    liveRegion.className = 'live-region sr-only';
    document.body.appendChild(liveRegion);
    
    // Function to update live region
    window.updateLiveRegion = function(message) {
        liveRegion.textContent = message;
    };
    
    // Enhanced focus management for dynamic content
    let lastFocusedElement = null;
    
    function saveFocus() {
        lastFocusedElement = document.activeElement;
    }
    
    function restoreFocus() {
        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }
    
    // Export focus management functions
    window.saveFocus = saveFocus;
    window.restoreFocus = restoreFocus;
    
    // Reduced motion detection and handling
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    function handleReducedMotion(mediaQuery) {
        if (mediaQuery.matches) {
            // Disable animations
            document.body.classList.add('reduced-motion');
            
            // Override smooth scrolling
            document.documentElement.style.scrollBehavior = 'auto';
        } else {
            document.body.classList.remove('reduced-motion');
            document.documentElement.style.scrollBehavior = 'smooth';
        }
    }
    
    // Initial check and listener
    handleReducedMotion(prefersReducedMotion);
    prefersReducedMotion.addListener(handleReducedMotion);
    
    // High contrast mode detection
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)');
    
    function handleHighContrast(mediaQuery) {
        if (mediaQuery.matches) {
            document.body.classList.add('high-contrast');
        } else {
            document.body.classList.remove('high-contrast');
        }
    }
    
    handleHighContrast(prefersHighContrast);
    prefersHighContrast.addListener(handleHighContrast);
    
    // Color scheme preference detection
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    function handleColorScheme(mediaQuery) {
        if (mediaQuery.matches) {
            document.body.classList.add('dark-scheme');
        } else {
            document.body.classList.remove('dark-scheme');
        }
    }
    
    handleColorScheme(prefersDarkScheme);
    prefersDarkScheme.addListener(handleColorScheme);
    
    console.log('Accessibility enhancements loaded successfully');
});

// ===== ARIA LIVE REGION MANAGEMENT =====

// Function to announce messages to screen readers
function announceMessage(message, priority = 'polite') {
    const liveRegion = document.querySelector('.live-region') || createLiveRegion();
    liveRegion.setAttribute('aria-live', priority);
    liveRegion.textContent = message;
    
    // Clear after announcement
    setTimeout(() => {
        liveRegion.textContent = '';
    }, 1000);
}

function createLiveRegion() {
    const liveRegion = document.createElement('div');
    liveRegion.className = 'live-region sr-only';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(liveRegion);
    return liveRegion;
}

// Export for global use
window.announceMessage = announceMessage;

// ===== FOCUS TRAP UTILITY =====

function createFocusTrap(container) {
    const focusableElements = container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    function trapFocus(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }
    
    container.addEventListener('keydown', trapFocus);
    
    // Return cleanup function
    return function cleanup() {
        container.removeEventListener('keydown', trapFocus);
    };
}

// Export for global use
window.createFocusTrap = createFocusTrap;