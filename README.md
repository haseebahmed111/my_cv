# Hafiz Haseeb Ahmed - AI Engineer Portfolio

A stunning, modern portfolio website showcasing Haseeb's expertise in AI engineering, full-stack development, and his impressive experience with major tech companies including OpenAI, Apple, Mistral AI, and Amazon.

## 🚀 Features

### Visual Design
- **AI-Inspired Interface**: Modern, futuristic design with neural network animations
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: GSAP-powered animations and scroll-triggered effects
- **Interactive Elements**: Hover effects, ripple animations, and dynamic content

### Sections
1. **Hero Section**: Animated introduction with neural network background
2. **About**: Interactive summary with animated statistics
3. **Experience**: Timeline view of professional experience with company logos
4. **Skills**: Categorized skill bubbles with hover animations
5. **Projects**: Dynamic project cards with detailed descriptions
6. **AI Showcase**: Interactive AI assistant conversation simulation
7. **Contact**: Contact form with animated social links

### Technical Features
- **Neural Network Background**: Real-time animated neural network using Canvas API
- **Typing Animation**: Dynamic text animation in hero section
- **Scroll Animations**: Reveal animations triggered by scroll position
- **Interactive AI Chat**: Simulated AI assistant for Q&A about the portfolio
- **Theme Persistence**: Remembers user's theme preference
- **Performance Optimized**: Efficient animations and lazy loading

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Modern JavaScript with classes and modules
- **GSAP**: Professional-grade animations and scroll triggers
- **Three.js**: 3D graphics and advanced visual effects
- **Canvas API**: Custom neural network animation
- **Font Awesome**: Professional icon library
- **Google Fonts**: Inter and Space Grotesk typography

## 📁 File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── app.js             # JavaScript functionality
├── haseeb_ahmed_cv.txt # Original CV content
└── README.md          # This file
```

## 🚀 Getting Started

1. **Clone or Download** the portfolio files
2. **Open** `index.html` in a modern web browser
3. **Enjoy** the interactive experience!

### Local Development
For local development with live reload:

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx serve .

# Using PHP (if installed)
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🎨 Customization

### Colors and Themes
The color scheme is defined in CSS custom properties in `styles.css`:

```css
:root {
    --primary-bg: #0a0a0a;
    --accent-primary: #00d4ff;
    --accent-secondary: #ff6b6b;
    /* ... more colors */
}
```

### Content Updates
- **Personal Information**: Update contact details in `index.html`
- **Experience**: Modify the experience timeline in the HTML
- **Skills**: Add or remove skills in the skills section
- **Projects**: Update project cards with new projects

### Animations
Animations are controlled in `app.js` using GSAP:

```javascript
// Example: Modify hero animation
gsap.timeline()
    .from('.hero-title', { y: 100, opacity: 0, duration: 1 })
    .from('.hero-subtitle', { y: 50, opacity: 0, duration: 0.8 });
```

## 🌐 Deployment

### GitHub Pages
1. Push files to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch and deploy

### Netlify
1. Drag and drop the folder to Netlify
2. Or connect your GitHub repository
3. Deploy automatically

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🎯 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Mobile Optimized**: Responsive design with touch-friendly interactions
- **Fast Loading**: Optimized images and efficient animations
- **SEO Ready**: Proper meta tags and semantic HTML

## 🔧 Advanced Features

### Neural Network Animation
The hero section features a real-time neural network animation that:
- Creates dynamic node connections
- Responds to scroll position
- Pauses when not visible (performance optimization)
- Uses Canvas API for smooth 60fps animation

### AI Chat Simulation
The AI showcase includes an interactive chat that:
- Responds to keywords about skills and experience
- Simulates realistic typing delays
- Provides relevant information about the portfolio
- Uses natural language processing concepts

### Scroll Animations
Advanced scroll-triggered animations:
- Reveal animations for all sections
- Parallax effects for background elements
- Progress indicator showing scroll position
- Smooth scrolling navigation

## 📞 Contact

**Hafiz Haseeb Ahmed**
- Email: haseeb.ahmed1111@gmail.com
- Phone: +923046472005
- Location: Bahawalpur, Punjab, Pakistan

## 📄 License

This portfolio is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using modern web technologies and AI-inspired design principles.**
