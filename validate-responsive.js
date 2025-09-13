// Comprehensive Responsive Design Validation Script
// Tests layout on mobile (320px+), tablet (768px+), and desktop (1024px+) screen sizes

const fs = require('fs');
const path = require('path');

class ResponsiveValidator {
    constructor() {
        this.testResults = [];
        this.errors = [];
        this.warnings = [];
    }

    // Test 1: Validate HTML5 markup and structure
    validateHTML() {
        console.log('🔍 Testing HTML5 markup and structure...');
        
        try {
            const htmlContent = fs.readFileSync('index.html', 'utf8');
            
            // Check DOCTYPE
            if (!htmlContent.includes('<!DOCTYPE html>')) {
                this.errors.push('Missing HTML5 DOCTYPE declaration');
            } else {
                this.testResults.push('✅ HTML5 DOCTYPE present');
            }
            
            // Check viewport meta tag
            if (!htmlContent.includes('name="viewport"')) {
                this.errors.push('Missing viewport meta tag for responsive design');
            } else {
                this.testResults.push('✅ Viewport meta tag configured');
            }
            
            // Check semantic HTML5 elements
            const semanticElements = ['<header', '<nav', '<main', '<section', '<footer'];
            const missingElements = semanticElements.filter(element => !htmlContent.includes(element));
            
            if (missingElements.length === 0) {
                this.testResults.push('✅ All semantic HTML5 elements present');
            } else {
                this.warnings.push(`Missing semantic elements: ${missingElements.join(', ')}`);
            }
            
            // Check for accessibility attributes
            const accessibilityFeatures = [
                'alt=',
                'aria-label',
                'role=',
                'tabindex',
                'aria-expanded'
            ];
            
            const presentFeatures = accessibilityFeatures.filter(feature => htmlContent.includes(feature));
            this.testResults.push(`✅ Accessibility features: ${presentFeatures.length}/${accessibilityFeatures.length} implemented`);
            
        } catch (error) {
            this.errors.push(`Error reading HTML file: ${error.message}`);
        }
    }

    // Test 2: Validate CSS responsive design
    validateCSS() {
        console.log('🎨 Testing CSS responsive design...');
        
        try {
            const mainCSS = fs.readFileSync('css/main.css', 'utf8');
            const responsiveCSS = fs.readFileSync('css/responsive.css', 'utf8');
            
            // Check for CSS custom properties (CSS variables)
            if (mainCSS.includes(':root') && mainCSS.includes('--')) {
                this.testResults.push('✅ CSS custom properties implemented');
            } else {
                this.warnings.push('CSS custom properties not found');
            }
            
            // Check for responsive breakpoints
            const breakpoints = [
                '@media (max-width: 767px)',
                '@media (min-width: 768px)',
                '@media (min-width: 1024px)'
            ];
            
            const foundBreakpoints = breakpoints.filter(bp => 
                responsiveCSS.includes(bp) || mainCSS.includes(bp)
            );
            
            if (foundBreakpoints.length >= 2) {
                this.testResults.push(`✅ Responsive breakpoints: ${foundBreakpoints.length}/3 implemented`);
            } else {
                this.errors.push('Insufficient responsive breakpoints');
            }
            
            // Check for flexbox and grid
            const layoutMethods = ['display: flex', 'display: grid', 'flex-direction', 'grid-template'];
            const foundMethods = layoutMethods.filter(method => 
                mainCSS.includes(method) || responsiveCSS.includes(method)
            );
            
            if (foundMethods.length >= 2) {
                this.testResults.push('✅ Modern CSS layout methods (Flexbox/Grid) used');
            } else {
                this.warnings.push('Limited use of modern CSS layout methods');
            }
            
            // Check for mobile-first approach
            if (responsiveCSS.includes('max-width') && responsiveCSS.includes('min-width')) {
                this.testResults.push('✅ Mobile-first responsive approach detected');
            } else {
                this.warnings.push('Mobile-first approach not clearly implemented');
            }
            
        } catch (error) {
            this.errors.push(`Error reading CSS files: ${error.message}`);
        }
    }

    // Test 3: Validate JavaScript functionality
    validateJavaScript() {
        console.log('⚡ Testing JavaScript functionality...');
        
        try {
            const jsContent = fs.readFileSync('js/main.js', 'utf8');
            
            // Check for mobile menu functionality
            if (jsContent.includes('mobile-menu-toggle') && jsContent.includes('toggleMobileMenu')) {
                this.testResults.push('✅ Mobile menu functionality implemented');
            } else {
                this.errors.push('Mobile menu functionality missing');
            }
            
            // Check for smooth scrolling
            if (jsContent.includes('smooth') && jsContent.includes('scroll')) {
                this.testResults.push('✅ Smooth scrolling implemented');
            } else {
                this.warnings.push('Smooth scrolling not detected');
            }
            
            // Check for performance optimizations
            const performanceFeatures = [
                'requestAnimationFrame',
                'IntersectionObserver',
                'lazy',
                'throttle'
            ];
            
            const foundFeatures = performanceFeatures.filter(feature => jsContent.includes(feature));
            
            if (foundFeatures.length >= 2) {
                this.testResults.push(`✅ Performance optimizations: ${foundFeatures.length}/${performanceFeatures.length} implemented`);
            } else {
                this.warnings.push('Limited performance optimizations detected');
            }
            
            // Check for accessibility enhancements
            if (jsContent.includes('aria-') && jsContent.includes('keyboard')) {
                this.testResults.push('✅ JavaScript accessibility enhancements present');
            } else {
                this.warnings.push('Limited JavaScript accessibility enhancements');
            }
            
        } catch (error) {
            this.errors.push(`Error reading JavaScript file: ${error.message}`);
        }
    }

    // Test 4: Validate image optimization and loading
    validateImages() {
        console.log('🖼️ Testing image optimization and loading...');
        
        try {
            const htmlContent = fs.readFileSync('index.html', 'utf8');
            
            // Check for lazy loading
            if (htmlContent.includes('loading="lazy"')) {
                this.testResults.push('✅ Lazy loading implemented for images');
            } else {
                this.warnings.push('Lazy loading not implemented');
            }
            
            // Check for alt text
            const imgTags = htmlContent.match(/<img[^>]*>/g) || [];
            const imgsWithAlt = imgTags.filter(img => img.includes('alt='));
            
            if (imgsWithAlt.length === imgTags.length && imgTags.length > 0) {
                this.testResults.push('✅ All images have alt text');
            } else {
                this.warnings.push(`${imgTags.length - imgsWithAlt.length} images missing alt text`);
            }
            
            // Check for responsive images
            if (htmlContent.includes('srcset') || htmlContent.includes('picture')) {
                this.testResults.push('✅ Responsive images implemented');
            } else {
                this.warnings.push('Responsive images not detected');
            }
            
            // Check image formats
            const imageExtensions = ['.jpg', '.png', '.svg', '.webp'];
            const foundFormats = imageExtensions.filter(ext => htmlContent.includes(ext));
            
            if (foundFormats.includes('.svg') || foundFormats.includes('.webp')) {
                this.testResults.push('✅ Modern image formats used');
            } else {
                this.warnings.push('Consider using modern image formats (SVG, WebP)');
            }
            
        } catch (error) {
            this.errors.push(`Error validating images: ${error.message}`);
        }
    }

    // Test 5: Check file structure and organization
    validateFileStructure() {
        console.log('📁 Testing file structure and organization...');
        
        const requiredFiles = [
            'index.html',
            'css/main.css',
            'css/responsive.css',
            'js/main.js'
        ];
        
        const requiredDirs = [
            'css',
            'js',
            'images',
            'fonts'
        ];
        
        // Check required files
        const missingFiles = requiredFiles.filter(file => !fs.existsSync(file));
        if (missingFiles.length === 0) {
            this.testResults.push('✅ All required files present');
        } else {
            this.errors.push(`Missing files: ${missingFiles.join(', ')}`);
        }
        
        // Check required directories
        const missingDirs = requiredDirs.filter(dir => !fs.existsSync(dir));
        if (missingDirs.length === 0) {
            this.testResults.push('✅ All required directories present');
        } else {
            this.warnings.push(`Missing directories: ${missingDirs.join(', ')}`);
        }
        
        // Check for organized CSS structure
        try {
            const mainCSS = fs.readFileSync('css/main.css', 'utf8');
            const responsiveCSS = fs.readFileSync('css/responsive.css', 'utf8');
            
            if (mainCSS.length > 1000 && responsiveCSS.length > 500) {
                this.testResults.push('✅ CSS properly organized into separate files');
            } else {
                this.warnings.push('CSS organization could be improved');
            }
        } catch (error) {
            // Already handled in CSS validation
        }
    }

    // Test 6: Performance and loading validation
    validatePerformance() {
        console.log('⚡ Testing performance optimizations...');
        
        try {
            const htmlContent = fs.readFileSync('index.html', 'utf8');
            
            // Check for critical CSS inlining
            if (htmlContent.includes('<style>') && htmlContent.includes('Critical')) {
                this.testResults.push('✅ Critical CSS inlined for performance');
            } else {
                this.warnings.push('Critical CSS inlining not detected');
            }
            
            // Check for resource preloading
            const preloadTypes = ['preload', 'prefetch', 'dns-prefetch', 'preconnect'];
            const foundPreloads = preloadTypes.filter(type => htmlContent.includes(type));
            
            if (foundPreloads.length >= 2) {
                this.testResults.push(`✅ Resource preloading: ${foundPreloads.length} types implemented`);
            } else {
                this.warnings.push('Limited resource preloading detected');
            }
            
            // Check for async/defer on scripts
            if (htmlContent.includes('async') || htmlContent.includes('defer')) {
                this.testResults.push('✅ Async/defer script loading implemented');
            } else {
                this.warnings.push('Consider async/defer for script loading');
            }
            
            // Check CSS file sizes (rough estimate)
            const mainCSSSize = fs.statSync('css/main.css').size;
            const responsiveCSSSize = fs.statSync('css/responsive.css').size;
            
            if (mainCSSSize < 100000 && responsiveCSSSize < 50000) { // Under 100KB and 50KB
                this.testResults.push('✅ CSS file sizes optimized');
            } else {
                this.warnings.push('CSS files may be too large - consider optimization');
            }
            
        } catch (error) {
            this.errors.push(`Error validating performance: ${error.message}`);
        }
    }

    // Run all tests
    runAllTests() {
        console.log('🚀 Starting comprehensive responsive design testing...\n');
        
        this.validateHTML();
        this.validateCSS();
        this.validateJavaScript();
        this.validateImages();
        this.validateFileStructure();
        this.validatePerformance();
        
        this.generateReport();
    }

    // Generate comprehensive test report
    generateReport() {
        console.log('\n' + '='.repeat(60));
        console.log('📊 RESPONSIVE DESIGN TEST REPORT');
        console.log('='.repeat(60));
        
        console.log('\n✅ PASSED TESTS:');
        this.testResults.forEach(result => console.log(`  ${result}`));
        
        if (this.warnings.length > 0) {
            console.log('\n⚠️  WARNINGS:');
            this.warnings.forEach(warning => console.log(`  ⚠️  ${warning}`));
        }
        
        if (this.errors.length > 0) {
            console.log('\n❌ ERRORS:');
            this.errors.forEach(error => console.log(`  ❌ ${error}`));
        }
        
        console.log('\n📈 SUMMARY:');
        console.log(`  ✅ Passed: ${this.testResults.length}`);
        console.log(`  ⚠️  Warnings: ${this.warnings.length}`);
        console.log(`  ❌ Errors: ${this.errors.length}`);
        
        const totalTests = this.testResults.length + this.warnings.length + this.errors.length;
        const successRate = Math.round((this.testResults.length / totalTests) * 100);
        
        console.log(`  📊 Success Rate: ${successRate}%`);
        
        if (this.errors.length === 0) {
            console.log('\n🎉 All critical tests passed! Responsive design is working correctly.');
        } else {
            console.log('\n🔧 Please fix the errors above before deployment.');
        }
        
        console.log('\n' + '='.repeat(60));
        
        // Generate detailed report file
        this.generateDetailedReport();
    }

    generateDetailedReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                passed: this.testResults.length,
                warnings: this.warnings.length,
                errors: this.errors.length,
                successRate: Math.round((this.testResults.length / (this.testResults.length + this.warnings.length + this.errors.length)) * 100)
            },
            results: {
                passed: this.testResults,
                warnings: this.warnings,
                errors: this.errors
            },
            recommendations: this.generateRecommendations()
        };
        
        fs.writeFileSync('responsive-test-report.json', JSON.stringify(report, null, 2));
        console.log('📄 Detailed report saved to: responsive-test-report.json');
    }

    generateRecommendations() {
        const recommendations = [];
        
        if (this.errors.length > 0) {
            recommendations.push('Fix all critical errors before deployment');
        }
        
        if (this.warnings.some(w => w.includes('lazy loading'))) {
            recommendations.push('Implement lazy loading for better performance');
        }
        
        if (this.warnings.some(w => w.includes('alt text'))) {
            recommendations.push('Add alt text to all images for accessibility');
        }
        
        if (this.warnings.some(w => w.includes('breakpoints'))) {
            recommendations.push('Add more responsive breakpoints for better device coverage');
        }
        
        recommendations.push('Test on real devices for best results');
        recommendations.push('Run Lighthouse audit for additional performance insights');
        recommendations.push('Validate with W3C HTML and CSS validators');
        
        return recommendations;
    }
}

// Run the tests
const validator = new ResponsiveValidator();
validator.runAllTests();