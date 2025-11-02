// Presentation Controller
class PresentationController {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.slideIndicator = document.getElementById('slideIndicator');
        this.progressFill = document.getElementById('progressFill');
        
        this.init();
    }
    
    init() {
        this.createIndicators();
        this.updateUI();
        this.attachEventListeners();
        this.showSlide(0);
    }
    
    createIndicators() {
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('indicator-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(i));
            this.slideIndicator.appendChild(dot);
        }
    }
    
    attachEventListeners() {
        // Button clicks
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowRight':
                case ' ':
                case 'PageDown':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'ArrowLeft':
                case 'PageUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
                case 'Escape':
                    this.exitFullscreen();
                    break;
            }
        });
        
        // Click on slide to advance (except on buttons)
        this.slides.forEach(slide => {
            slide.addEventListener('click', (e) => {
                if (!e.target.closest('.controls') && !e.target.closest('button')) {
                    this.nextSlide();
                }
            });
        });
        
        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.previousSlide();
            }
        }
    }
    
    showSlide(index) {
        // Remove active class from all slides
        this.slides.forEach((slide, i) => {
            slide.classList.remove('active', 'prev');
            if (i < index) {
                slide.classList.add('prev');
            }
        });
        
        // Add active class to current slide
        this.slides[index].classList.add('active');
        
        // Update current slide index
        this.currentSlide = index;
        
        // Update UI
        this.updateUI();
        
        // Trigger animation for slide content
        this.animateSlideContent(index);
    }
    
    animateSlideContent(index) {
        const slide = this.slides[index];
        const content = slide.querySelector('.slide-content');
        
        // Reset animation
        content.style.animation = 'none';
        setTimeout(() => {
            content.style.animation = 'fadeInUp 0.8s ease-out';
        }, 10);
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.showSlide(this.currentSlide + 1);
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 0) {
            this.showSlide(this.currentSlide - 1);
        }
    }
    
    goToSlide(index) {
        if (index >= 0 && index < this.totalSlides) {
            this.showSlide(index);
        }
    }
    
    updateUI() {
        // Update navigation buttons
        this.prevBtn.disabled = this.currentSlide === 0;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
        
        // Update indicators
        const dots = this.slideIndicator.querySelectorAll('.indicator-dot');
        dots.forEach((dot, i) => {
            if (i === this.currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        
        // Update progress bar
        const progress = ((this.currentSlide + 1) / this.totalSlides) * 100;
        this.progressFill.style.width = `${progress}%`;
    }
    
    exitFullscreen() {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
    }
}

// Utility: Enter fullscreen mode
function enterFullscreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
    }
}

// Add fullscreen button functionality (optional)
document.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
            enterFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
});

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new PresentationController();
    
    // Add welcome message to console
    console.log('%c🎯 AI Presentation Loaded Successfully!', 'color: #667eea; font-size: 16px; font-weight: bold;');
    console.log('%cKeyboard Shortcuts:', 'color: #764ba2; font-size: 14px; font-weight: bold;');
    console.log('→ / Space / PageDown: Next slide');
    console.log('← / PageUp: Previous slide');
    console.log('Home: First slide');
    console.log('End: Last slide');
    console.log('F: Toggle fullscreen');
    console.log('ESC: Exit fullscreen');
});

// Prevent context menu on right-click (optional, for presentation mode)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Add smooth scrolling behavior for any internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Performance optimization: Preload next slide images/content
function preloadNextSlide(currentIndex, slides) {
    if (currentIndex < slides.length - 1) {
        const nextSlide = slides[currentIndex + 1];
        const images = nextSlide.querySelectorAll('img');
        images.forEach(img => {
            if (!img.complete) {
                const preloadImg = new Image();
                preloadImg.src = img.src;
            }
        });
    }
}

// Add visibility change handler to pause/resume animations
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when tab becomes visible
        document.body.style.animationPlayState = 'running';
    }
});

// Add print styles handler
window.addEventListener('beforeprint', () => {
    // Show all slides for printing
    document.querySelectorAll('.slide').forEach(slide => {
        slide.style.position = 'relative';
        slide.style.opacity = '1';
        slide.style.transform = 'none';
        slide.style.pageBreakAfter = 'always';
    });
});

window.addEventListener('afterprint', () => {
    // Restore presentation mode
    location.reload();
});
