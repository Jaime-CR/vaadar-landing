// ===== Smooth Entrance Animations =====
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class for additional animations
    document.body.classList.add('loaded');

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all link cards
    document.querySelectorAll('.link-card').forEach(card => {
        observer.observe(card);
    });

    // ===== Ripple Effect on Click =====
    document.querySelectorAll('.link-card').forEach(card => {
        card.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ===== Parallax effect on mouse move =====
    const container = document.querySelector('.container');

    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;

        container.style.transform = `perspective(1000px) rotateY(${x * 0.5}deg) rotateX(${-y * 0.5}deg)`;
    });

    document.addEventListener('mouseleave', () => {
        container.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
    });

    // ===== Add hover sound effect (optional) =====
    document.querySelectorAll('.link-card, .social-icon').forEach(el => {
        el.addEventListener('mouseenter', () => {
            // Subtle scale animation on hover
            el.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
});

// ===== Add Ripple Styles Dynamically =====
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: rippleEffect 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .container {
        transition: transform 0.1s ease-out;
    }
`;
document.head.appendChild(style);
