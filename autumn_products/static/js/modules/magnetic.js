/* =========================================================
   🎯 MAGNETIC BUTTONS (دکمه‌های جادویی)
   ========================================================= */

export function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn--primary, .auth-submit-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // 🎯 دکمه رو به سمت موس میکشه (با محدودیت)
            const moveX = Math.max(-10, Math.min(10, x * 0.3));
            const moveY = Math.max(-10, Math.min(10, y * 0.3));

            btn.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
            btn.style.transition = 'transform 0.1s ease-out';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0) scale(1)';
            btn.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        });
    });
}