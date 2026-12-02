/* =========================================================
   🎯 CONTACT PAGE INTERACTIONS (تعاملات صفحه تماس)
   ========================================================= */

export function initContactAnimations() {
    const contactInputs = document.querySelectorAll('.contact-form .form-control');
    const contactCards = document.querySelectorAll('.contact-info-card');

    if (!contactInputs.length && !contactCards.length) return;

    // 🎯 ۱. افکت فوکوس روی فیلدهای فرم تماس
    contactInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('is-focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('is-focused');
        });
    });

    // 🎯 ۲. افکت لرزش (Wiggle) خیلی ظریف روی کارت‌های اطلاعات تماس
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.transform = 'translateX(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateX(0) scale(1)';
        });
    });

    // 🎯 ۳. افکت ریز برای دکمه ارسال فرم
    const submitBtn = document.querySelector('.contact-submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('mouseenter', () => {
            submitBtn.style.transform = 'translateY(-3px) scale(1.02)';
            submitBtn.style.boxShadow = '0 10px 25px rgba(192, 57, 43, 0.5)';
        });
        submitBtn.addEventListener('mouseleave', () => {
            submitBtn.style.transform = 'translateY(0) scale(1)';
            submitBtn.style.boxShadow = '';
        });
    }
}