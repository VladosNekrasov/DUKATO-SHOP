document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const startShoppingBtn = document.getElementById('startShoppingBtn');
    
    // Button hover animation
    startShoppingBtn.addEventListener('mouseenter', function() {
        this.classList.add('animate__animated', 'animate__pulse');
    });
    
    startShoppingBtn.addEventListener('mouseleave', function() {
        this.classList.remove('animate__animated', 'animate__pulse');
    });
    
    // Button click handler
    startShoppingBtn.addEventListener('click', function() {
        this.classList.add('animate__animated', 'animate__rubberBand');
        
        setTimeout(() => {
            this.classList.remove('animate__animated', 'animate__rubberBand');
            auth.showModal();
        }, 1000);
    });
    
    // Animate elements on load
    const animateOnLoad = () => {
        const elements = [
            { el: document.querySelector('.hero__title'), delay: 300 },
            { el: document.querySelector('.hero__subtitle'), delay: 600 },
            { el: document.querySelector('.hero__cta'), delay: 900 },
            { el: document.querySelector('.features__title'), delay: 300 },
            ...Array.from(document.querySelectorAll('.feature-card')).map((card, i) => ({
                el: card,
                delay: 600 + (i * 150)
            }))
        ];
        
        elements.forEach(item => {
            if (item.el) {
                setTimeout(() => {
                    item.el.style.opacity = '1';
                    item.el.style.transform = 'translateY(0)';
                    item.el.classList.add('animate__fadeInUp');
                }, item.delay);
            }
        });
    };
    
    // Animate on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const animationStart = windowHeight / 1.2;
            
            if (elementPosition < animationStart) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.classList.add('animate__fadeInUp');
            }
        });
    };
    
    // Initialize animations
    animateOnLoad();
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load in case elements are already visible
});