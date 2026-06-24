/* ==========================================================================
   THE EARNING EMPIRE — INTERACTION ENGINE (script.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger animation state if needed
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = mobileMenuBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // --- 2. 3D Book Interactive Hover Effect ---
    const bookContainer = document.querySelector('.book-container');
    const bookMockup = document.querySelector('.book-mockup');

    if (bookContainer && bookMockup) {
        bookContainer.addEventListener('mousemove', (e) => {
            const rect = bookContainer.getBoundingClientRect();
            // Calculate mouse positions relative to center of the container
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Map degrees (-15 to 15 degrees rotation)
            const rotateY = (x / (rect.width / 2)) * 25;
            const rotateX = -(y / (rect.height / 2)) * 20;

            // Apply interactive 3D rotation
            bookMockup.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX + 10}deg) scale(1.05)`;
            bookMockup.style.transition = 'transform 0.1s ease';
        });

        bookContainer.addEventListener('mouseleave', () => {
            // Restore default cinematic 3D angle
            bookMockup.style.transform = 'rotateY(-20deg) rotateX(10deg) scale(1)';
            bookMockup.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    }

    // --- 3. Intersection Observer for Scroll Reveals ---
    const revealElements = document.querySelectorAll('.fade-in-up');
    
    if (revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);
                    // Stop observing once animated in
                    observer.unobserve(entry.target);
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // --- 4. Interactive Razorpay Checkout Dialog & Mock Processing ---
    const payButton = document.getElementById('payButton');
    const navPayButton = document.querySelector('.nav-cta');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModal = document.getElementById('closeModal');
    
    const paymentMethods = document.querySelectorAll('.payment-method-item');
    const upiContainer = document.getElementById('upiContainer');
    const cardContainer = document.getElementById('cardContainer');
    const modalPayButton = document.getElementById('modalPayButton');
    const modalPaySpan = modalPayButton ? modalPayButton.querySelector('span') : null;
    
    const successModal = document.getElementById('successModal');
    const closeSuccess = document.getElementById('closeSuccess');
    const downloadBtn = document.getElementById('downloadBtn');

    // Open Checkout
    const openCheckout = (e) => {
        e.preventDefault();
        if (checkoutModal) {
            checkoutModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock background scrolling
        }
    };

    if (payButton) payButton.addEventListener('click', openCheckout);
    if (navPayButton) navPayButton.addEventListener('click', openCheckout);

    // Close Checkout
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            checkoutModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Payment Method Selection Logic
    if (paymentMethods.length > 0) {
        paymentMethods.forEach(method => {
            method.addEventListener('click', () => {
                // Remove active classes
                paymentMethods.forEach(m => m.classList.remove('active-method'));
                method.classList.add('active-method');

                const selected = method.getAttribute('data-method');
                if (selected === 'upi') {
                    if (upiContainer) upiContainer.classList.remove('hidden');
                    if (cardContainer) cardContainer.classList.add('hidden');
                } else if (selected === 'card') {
                    if (upiContainer) upiContainer.classList.add('hidden');
                    if (cardContainer) cardContainer.classList.remove('hidden');
                } else {
                    // Netbanking or others - hide both inputs
                    if (upiContainer) upiContainer.classList.add('hidden');
                    if (cardContainer) cardContainer.classList.add('hidden');
                }
            });
        });
    }

    // Handle Payment Submission Mock
    if (modalPayButton && modalPaySpan) {
        modalPayButton.addEventListener('click', () => {
            const originalText = modalPaySpan.textContent;
            modalPaySpan.textContent = 'Processing Securely...';
            modalPayButton.style.opacity = '0.7';
            modalPayButton.disabled = true;

            // Simulate Razorpay communication delay (1.8s)
            setTimeout(() => {
                // Reset checkout button state
                modalPaySpan.textContent = originalText;
                modalPayButton.style.opacity = '';
                modalPayButton.disabled = false;

                // Close checkout modal, Open success modal
                if (checkoutModal) checkoutModal.classList.remove('active');
                if (successModal) successModal.classList.add('active');
            }, 1800);
        });
    }

    // Close Success Modal
    if (closeSuccess) {
        closeSuccess.addEventListener('click', () => {
            if (successModal) successModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Download Button trigger success notification
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            // Trigger actual mock download or prompt
            const originalText = downloadBtn.querySelector('span').textContent;
            downloadBtn.querySelector('span').textContent = 'Downloading...';
            
            setTimeout(() => {
                downloadBtn.querySelector('span').textContent = 'Download Complete ✓';
                setTimeout(() => {
                    downloadBtn.querySelector('span').textContent = originalText;
                    if (successModal) successModal.classList.remove('active');
                    document.body.style.overflow = '';
                }, 2000);
            }, 1500);
        });
    }

    // Close Modals on Outer Overlay Click
    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (e.target === successModal) {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // --- 5. Timeline Auto-scroll highlight (Optional / Micro-animation) ---
    // Let's add hover classes programmatically to timeline steps if needed
    const timelineSteps = document.querySelectorAll('.timeline-step');
    timelineSteps.forEach(step => {
        step.addEventListener('mouseenter', () => {
            step.style.transform = 'scale(1.03) translateX(5px)';
        });
        step.addEventListener('mouseleave', () => {
            step.style.transform = 'none';
        });
    });
});
