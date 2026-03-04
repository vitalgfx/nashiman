/* NASHIMAN Website Interactivity */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Custom Cursor and Star Trail
    const cursor = document.getElementById('star-cursor');
    let lastX = 0;
    let lastY = 0;
    let distance = 0;

    document.addEventListener('mousemove', (e) => {
        // Move the main cursor
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;

        // Add star trail when moving
        distance = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));
        if (distance > 15) {
            createStar(e.clientX, e.clientY);
            lastX = e.clientX;
            lastY = e.clientY;
        }
    });

    function createStar(x, y) {
        const star = document.createElement('i');
        star.classList.add('fas', 'fa-star', 'star-trail');
        star.style.left = `${x}px`;
        star.style.top = `${y}px`;

        // Randomize size and rotation
        const size = Math.random() * 10 + 5;
        star.style.fontSize = `${size}px`;
        star.style.opacity = '1';

        document.body.appendChild(star);

        // Remove star after animation
        setTimeout(() => {
            star.remove();
        }, 1000);
    }

    // 2. Animated Counters
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The higher the slower

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const impactSection = document.querySelector('.impact-section');
    if (impactSection) counterObserver.observe(impactSection);

    // 3. Simple Carousel Logic
    const carouselInner = document.querySelector('.carousel-inner');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let scrollPos = 0;

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            // Very simple logic for demo
            scrollPos += 300;
            if (scrollPos > carouselInner.scrollWidth - carouselInner.clientWidth) {
                scrollPos = 0;
            }
            carouselInner.scrollTo({ left: scrollPos, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            scrollPos -= 300;
            if (scrollPos < 0) {
                scrollPos = carouselInner.scrollWidth - carouselInner.clientWidth;
            }
            carouselInner.scrollTo({ left: scrollPos, behavior: 'smooth' });
        });
    }

    // 4. Report Button Logic
    const reportBtn = document.getElementById('report-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', () => {
            alert('A secure, anonymous reporting form would open here. This ensures immediate attention to child endangerment.');
        });
    }

    // 5. Sticky Header Shrink
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.main-header');
        if (window.scrollY > 50) {
            header.style.padding = '5px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        }
    });

    // 6. Ways to Give Tab Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.give-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // 7. Donation Amount Selection
    const amountBtns = document.querySelectorAll('.amount-btn');
    const customAmountInput = document.querySelector('.custom-amount');

    amountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            amountBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (customAmountInput) customAmountInput.value = '';
        });
    });

    if (customAmountInput) {
        customAmountInput.addEventListener('input', () => {
            amountBtns.forEach(b => b.classList.remove('active'));
        });
    }

    // 8. Mobile Menu Toggle (Robust)
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.flexDirection = 'column';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
    }
});
