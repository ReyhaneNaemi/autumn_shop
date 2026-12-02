/* =========================================================
   🎯 PAGE TRANSITIONS (نسخه کامل، اصلاح‌شده و امن)
   ========================================================= */

export function initPageTransitions() {
    /* ------------------------------------------------------
       1) ورود نرم صفحه
       ------------------------------------------------------ */
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.35s ease';

    // requestAnimationFrame بهتر از setTimeout عمل می‌کنه
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.style.opacity = '1';
        });
    });

    /* ------------------------------------------------------
       2) بازگرداندن opacity در شرایط خاص (خیلی مهم!)
       ------------------------------------------------------ */

    // وقتی کاربر با دکمه Back/Forward مرورگر برمی‌گرده (bfcache)
    window.addEventListener('pageshow', (e) => {
        document.body.style.opacity = '1';
    });

    // اگه صفحه از کش لود شد
    window.addEventListener('pagehide', () => {
        document.body.style.opacity = '1';
    });

    // اگه کاربر تب رو عوض کرد و برگشت
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            document.body.style.opacity = '1';
        }
    });

    /* ------------------------------------------------------
       3) هندل کلیک روی لینک‌ها
       ------------------------------------------------------ */
    const links = document.querySelectorAll('a[href]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            /* 🛡️ مواردی که نباید انیمیشن اجرا بشن */
            if (shouldSkipTransition(link, href, e)) {
                return; // بذار رفتار پیش‌فرض انجام بشه
            }

            /* 🎯 فقط لینک‌های داخلی واقعی */
            e.preventDefault();

            // Fallback: اگه تا ۱٫۵ ثانیه ناوبری انجام نشد، صفحه رو برگردون
            const fallbackTimer = setTimeout(() => {
                document.body.style.opacity = '1';
            }, 1500);

            document.body.style.opacity = '0';

            setTimeout(() => {
                clearTimeout(fallbackTimer);
                window.location.href = href;
            }, 320);
        });
    });
}


/* =========================================================
   🧠 تابع کمکی: تشخیص لینک‌هایی که نباید انیمیت بشن
   ========================================================= */
function shouldSkipTransition(link, href, event) {
    // لینک خالی یا هش
    if (!href || href === '#' || href.startsWith('#')) return true;

    // پروتکل‌های غیر HTTP
    if (
        href.startsWith('javascript:') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('sms:') ||
        href.startsWith('whatsapp:') ||
        href.startsWith('data:')
    ) {
        return true;
    }

    // باز شدن در تب جدید
    if (link.getAttribute('target') === '_blank') return true;

    // کلیک با کلیدهای کمکی (Ctrl/⌘/Shift/Alt) → باز شدن در تب جدید
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return true;

    // کلیک راست (button !== 0 یعنی کلیک غیر چپ)
    if (event.button !== 0) return true;

    // دانلود
    if (link.hasAttribute('download')) return true;

    // 🎯 المان‌های تعاملی که نباید ناوبری رو قطع کنن
    if (
        link.hasAttribute('data-wishlist') ||
        link.hasAttribute('data-add-to-cart') ||
        link.hasAttribute('data-cart-toggle') ||
        link.hasAttribute('data-cart-close') ||
        link.hasAttribute('data-no-transition') ||   // 👈 جدید: برای دکمه بازگشت
        link.dataset.back === 'true' ||              // 👈 جدید: نشانه دکمه بازگشت
        link.dataset.noTransition === 'true'
    ) {
        return true;
    }

    // لینک خارجی (دامنه متفاوت) → بدون انیمیشن
    try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) return true;
    } catch {
        return true; // اگه URL معتبر نبود، انیمیشن نکن
    }

    // لینک همون صفحه‌ای که هستیم → نیازی به انیمیشن نیست
    try {
        const url = new URL(href, window.location.href);
        if (url.pathname === window.location.pathname && url.search === window.location.search) {
            return true;
        }
    } catch {}

    return false;
}