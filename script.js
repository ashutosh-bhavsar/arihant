document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS Animation Library
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if(navLinks.classList.contains('active')) {
                mobileBtn.innerHTML = '✕';
            } else {
                mobileBtn.innerHTML = '☰';
            }
        });

        // Close mobile menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.innerHTML = '☰';
            });
        });
    }

    // Set Active Nav Link based on current URL path
    const currentLocation = window.location.pathname;
    const page = currentLocation.split('/').pop() || 'index.html';
    
    navItems.forEach(item => {
        const itemPage = item.getAttribute('href');
        if (itemPage === page || (page === '' && itemPage === 'index.html')) {
            item.classList.add('active-link');
        }
    });

    // Form submission simulation & URL Parameter parsing
    const form = document.getElementById('enquiryForm');
    if (form) {
        // Pre-fill dropdown when passing product param through URL (from Products page)
        const urlParams = new URLSearchParams(window.location.search);
        const productParam = urlParams.get('product');
        if (productParam) {
            const productDropdown = document.getElementById('productInterest');
            if (productDropdown) {
                Array.from(productDropdown.options).forEach(option => {
                    if (option.value.includes(productParam) || productParam.includes(option.value)) {
                        option.selected = true;
                    }
                });
            }
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Sending...';
            btn.disabled = true;
            btn.style.opacity = '0.7';
            
            // Simulate network request
            setTimeout(() => {
                alert('Thank you for your enquiry! Our team will contact you shortly.');
                form.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.style.opacity = '1';
            }, 1500);
        });
    }
});
