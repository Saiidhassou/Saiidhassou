# AI Presentation

A modern, interactive presentation about Artificial Intelligence built with HTML, CSS, and JavaScript.

## Features

- 🎨 Beautiful gradient design with glassmorphism effects
- 📱 Fully responsive (works on desktop, tablet, and mobile)
- ⌨️ Keyboard navigation support
- 👆 Touch/swipe support for mobile devices
- 🎯 Progress indicator and slide dots
- ✨ Smooth animations and transitions
- 🖨️ Print-friendly (all slides visible when printing)

## How to Use

### Opening the Presentation

Simply open `index.html` in any modern web browser:
- Double-click the file, or
- Right-click and select "Open with" your preferred browser, or
- Drag and drop the file into your browser window

### Navigation

**Keyboard Shortcuts:**
- `→` or `Space` or `PageDown`: Next slide
- `←` or `PageUp`: Previous slide
- `Home`: Jump to first slide
- `End`: Jump to last slide
- `F`: Toggle fullscreen mode
- `ESC`: Exit fullscreen

**Mouse/Touch:**
- Click anywhere on the slide to advance
- Click the arrow buttons at the bottom
- Click the indicator dots to jump to a specific slide
- Swipe left/right on touch devices

## Presentation Content

The presentation includes 8 slides covering:

1. **Title Slide** - Introduction to AI
2. **What is AI?** - Definition and core concepts
3. **Types of AI** - Narrow AI, General AI, and Super AI
4. **Machine Learning** - Supervised, Unsupervised, and Reinforcement Learning
5. **Applications** - Real-world use cases across industries
6. **Challenges** - Ethics, privacy, and other considerations
7. **Future of AI** - Trends and predictions
8. **Conclusion** - Final thoughts

## Customization

### Changing Colors

Edit `styles.css` and modify the gradient in the body:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding Slides

1. Add a new `<section class="slide">` in `index.html`
2. Update `data-slide` attribute with the next number
3. Add your content inside `<div class="slide-content">`

### Modifying Content

Simply edit the HTML content within each slide section in `index.html`.

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Files

- `index.html` - Main presentation structure
- `styles.css` - All styling and animations
- `presentation.js` - Interactive functionality and navigation
- `PRESENTATION_README.md` - This file

## Tips

- Use fullscreen mode (press `F`) for the best presentation experience
- The presentation works offline - no internet connection required after initial load
- All slides are optimized for 16:9 aspect ratio displays
- Content is readable and accessible with high contrast

## License

Free to use and modify for personal or commercial purposes.

---

**Enjoy your presentation! 🚀**
