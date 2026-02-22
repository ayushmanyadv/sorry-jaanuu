/*
 * ROMANTIC APOLOGY WEBPAGE - JAVASCRIPT
 * Handles all animations, interactions, and emotional responses
 */

class RomanticApology {
    constructor() {
        this.currentPage = 0;
        this.sections = document.querySelectorAll('.section');
        this.backgroundMusic = document.getElementById('background-music');
        this.musicPlaying = false;
        console.log('Found sections:', this.sections.length);
        
        // Log all section IDs for debugging
        this.sections.forEach((section, index) => {
            console.log(`Section ${index}:`, section.id);
        });
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.createFloatingHearts();
        this.createParticles();
        this.createBrokenHearts();
        
        // START MUSIC IMMEDIATELY on page load
        setTimeout(() => {
            this.startMusicImmediately();
        }, 100); // Small delay to ensure DOM is ready
        
        // Initially hide all sections except the first one
        this.sections.forEach((section, index) => {
            section.style.display = index === 0 ? 'flex' : 'none';
        });
        
        this.showSection(0);
    }

    startMusicImmediately() {
        if (this.backgroundMusic) {
            console.log('Attempting to start music immediately...');
            
            // Try to unmute and play silently
            this.backgroundMusic.muted = false;
            this.backgroundMusic.volume = 0.7;
            
            const playPromise = this.backgroundMusic.play();
            
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log('✅ Music started successfully on page load!');
                        this.musicPlaying = true;
                    })
                    .catch(error => {
                        console.log('❌ Auto-play blocked by browser:', error);
                        // Silent fallback - no prompt shown
                        console.log('Music will start on first user interaction');
                        this.setupSilentMusicActivation();
                    });
            }
        }
    }

    setupSilentMusicActivation() {
        // Setup music to start 2 seconds after first user interaction
        const activateMusicWithDelay = () => {
            console.log('User interaction detected, starting music in 2 seconds...');
            
            setTimeout(() => {
                this.backgroundMusic.play()
                    .then(() => {
                        this.musicPlaying = true;
                        console.log('✅ Music started 2 seconds after interaction!');
                    })
                    .catch(err => console.log('Play failed:', err));
            }, 2000); // 2 second delay
            
            // Remove event listeners after first activation
            document.removeEventListener('click', activateMusicWithDelay);
            document.removeEventListener('touchstart', activateMusicWithDelay);
            document.removeEventListener('keydown', activateMusicWithDelay);
        };
        
        // Attach delayed listeners
        document.addEventListener('click', activateMusicWithDelay, { once: true });
        document.addEventListener('touchstart', activateMusicWithDelay, { once: true });
        document.addEventListener('keydown', activateMusicWithDelay, { once: true });
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('continue-btn').addEventListener('click', () => {
            this.nextSection();
        });

        document.getElementById('apologize-btn').addEventListener('click', () => {
            this.nextSection();
        });

        // DEBUG buttons
        const debugBtn = document.getElementById('debug-next');
        if (debugBtn) {
            debugBtn.addEventListener('click', () => {
                this.showSection(3); // Go directly to forgiveness section
            });
        }

        const debugForgiveBtn = document.getElementById('debug-forgive');
        if (debugForgiveBtn) {
            debugForgiveBtn.addEventListener('click', () => {
                this.showSection(3); // Go directly to forgiveness section
            });
        }

        // Forgiveness buttons
        document.getElementById('yes-btn').addEventListener('click', () => {
            this.handleForgiveness('yes');
        });

        document.getElementById('no-btn').addEventListener('click', () => {
            this.handleForgiveness('no');
        });

        // Go back buttons
        const goBackBtn = document.getElementById('go-back-btn');
        if (goBackBtn) {
            goBackBtn.addEventListener('click', () => {
                this.goBackToForgiveness();
            });
        }

        // YES response go back button
        const yesGoBackBtn = document.getElementById('yes-go-back-btn');
        if (yesGoBackBtn) {
            yesGoBackBtn.addEventListener('click', () => {
                this.goBackToForgiveness();
            });
        }

        // Add playful hover effect to NO button
        const noBtn = document.getElementById('no-btn');
        noBtn.addEventListener('mouseenter', () => {
            this.playfulButtonEffect(noBtn);
        });
    }

    showSection(index) {
        console.log('Showing section:', index);
        console.log('Total sections available:', this.sections.length);
        
        // Hide all sections
        this.sections.forEach(section => {
            section.style.display = 'none';
        });
        
        // Show current section
        if (this.sections[index]) {
            this.sections[index].style.display = 'flex';
            this.currentPage = index;
            console.log('Current page set to:', index);
            
            // Scroll to top of section
            this.sections[index].scrollTo(0, 0);
            
            // Trigger section-specific animations
            this.triggerSectionAnimations(index);
        } else {
            console.log('Section not found for index:', index);
            console.log('Available sections:', this.sections.length);
            // Show all sections for debugging
            this.sections.forEach((section, i) => {
                console.log(`Section ${i}:`, section.id);
            });
        }
    }

    nextSection() {
        console.log('Current page:', this.currentPage, 'Total sections:', this.sections.length);
        console.log('Attempting to go to section:', this.currentPage + 1);
        
        if (this.currentPage < this.sections.length - 1) {
            this.showSection(this.currentPage + 1);
        } else {
            console.log('Already at last section');
        }
    }

    triggerSectionAnimations(sectionIndex) {
        switch(sectionIndex) {
            case 1: // Mistake section
                this.animateMistakes();
                break;
            case 2: // Apology section
                this.animateCryingPhoto();
                break;
        }
    }

    animateMistakes() {
        const mistakeTexts = document.querySelectorAll('.mistake-text');
        mistakeTexts.forEach((text, index) => {
            setTimeout(() => {
                this.typeText(text);
            }, index * 1000);
        });
    }

    typeText(element) {
        const fullText = element.getAttribute('data-text');
        let currentText = '';
        let index = 0;
        
        element.textContent = '';
        element.classList.add('visible');
        
        const typeInterval = setInterval(() => {
            if (index < fullText.length) {
                currentText += fullText.charAt(index);
                element.textContent = currentText;
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50);
    }

    animateCryingPhoto() {
        const photo = document.querySelector('.crying-photo-placeholder');
        if (photo) {
            photo.style.animation = 'none';
            setTimeout(() => {
                photo.style.animation = 'glow-pulse 3s ease-in-out infinite';
            }, 100);
        }
    }

    handleForgiveness(choice) {
        if (choice === 'yes') {
            this.showYesResponse();
        } else {
            this.showNoResponse();
        }
    }

    showYesResponse() {
        const overlay = document.getElementById('yes-overlay');
        overlay.classList.add('active');
        
        // Create multiple lipstick marks
        this.createLipstickMarks();
        
        // Change background to soft pink glow
        document.body.style.background = 'linear-gradient(135deg, #ffc0cb, #ffb6c1, #ffc0cb)';
        document.body.style.backgroundSize = '400% 400%';
        document.body.style.animation = 'gradientShift 4s ease infinite';
        
        // Add CSS for background animation
        if (!document.getElementById('background-animation-style')) {
            const style = document.createElement('style');
            style.id = 'background-animation-style';
            style.textContent = `
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createLipstickMarks() {
        const kissAnimation = document.getElementById('kiss-animation');
        kissAnimation.style.animation = 'kissAppear 2.5s ease forwards';
        
        // Create random lipstick marks
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createLipstickMark();
            }, i * 300);
        }
    }

    createLipstickMark() {
        const mark = document.createElement('div');
        mark.innerHTML = '💋';
        mark.style.position = 'fixed';
        mark.style.left = (Math.random() * 90 + 5) + 'vw';
        mark.style.top = (Math.random() * 80 + 10) + 'vh';
        mark.style.fontSize = (Math.random() * 20 + 15) + 'px';
        mark.style.zIndex = '1002';
        mark.style.pointerEvents = 'none';
        mark.style.animation = 'fadeIn 1s ease forwards, fadeOut 1s ease 8s forwards';
        mark.style.opacity = '0';
        
        document.body.appendChild(mark);
        
        // Remove mark after animation
        setTimeout(() => {
            if (mark.parentNode) {
                mark.parentNode.removeChild(mark);
            }
        }, 4000);
    }

    showNoResponse() {
        const overlay = document.getElementById('no-overlay');
        overlay.classList.add('active');
        
        // Add CSS for fade animations
        if (!document.getElementById('fade-animations-style')) {
            const style = document.createElement('style');
            style.id = 'fade-animations-style';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    goBackToForgiveness() {
        // Hide both response overlays
        const yesOverlay = document.getElementById('yes-overlay');
        const noOverlay = document.getElementById('no-overlay');
        
        if (yesOverlay) {
            yesOverlay.classList.remove('active');
        }
        if (noOverlay) {
            noOverlay.classList.remove('active');
        }
        
        // Show the forgiveness section
        this.showSection(3); // Forgiveness section is index 3
        
        // Optional: Add a small animation to draw attention
        const forgiveBtn = document.getElementById('yes-btn');
        if (forgiveBtn) {
            forgiveBtn.style.animation = 'none';
            setTimeout(() => {
                forgiveBtn.style.animation = 'pulseGlow 1s ease';
            }, 10);
        }
    }

    playfulButtonEffect(button) {
        button.classList.add('playful-hover');
        setTimeout(() => {
            button.classList.remove('playful-hover');
        }, 500);
    }

    createFloatingHearts() {
        const container = document.getElementById('floating-hearts');
        const heartCount = 50;
        const hearts = ['❤️', '💕', '💖', '💗', '💓'];
        
        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                this.createFloatingHeart(container, hearts);
            }, i * 800);
        }
    }

    createFloatingHeart(container, hearts) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 10 + 15) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        
        container.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
            // Create new heart to maintain count
            this.createFloatingHeart(container, hearts);
        }, 20000);
    }

    createParticles() {
        const container = document.getElementById('particles');
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                this.createParticle(container);
            }, i * 400);
        }
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            this.createParticle(container);
        }, 25000);
    }

    createBrokenHearts() {
        const container = document.getElementById('broken-hearts');
        if (!container) return;
        
        const heartCount = 20;
        const hearts = ['💔', '🖤', '💜'];
        
        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                this.createBrokenHeart(container, hearts);
            }, i * 1200);
        }
    }

    createBrokenHeart(container, hearts) {
        const heart = document.createElement('div');
        heart.className = 'broken-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 8 + 10) + 's';
        heart.style.animationDelay = Math.random() * 3 + 's';
        heart.style.opacity = Math.random() * 0.3 + 0.1;
        
        container.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
            this.createBrokenHeart(container, hearts);
        }, 15000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RomanticApology();
    
    // Add click effects for extra romance
    document.addEventListener('click', (e) => {
        createClickEffect(e);
    });
});

// Click effect function
function createClickEffect(e) {
    const effect = document.createElement('div');
    effect.style.position = 'fixed';
    effect.style.left = (e.clientX - 15) + 'px';
    effect.style.top = (e.clientY - 15) + 'px';
    effect.style.width = '30px';
    effect.style.height = '30px';
    effect.style.borderRadius = '50%';
    effect.style.background = 'radial-gradient(circle, rgba(255,182,193,0.6), transparent)';
    effect.style.pointerEvents = 'none';
    effect.style.zIndex = '9999';
    effect.style.animation = 'ripple 0.8s linear forwards';
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (effect.parentNode) {
            effect.parentNode.removeChild(effect);
        }
    }, 800);
}

// Add ripple animation CSS
if (!document.getElementById('ripple-animation')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation';
    style.textContent = `
        @keyframes ripple {
            0% {
                transform: scale(0);
                opacity: 0.7;
            }
            100% {
                transform: scale(3);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}
