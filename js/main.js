/**
 * GD Ex Machina - Main JavaScript
 * Handles navigation, carousels, and contact form
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCarousels();
    initContactForm();
    initFooterYear();
    initReviewSystem();
});

/**
 * Mobile navigation with hamburger menu
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');

    if (!navToggle || !mainNav) return;

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        mainNav.classList.toggle('open');
        document.body.style.overflow = mainNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when clicking a link (mobile)
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mainNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mainNav.classList.contains('open')) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}

/**
 * Image carousel with arrows and dots
 */
function initCarousels() {
    const carousels = document.querySelectorAll('[data-carousel]');
    carousels.forEach(initCarousel);
}

function initCarousel(carouselEl) {
    const track = carouselEl.querySelector('.carousel-track');
    const slides = carouselEl.querySelectorAll('.carousel-slide');
    const prevBtn = carouselEl.querySelector('.carousel-prev');
    const nextBtn = carouselEl.querySelector('.carousel-next');
    const dotsContainer = carouselEl.querySelector('.carousel-dots');

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    const totalSlides = slides.length;

    // Create dots
    if (dotsContainer) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.setAttribute('data-index', i);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    const dots = dotsContainer ? dotsContainer.querySelectorAll('button') : [];

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        slides.forEach((slide, i) => {
            slide.classList.toggle('current', i === currentIndex);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = (index + totalSlides) % totalSlides;
        updateCarousel();
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
    }

    // Initial state
    updateCarousel();
}

/**
 * Contact form validation and success handling
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (!form) return;

    const fields = {
        name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
        email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
        message: { input: document.getElementById('message'), error: document.getElementById('messageError') }
    };

    function clearErrors() {
        Object.values(fields).forEach(({ input, error }) => {
            if (input) input.classList.remove('error');
            if (error) error.textContent = '';
        });
    }

    function setError(fieldName, message) {
        const field = fields[fieldName];
        if (field?.input) field.input.classList.add('error');
        if (field?.error) field.error.textContent = message;
    }

    function validate() {
        clearErrors();
        let isValid = true;

        const name = fields.name.input?.value.trim();
        if (!name) {
            setError('name', 'Please enter your name.');
            isValid = false;
        }

        const email = fields.email.input?.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            setError('email', 'Please enter your email.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            setError('email', 'Please enter a valid email address.');
            isValid = false;
        }

        const message = fields.message.input?.value.trim();
        if (!message) {
            setError('message', 'Please enter your message.');
            isValid = false;
        }

        return isValid;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validate()) return;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn?.textContent;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }

        try {
            const formData = new FormData(form);
            // Use Formsubmit's AJAX endpoint to avoid redirects/CORS issues
            const ajaxEndpoint = form.action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/');
            const response = await fetch(ajaxEndpoint, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                form.hidden = true;
                if (formSuccess) formSuccess.hidden = false;
                form.reset();
                clearErrors();
            } else {
                const data = await response.json();
                setError('message', data.error || 'Something went wrong. Please try again or email us directly.');
            }
        } catch (err) {
            // Fallback: traditional form submit (works when fetch is blocked, e.g. from file://)
            form.submit();
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText || 'Send Message';
            }
        }
    });
}

/**
 * Set current year in footer
 */
function initFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/**
 * Review system with localStorage persistence
 */
function initReviewSystem() {
    const reviewForm = document.getElementById('reviewForm');
    const reviewsList = document.getElementById('reviewsList');
    
    if (!reviewForm || !reviewsList) return;

    // Load existing reviews on page load
    loadReviews();

    // Handle form submission
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const reviewText = document.getElementById('reviewText').value.trim();
        const reviewerName = document.getElementById('reviewerName').value.trim();
        
        if (!reviewText) {
            alert('Please enter a review before submitting.');
            return;
        }
        
        // Create review object
        const review = {
            id: Date.now(),
            text: reviewText,
            name: reviewerName || 'Anonymous',
            date: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })
        };
        
        // Save to localStorage
        saveReview(review);
        
        // Add to display
        addReviewToDisplay(review);
        
        // Reset form
        reviewForm.reset();
        
        // Show success feedback
        showReviewSuccess();
    });
}

/**
 * Load reviews from localStorage and display them
 */
function loadReviews() {
    const reviews = getReviewsFromStorage();
    const reviewsList = document.getElementById('reviewsList');
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p class="no-reviews">No reviews yet</p>';
        return;
    }
    
    reviewsList.innerHTML = '';
    reviews.forEach(review => addReviewToDisplay(review));
}

/**
 * Get reviews from localStorage
 */
function getReviewsFromStorage() {
    try {
        const stored = localStorage.getItem('gdExMachinaReviews');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error loading reviews:', error);
        return [];
    }
}

/**
 * Save review to localStorage
 */
function saveReview(review) {
    try {
        const reviews = getReviewsFromStorage();
        reviews.unshift(review); // Add to beginning (newest first)
        
        // Keep only last 50 reviews to prevent storage issues
        if (reviews.length > 50) {
            reviews.splice(50);
        }
        
        localStorage.setItem('gdExMachinaReviews', JSON.stringify(reviews));
    } catch (error) {
        console.error('Error saving review:', error);
        alert('There was an error saving your review. Please try again.');
    }
}

/**
 * Add a review to the display
 */
function addReviewToDisplay(review) {
    const reviewsList = document.getElementById('reviewsList');
    
    // Remove "No reviews yet" message if it exists
    const noReviewsMsg = reviewsList.querySelector('.no-reviews');
    if (noReviewsMsg) {
        noReviewsMsg.remove();
    }
    
    // Create review element
    const reviewElement = document.createElement('div');
    reviewElement.className = 'review-item';
    reviewElement.innerHTML = `
        <div class="review-header">
            <span class="reviewer-name">${escapeHtml(review.name)}</span>
            <span class="review-date">${review.date}</span>
        </div>
        <p class="review-text">${escapeHtml(review.text)}</p>
    `;
    
    // Add to beginning of list (newest first)
    reviewsList.insertBefore(reviewElement, reviewsList.firstChild);
}

/**
 * Show success feedback after review submission
 */
function showReviewSuccess() {
    const successMessage = document.createElement('div');
    successMessage.className = 'review-success';
    successMessage.textContent = 'Thank you for your review!';
    successMessage.style.cssText = `
        background-color: rgba(61, 122, 101, 0.15);
        border: 2px solid var(--green-accent);
        color: var(--green-dark);
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 600;
    `;
    
    const reviewForm = document.getElementById('reviewForm');
    reviewForm.parentNode.insertBefore(successMessage, reviewForm);
    
    // Remove success message after 3 seconds
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 3000);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
