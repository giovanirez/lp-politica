// Landing Page - Interactive Effects & Animations
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎯 Landing Page Carregada - Modo Analítico Ativado');

    // ============================================
    // 1. PARTICLES.JS CONFIGURATION
    // ============================================
    if (window.particlesJS) {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ['#457b9d', '#e63946']
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#457b9d',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1.5,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }

    // ============================================
    // 2. SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // 3. SCROLL REVEAL ANIMATION
    // ============================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };
    
    // Initial check
    revealOnScroll();
    
    // Check on scroll with throttle
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(() => {
            revealOnScroll();
        });
    });

    // ============================================
    // 4. PARALLAX EFFECT FOR IMAGES
    // ============================================
    const parallaxImages = document.querySelectorAll('.parallax-image');
    
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        parallaxImages.forEach(img => {
            const depth = 20;
            const moveX = (mouseX - 0.5) * depth;
            const moveY = (mouseY - 0.5) * depth;
            
            img.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });

    // ============================================
    // 5. STAGGERED LIST ANIMATION TRIGGER
    // ============================================
    const staggerLists = document.querySelectorAll('.stagger-fade');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                const items = entry.target.querySelectorAll('.list-item-fade');
                
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 100);
                });
                
                staggerObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    staggerLists.forEach(list => {
        staggerObserver.observe(list);
    });

    // ============================================
    // 6. ENHANCED BUTTON RIPPLE EFFECT
    // ============================================
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple-effect');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // 7. DYNAMIC GLOW EFFECT ON HERO IMAGE
    // ============================================
    const heroImage = document.querySelector('.hero-image');
    const imageGlow = document.querySelector('.image-glow');
    
    if (heroImage && imageGlow) {
        heroImage.addEventListener('mousemove', (e) => {
            const rect = heroImage.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            imageGlow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(69, 123, 157, 0.8) 0%, transparent 50%)`;
        });
        
        heroImage.addEventListener('mouseleave', () => {
            imageGlow.style.background = `radial-gradient(circle, rgba(69, 123, 157, 0.6) 0%, transparent 70%)`;
        });
    }

    // ============================================
    // 8. HIGHLIGHT TEXT ANIMATION ON VIEW
    // ============================================
    const highlightTexts = document.querySelectorAll('.highlight-text');
    
    const highlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'highlightPulse 1s ease-out';
                highlightObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    highlightTexts.forEach(text => {
        highlightObserver.observe(text);
    });
    
    // Add highlight animation CSS
    const highlightStyle = document.createElement('style');
    highlightStyle.textContent = `
        @keyframes highlightPulse {
            0%, 100% { 
                text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
                transform: scale(1);
            }
            50% { 
                text-shadow: 0 0 20px rgba(230, 57, 70, 0.8);
                transform: scale(1.02);
            }
        }
    `;
    document.head.appendChild(highlightStyle);

    // ============================================
    // 9. TESTIMONIAL CARDS HOVER EFFECT
    // ============================================
    const testimonials = document.querySelectorAll('.testimonial-item');
    
    testimonials.forEach(testimonial => {
        testimonial.addEventListener('mouseenter', function() {
            this.style.borderColor = 'rgba(69, 123, 157, 0.5)';
            this.style.boxShadow = '0 10px 30px rgba(69, 123, 157, 0.5)';
        });
        
        testimonial.addEventListener('mouseleave', function() {
            this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            this.style.boxShadow = 'none';
        });
    });

    // ============================================
    // 10. PERFORMANCE OPTIMIZATION
    // ============================================
    // Lazy load images
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });

    // ============================================
    // 11. SECTION TRANSITION EFFECTS
    // ============================================
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.8s ease-out';
        sectionObserver.observe(section);
    });

    // ============================================
    // 12. CONSOLE EASTER EGG
    // ============================================
    console.log('%c🎯 Você entende o jogo.', 'color: #e63946; font-size: 20px; font-weight: bold;');
    console.log('%cA vitória começa antes da eleição.', 'color: #457b9d; font-size: 14px;');

    // ============================================
    // INITIALIZATION COMPLETE
    // ============================================
    console.log('✅ Todas as animações e efeitos carregados com sucesso');
});