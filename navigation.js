// Presentation Navigation System
let currentSlide = 0;
const totalSlides = slidesData.length;

// Initialize presentation
function initPresentation() {
    const container = document.getElementById('presentation-container');
    const dotsContainer = document.getElementById('slideDots');
    
    // Create slides
    slidesData.forEach((slideHTML, index) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = 'slide';
        slideDiv.id = `slide-${index}`;
        slideDiv.innerHTML = slideHTML;
        container.appendChild(slideDiv);
        
        // Create dot indicator
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });
    
    // Set total slides counter
    document.getElementById('totalSlides').textContent = totalSlides;
    
    // Show first slide
    showSlide(0);
    
    // Setup event listeners
    setupEventListeners();
    
    // Add fullscreen button
    addFullscreenButton();
    
    // Add keyboard shortcuts hint
    addShortcutsHint();
}

// Show specific slide
function showSlide(index) {
    // Hide all slides
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Show current slide
    const currentSlideEl = document.getElementById(`slide-${index}`);
    if (currentSlideEl) {
        currentSlideEl.classList.add('active');
    }
    
    // Update current slide
    currentSlide = index;
    document.getElementById('currentSlide').textContent = currentSlide + 1;
    
    // Update progress bar
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
    
    // Update dots
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
    
    // Update button states
    updateButtons();
}

// Update navigation button states
function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
}

// Navigate to next slide
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        showSlide(currentSlide + 1);
    }
}

// Navigate to previous slide
function prevSlide() {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
}

// Go to specific slide
function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
        showSlide(index);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Button clicks
    document.getElementById('prevBtn').addEventListener('click', prevSlide);
    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'ArrowRight':
            case ' ':  // Space
            case 'PageDown':
                e.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
            case 'PageUp':
                e.preventDefault();
                prevSlide();
                break;
            case 'Home':
                e.preventDefault();
                goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                goToSlide(totalSlides - 1);
                break;
            case 'f':
            case 'F':
                toggleFullscreen();
                break;
        }
    });
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            nextSlide();
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            prevSlide();
        }
    }
}

// Add fullscreen button
function addFullscreenButton() {
    const button = document.createElement('button');
    button.className = 'fullscreen-btn';
    button.innerHTML = '<i class="fas fa-expand"></i>';
    button.title = 'Toggle Fullscreen (F)';
    button.onclick = toggleFullscreen;
    document.body.appendChild(button);
}

// Toggle fullscreen
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Add keyboard shortcuts hint
function addShortcutsHint() {
    const hint = document.createElement('div');
    hint.className = 'shortcuts-hint';
    hint.innerHTML = `
        <div style="font-weight: 600; margin-bottom: 5px;">Keyboard Shortcuts:</div>
        <div><kbd>←</kbd> <kbd>→</kbd> Navigate</div>
        <div><kbd>F</kbd> Fullscreen</div>
        <div><kbd>Home</kbd> <kbd>End</kbd> First/Last slide</div>
    `;
    document.body.appendChild(hint);
    
    // Show hint on first load
    setTimeout(() => {
        hint.classList.add('show');
        setTimeout(() => {
            hint.classList.remove('show');
        }, 4000);
    }, 1000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initPresentation);
