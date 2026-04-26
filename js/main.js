/**
 * Jinpeng Landing Page - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for elements animation (Slide Up / Fade In)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // If the element has the counter class or contains counters, trigger them
                if (entry.target.classList.contains('stat-card') || entry.target.querySelector('.counter')) {
                    const counter = entry.target.querySelector('.counter') || entry.target;
                    if (counter.classList.contains('counter') && !counter.classList.contains('counted')) {
                        animateCounter(counter);
                        counter.classList.add('counted');
                    }
                }
                
                // Once animated, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Get all elements with animation classes
    const animatedElements = document.querySelectorAll('.animate-slide-up, .animate-fade-in');
    
    // Safety check - if no observer support, just show everything
    if (!window.IntersectionObserver) {
        animatedElements.forEach(el => el.classList.add('in-view'));
    } else {
        animatedElements.forEach(el => {
            elementObserver.observe(el);
        });
    }

    // 3. Counter Animation Function
    function animateCounter(counterElement) {
        const target = parseFloat(counterElement.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / 60)); // 60fps
        
        // Determine precision based on if target has decimals
        const isDecimal = target % 1 !== 0;
        
        let current = 0;
        const increment = target / (duration / stepTime);
        
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                counterElement.innerText = isDecimal ? target.toFixed(1) : target;
                clearInterval(timer);
            } else {
                counterElement.innerText = isDecimal ? current.toFixed(1) : Math.ceil(current);
            }
        }, stepTime);
    }

    // 4. Form Submission Handling (Prevent default for demonstration)
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = leadForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Enviando...';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('Obrigado! Sua solicitação foi recebida com sucesso. Em breve nosso time de expansão entrará em contato.');
                leadForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }
});
