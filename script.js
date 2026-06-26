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
    
    // --- UPI Checkout Elements ---
    const copyUpiBtn = document.getElementById('copyUpiBtn');
    const upiIdText = document.getElementById('upiIdText');
    const uploadArea = document.getElementById('uploadArea');
    const screenshotUploadInput = document.getElementById('screenshotUploadInput');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const uploadProgressContainer = document.getElementById('uploadProgressContainer');
    const progressBarFill = document.getElementById('progressBarFill');
    const progressRatio = document.getElementById('progressRatio');
    const progressFilename = document.getElementById('progressFilename');
    const uploadSuccessContainer = document.getElementById('uploadSuccessContainer');
    const successFilenameText = document.getElementById('successFilenameText');
    const removeFileBtn = document.getElementById('removeFileBtn');
    const modalPayButton = document.getElementById('modalPayButton');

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
            resetUploader();
        });
    }

    // 1. Copy UPI ID Feature
    if (copyUpiBtn && upiIdText) {
        copyUpiBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const upiId = upiIdText.textContent.trim();
            navigator.clipboard.writeText(upiId).then(() => {
                const btnText = copyUpiBtn.querySelector('.copy-btn-text');
                const originalText = btnText.textContent;
                btnText.textContent = 'Copied!';
                copyUpiBtn.style.background = 'rgba(46, 204, 113, 0.1)';
                copyUpiBtn.style.borderColor = '#2ecc71';
                copyUpiBtn.style.color = '#2ecc71';

                setTimeout(() => {
                    btnText.textContent = originalText;
                    copyUpiBtn.style.background = '';
                    copyUpiBtn.style.borderColor = '';
                    copyUpiBtn.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy UPI ID: ', err);
            });
        });
    }

    // 2. Click & Drag/Drop Upload Trigger
    if (uploadArea && screenshotUploadInput) {
        uploadArea.addEventListener('click', () => {
            // Only trigger if we are not currently uploading or successfully uploaded
            if (uploadProgressContainer.classList.contains('hidden') && 
                uploadSuccessContainer.classList.contains('hidden')) {
                screenshotUploadInput.click();
            }
        });

        // Drag and Drop event listeners
        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                uploadArea.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                uploadArea.classList.remove('dragover');
            }, false);
        });

        uploadArea.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            if (files.length > 0 && files[0].type.startsWith('image/')) {
                handleFileSelection(files[0]);
            }
        });

        screenshotUploadInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileSelection(e.target.files[0]);
            }
        });
    }

    // 3. Handle File Selection & Mock Upload Progress
    function handleFileSelection(file) {
        if (!file) return;

        // Reset inputs
        if (uploadPlaceholder) uploadPlaceholder.classList.add('hidden');
        if (uploadProgressContainer) uploadProgressContainer.classList.remove('hidden');
        if (uploadSuccessContainer) uploadSuccessContainer.classList.add('hidden');
        
        if (progressFilename) progressFilename.textContent = file.name;
        if (progressBarFill) progressBarFill.style.width = '0%';
        if (progressRatio) progressRatio.textContent = '0%';
        
        let progress = 0;
        const uploadInterval = setInterval(() => {
            progress += Math.floor(Math.random() * 15) + 8;
            if (progress >= 100) {
                progress = 100;
                clearInterval(uploadInterval);
                
                // Show Success
                setTimeout(() => {
                    if (uploadProgressContainer) uploadProgressContainer.classList.add('hidden');
                    if (uploadSuccessContainer) uploadSuccessContainer.classList.remove('hidden');
                    if (successFilenameText) successFilenameText.textContent = file.name;
                    
                    // Enable "I've Paid" redirect button
                    if (modalPayButton) {
                        modalPayButton.disabled = false;
                    }
                }, 200);
            }
            if (progressBarFill) progressBarFill.style.width = progress + '%';
            if (progressRatio) progressRatio.textContent = progress + '%';
        }, 80);
    }

    // 4. Remove Uploaded File
    if (removeFileBtn) {
        removeFileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            resetUploader();
        });
    }

    function resetUploader() {
        if (screenshotUploadInput) screenshotUploadInput.value = '';
        if (uploadPlaceholder) uploadPlaceholder.classList.remove('hidden');
        if (uploadProgressContainer) uploadProgressContainer.classList.add('hidden');
        if (uploadSuccessContainer) uploadSuccessContainer.classList.add('hidden');
        if (modalPayButton) modalPayButton.disabled = true;
    }

    // 5. Handle Redirect on "I've Paid" Click & Open Download Success Modal
    if (modalPayButton) {
        modalPayButton.addEventListener('click', () => {
            // Open Google Form in a new tab
            window.open('https://forms.gle/4xU5vBmRSD9Tufr38', '_blank');
            
            // Close the checkout modal automatically
            if (checkoutModal) {
                checkoutModal.classList.remove('active');
            }
            
            // Open Success Modal so they can download the PDF
            if (successModal) {
                successModal.classList.add('active');
            }
            
            // Reset the uploader state
            resetUploader();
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

    // --- 6. Isolated Mouse Tracking for Radial Glow Cards ---
    try {
        const glowCards = document.querySelectorAll('.glass-card');
        
        // Only run on desktop/hover-capable devices
        if (glowCards.length > 0 && window.matchMedia('(hover: hover)').matches) {
            glowCards.forEach(card => {
                card.classList.add('interactive-glow');
                
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    card.style.setProperty('--mouse-x', `${x}px`);
                    card.style.setProperty('--mouse-y', `${y}px`);
                });
            });
        }
    } catch (error) {
        // Fail silently so it never affects checkout or page stability
        console.warn('Glow hover cards initialization failed:', error);
    }
});
