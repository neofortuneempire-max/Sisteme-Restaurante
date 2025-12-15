// ============================================
// 🎬 RESTAURANTEPRO - Landing Page Scripts
// Criado por Rafael Gouvêia
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initCountdown();
    initSmoothScroll();
    initModuleHover();
    initFAQ();
    initScrollAnimations();
    initNavbarScroll();
});

// ============================================
// ⏰ COUNTDOWN TIMER
// ============================================

function initCountdown() {
    const now = new Date();
    const endTime = new Date();
    endTime.setHours(23, 59, 59, 999);

    function updateCountdown() {
        const currentTime = new Date();
        const diff = endTime - currentTime;

        if (diff <= 0) {
            endTime.setDate(endTime.getDate() + 1);
            return;
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        const countdownEl = document.getElementById('countdown');
        const finalCountdownEl = document.getElementById('final-countdown');

        if (countdownEl) countdownEl.textContent = timeString;
        if (finalCountdownEl) finalCountdownEl.textContent = timeString;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ============================================
// 🔗 SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// 🖱️ MODULE HOVER EFFECTS
// ============================================

function initModuleHover() {
    const modules = document.querySelectorAll('.module');

    modules.forEach(module => {
        module.addEventListener('mouseenter', function() {
            modules.forEach(m => m.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const pricingCards = document.querySelectorAll('.pricing-card');

    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-10px)';
                this.style.boxShadow = '0 20px 40px rgba(255, 107, 53, 0.3)';
            }
        });

        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '';
            }
        });
    });
}

// ============================================
// ❓ FAQ ACCORDION
// ============================================

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');

        if (answer) {
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease, padding 0.3s ease';
            answer.style.padding = '0 25px 0 70px';
        }

        if (question) {
            question.addEventListener('click', function() {
                const isOpen = item.classList.contains('active');

                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-icon');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = '0';
                            otherAnswer.style.paddingBottom = '0';
                        }
                        if (otherIcon) otherIcon.textContent = '+';
                    }
                });

                if (isOpen) {
                    item.classList.remove('active');
                    if (answer) {
                        answer.style.maxHeight = '0';
                        answer.style.paddingBottom = '0';
                    }
                    if (icon) icon.textContent = '+';
                } else {
                    item.classList.add('active');
                    if (answer) {
                        answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
                        answer.style.paddingBottom = '25px';
                    }
                    if (icon) icon.textContent = '−';
                }
            });
        }
    });
}

// ============================================
// 📜 SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                if (entry.target.classList.contains('stat-number') ||
                    entry.target.classList.contains('trust-number') ||
                    entry.target.classList.contains('conc-value')) {
                    animateNumber(entry.target);
                }
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll(
        '.pain-card, .wikihow-step, .module, .testimonial-card, .pricing-card, .faq-item, .stat-number, .trust-number, .conc-value'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

function animateNumber(element) {
    const text = element.textContent;
    const match = text.match(/(\d+)/);

    if (match) {
        const target = parseInt(match[1]);
        const suffix = text.replace(/\d+/, '').replace(/^[\d,]+/, '');
        const prefix = text.split(/\d+/)[0];
        let current = 0;
        const increment = target / 40;
        const duration = 1200;
        const stepTime = duration / 40;

        element.textContent = prefix + '0' + suffix;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = prefix + Math.floor(current) + suffix;
        }, stepTime);
    }
}

// ============================================
// 🔝 NAVBAR SCROLL EFFECT
// ============================================

function initNavbarScroll() {
    const urgencyBar = document.querySelector('.urgency-bar');

    if (urgencyBar) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                urgencyBar.style.transform = 'translateY(-100%)';
                urgencyBar.style.transition = 'transform 0.3s ease';
            } else {
                urgencyBar.style.transform = 'translateY(0)';
            }
        });
    }
}

// ============================================
// 🎯 CTA TRACKING
// ============================================

document.querySelectorAll('.btn-primary, .plan-cta').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const buttonText = this.textContent.trim();
        console.log(`CTA Clicked: ${buttonText}`);

        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                'event_category': 'CTA',
                'event_label': buttonText
            });
        }
    });
});

// ============================================
// 📱 MOBILE MENU
// ============================================

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
}

// ============================================
// 🎨 VISUAL EFFECTS
// ============================================

document.querySelectorAll('.mockup-screen').forEach(screen => {
    screen.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        this.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    screen.addEventListener('mouseleave', function() {
        this.style.transform = 'rotateX(0) rotateY(0)';
    });
});

// ============================================
// ⚡ LAZY LOAD IMAGES
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
});

// ============================================
// 🚀 CONSOLE MESSAGE
// ============================================

console.log('%c🍽️ RestaurantePRO', 'font-size: 24px; font-weight: bold; color: #FF6B35;');
console.log('%cCriado por Rafael Gouvêia', 'font-size: 14px; color: #888;');
console.log('%cLanding Page carregada com sucesso!', 'font-size: 12px; color: #00C853;');