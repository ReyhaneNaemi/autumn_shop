/* =========================================================
   🎯 AUTUMN ANIMATIONS (فاز ۱)
   ========================================================= */

export function initAnimations() {

    // 1. 🎯 انیمیشن ورود کارت‌ها با اسکرول (Staggered)
    const revealElements = document.querySelectorAll('.section, .card, .stat, .contact-form-box, .contact-info-box');
    
    if (revealElements.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // تاخیر پله‌ای برای هر المان
                    entry.target.style.transitionDelay = `${(index % 3) * 0.15}s`;
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => {
            el.classList.add('reveal');
            observer.observe(el);
        });
    }

    // 2. 🎯 افکت پارالاکس در هیرو
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < 600) {
                heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrollY / 600);
            }
        }, { passive: true });
    }

    // 3. 🎯 افکت لودینگ اسکلتی (Skeleton) برای عکس‌های محصول
    const productImages = document.querySelectorAll('.card__media img');
    productImages.forEach(img => {
        // قبل از لود عکس، کارت رو در حالت اسکلتی نگه دار
        const card = img.closest('.card');
        if (card && !img.complete) {
            card.classList.add('card--skeleton');
        }
        
        img.addEventListener('load', () => {
            if (card) card.classList.remove('card--skeleton');
        });
        
        img.addEventListener('error', () => {
            if (card) card.classList.remove('card--skeleton');
        });
    });

    // 4. 🎯 فرم تماس: افکت فوکوس روی فیلدها
    const formInputs = document.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('is-focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('is-focused');
        });
    });

    // 5. 🎯 صفحه جزئیات محصول: ورود انیمیشنی
    const productDetail = document.querySelector('.product-layout');
    if (productDetail) {
        setTimeout(() => {
            productDetail.classList.add('is-loaded');
        }, 200);
    }
}