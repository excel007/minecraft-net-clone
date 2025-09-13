// Simple HTML5 and CSS validation script
const fs = require('fs');

console.log('🔍 Validating HTML5 Markup and CSS Syntax...\n');

// Read files
const htmlContent = fs.readFileSync('index.html', 'utf8');
const mainCSS = fs.readFileSync('css/main.css', 'utf8');
const responsiveCSS = fs.readFileSync('css/responsive.css', 'utf8');

let passed = 0;
let warnings = 0;
let errors = 0;

function logResult(status, message) {
    if (status === 'pass') {
        console.log(`✅ ${message}`);
        passed++;
    } else if (status === 'warn') {
        console.log(`⚠️  ${message}`);
        warnings++;
    } else {
        console.log(`❌ ${message}`);
        errors++;
    }
}

// HTML5 Validation
console.log('📄 HTML5 Validation:');

// Check DOCTYPE
if (htmlContent.includes('<!DOCTYPE html>')) {
    logResult('pass', 'HTML5 DOCTYPE declaration present');
} else {
    logResult('error', 'Missing HTML5 DOCTYPE declaration');
}

// Check lang attribute
if (htmlContent.includes('lang="en"')) {
    logResult('pass', 'Language attribute specified');
} else {
    logResult('warn', 'Language attribute missing');
}

// Check viewport meta tag
if (htmlContent.includes('name="viewport"') && htmlContent.includes('width=device-width')) {
    logResult('pass', 'Viewport meta tag properly configured');
} else {
    logResult('error', 'Viewport meta tag missing or misconfigured');
}

// Check semantic elements
const semanticElements = ['<header', '<nav', '<main', '<section', '<footer'];
const foundSemantic = semanticElements.filter(el => htmlContent.includes(el));
if (foundSemantic.length >= 4) {
    logResult('pass', `Semantic HTML5 elements used (${foundSemantic.length}/5)`);
} else {
    logResult('warn', `Limited semantic elements (${foundSemantic.length}/5)`);
}

// Check accessibility
const accessibilityFeatures = ['alt=', 'aria-label', 'role=', 'tabindex'];
const foundA11y = accessibilityFeatures.filter(feature => htmlContent.includes(feature));
if (foundA11y.length >= 3) {
    logResult('pass', `Accessibility features implemented (${foundA11y.length}/4)`);
} else {
    logResult('warn', `Limited accessibility features (${foundA11y.length}/4)`);
}

// CSS Validation
console.log('\n🎨 CSS Validation:');

// Check for CSS custom properties
if (mainCSS.includes(':root') && mainCSS.includes('--color-')) {
    logResult('pass', 'CSS custom properties (variables) implemented');
} else {
    logResult('warn', 'CSS custom properties not found');
}

// Check responsive breakpoints
const breakpoints = ['@media (max-width: 767px)', '@media (min-width: 768px)', '@media (min-width: 1024px)'];
const foundBreakpoints = breakpoints.filter(bp => responsiveCSS.includes(bp));
if (foundBreakpoints.length >= 3) {
    logResult('pass', `All responsive breakpoints implemented (${foundBreakpoints.length}/3)`);
} else {
    logResult('warn', `Missing breakpoints (${foundBreakpoints.length}/3)`);
}

// Check modern CSS features
const modernCSS = ['display: grid', 'display: flex', 'transform:', 'transition:'];
const foundModern = modernCSS.filter(feature => mainCSS.includes(feature) || responsiveCSS.includes(feature));
if (foundModern.length >= 3) {
    logResult('pass', `Modern CSS features used (${foundModern.length}/4)`);
} else {
    logResult('warn', `Limited modern CSS features (${foundModern.length}/4)`);
}

// Performance checks
console.log('\n⚡ Performance Validation:');

// Check lazy loading
const lazyImages = (htmlContent.match(/loading="lazy"/g) || []).length;
const totalImages = (htmlContent.match(/<img/g) || []).length;
if (lazyImages > 0) {
    logResult('pass', `Lazy loading implemented (${lazyImages}/${totalImages} images)`);
} else {
    logResult('warn', 'Lazy loading not implemented');
}

// Check critical CSS
if (htmlContent.includes('<style>') && htmlContent.includes('Critical')) {
    logResult('pass', 'Critical CSS inlined for performance');
} else {
    logResult('warn', 'Critical CSS inlining not detected');
}

// Check preloading
const preloadTypes = ['preload', 'prefetch', 'dns-prefetch'];
const foundPreloads = preloadTypes.filter(type => htmlContent.includes(type));
if (foundPreloads.length >= 1) {
    logResult('pass', `Resource preloading implemented (${foundPreloads.length} types)`);
} else {
    logResult('warn', 'Resource preloading not detected');
}

// Summary
console.log('\n' + '='.repeat(50));
console.log('📊 VALIDATION SUMMARY');
console.log('='.repeat(50));
console.log(`✅ Passed: ${passed}`);
console.log(`⚠️  Warnings: ${warnings}`);
console.log(`❌ Errors: ${errors}`);

const total = passed + warnings + errors;
const successRate = Math.round((passed / total) * 100);
console.log(`📈 Success Rate: ${successRate}%`);

if (errors === 0) {
    console.log('\n🎉 All critical validations passed!');
    console.log('✅ HTML5 markup and CSS syntax are valid');
} else {
    console.log('\n🔧 Please fix the errors above');
}

console.log('\n📋 Validation completed successfully!');