/* =========================================================
   🎯 INTERACTIONS (تعاملات: هدر، کارت‌ها، سبد خرید)
   ========================================================= */

// تابع نمایش پیام شیک (Toast)
function showToast(message, type = 'default') {
    let region = document.querySelector('.toast-region');
    if (!region) {
        region = document.createElement('div');
        region.className = 'toast-region';
        document.body.appendChild(region);
    }
    const toast = document.createElement('div');
    toast.className = 'toast' + (type === 'success' ? ' toast--success' : '');
    toast.innerHTML = `<i class="fa fa-check-circle"></i> <span>${message}</span>`;
    region.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('is-hiding');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

export function initInteractions() {
    
    // ۱. هدر موقع اسکرول
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('is-scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    // ۲. قلب علاقه‌مندی
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-wishlist]');
        if (!btn) return;
        btn.classList.toggle('is-active');
    });

    // ۳. 🎯 افکت سه‌بعدی کارت‌ها
    document.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.card');
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
        card.style.transition = 'transform 0.1s ease-out';
    });

    document.addEventListener('mouseout', (e) => {
        const card = e.target.closest('.card');
        if (!card) return;
        
        if (!card.contains(e.relatedTarget)) {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
            card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        }
    });

    // ۴. 🎯 اضافه کردن به سبد خرید + آپدیت عدد هدر
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-add-to-cart]');
        if (!btn || btn.disabled) return;

        const badge = document.querySelector('[data-cart-count]');
        
        if (badge) {
            let currentCount = parseInt(badge.textContent) || 0;
            badge.textContent = currentCount + 1;
            
            // افکت فنری برای عدد
            badge.style.transform = 'scale(1.3)';
            badge.style.transition = 'transform 0.2s ease';
            setTimeout(() => {
                badge.style.transform = 'scale(1)';
            }, 200);
        }

        showToast('به سبد خرید اضافه شد!', 'success');
    });

    // ۵. انیمیشن ظاهر شدن با اسکرول
    const reveals = document.querySelectorAll('.section, .card, .stat');
    
    if (reveals.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        reveals.forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${(i % 3) * 0.1}s`;
            observer.observe(el);
        });
    }
}