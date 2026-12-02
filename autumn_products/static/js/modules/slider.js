/* =========================================================
   🎯 SLIDER (اسلایدر ۳تایی)
   ========================================================= */
export function initSliders() {
    document.querySelectorAll('[data-slider]').forEach((slider) => {
        const track = slider.querySelector('[data-slider-track]');
        if (!track) return;
        const slides = Array.from(track.children);
        const prevBtn = slider.querySelector('[data-slider-prev]');
        const nextBtn = slider.querySelector('[data-slider-next]');
        const dotsWrap = slider.querySelector('[data-slider-dots]');
        if (!slides.length) return;

        let index = 0;
        let timer = null;
        const autoplay = slider.dataset.autoplay === 'true';
        const interval = parseInt(slider.dataset.interval, 10) || 4000;

        // ساخت نقطه‌ها
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'slider__dot' + (i === 0 ? ' is-active' : '');
            dot.addEventListener('click', () => { goTo(i); restart(); });
            dotsWrap?.appendChild(dot);
        });

        function goTo(i) {
            index = (i + slides.length) % slides.length;
            track.style.transform = `translateX(${index * 100}%)`;
            dotsWrap?.querySelectorAll('.slider__dot').forEach((d, j) => {
                d.classList.toggle('is-active', j === index);
            });
        }
        function next() { goTo(index + 1); }
        function prev() { goTo(index - 1); }

        nextBtn?.addEventListener('click', () => { next(); restart(); });
        prevBtn?.addEventListener('click', () => { prev(); restart(); });

        function start() { if (!autoplay) return; timer = setInterval(next, interval); }
        function stop() { if (timer) clearInterval(timer); }
        function restart() { stop(); start(); }

        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', start);
        start();
    });
}