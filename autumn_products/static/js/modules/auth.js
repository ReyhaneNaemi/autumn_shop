/* =========================================================
   🍂 AUTUMN — modules/auth.js (نسخه ارتقا یافته)
   مشترک برای register / otp / login
   ========================================================= */

/* ---------------------------------------------------------
   1) انیمیشن‌های عمومی (با پشتیبانی از Reduced Motion)
   --------------------------------------------------------- */
export function initAuthAnimations() {
    // اگر کاربر در سیستم‌عامل خود انیمیشن را غیرفعال کرده باشد، احترام می‌گذاریم
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const inputs = document.querySelectorAll('.auth-form .form-control, .login-form .form-control, .auth-form__group input[type="date"]');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            const parent = input.closest('.auth-form__group, .login-form__group') || input.parentElement;
            parent.style.transform = 'translateY(-2px)';
            parent.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        });
        input.addEventListener('blur', () => {
            const parent = input.closest('.auth-form__group, .login-form__group') || input.parentElement;
            parent.style.transform = 'translateY(0)';
        });
    });
}

/* ---------------------------------------------------------
   2) نمایش/مخفی رمز عبور (با انیمیشن آیکون)
   --------------------------------------------------------- */
export function initPasswordToggle() {
    const selector = '.toggle-pass, .login-toggle-pass';
    document.querySelectorAll(selector).forEach(btn => {
        btn.addEventListener('click', () => {
            const input = document.getElementById(btn.dataset.target);
            if (!input) return;
            
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            btn.textContent = isPassword ? '🙈' : '👁';
            
            // افکت چرخش کوتاه برای بازخورد بصری
            btn.style.transform = 'translateY(-50%) scale(1.2)';
            setTimeout(() => { btn.style.transform = 'translateY(-50%) scale(1)'; }, 200);
        });
    });
}

/* ---------------------------------------------------------
   3) قدرت رمز + تطابق (ثبت‌نام)
   --------------------------------------------------------- */
export function initPasswordStrength() {
    const pwd = document.getElementById('password1');
    const pwd2 = document.getElementById('password2');
    const fill = document.getElementById('strengthFill');
    const label = document.getElementById('strengthLabel');
    const matchMsg = document.getElementById('matchMsg');
    const rules = document.querySelectorAll('#strengthRules li');

    if (!pwd || !pwd2 || !fill || !label) return;

    const ruleMap = {
        length: v => v.length >= 8,
        upper:  v => /[A-Z]/.test(v),
        lower:  v => /[a-z]/.test(v),
        digit:  v => /[0-9]/.test(v),
        symbol: v => /[^A-Za-z0-9]/.test(v),
    };

    function evaluate(v) {
        return Object.values(ruleMap).filter(fn => fn(v)).length;
    }

    function updateStrength() {
        const v = pwd.value;
        const score = evaluate(v);
        fill.style.width = (score / 5) * 100 + '%';

        const states = [
            { color: '#cbd5e1', text: '—' },
            { color: '#ef4444', text: 'ضعیف' },
            { color: '#ef4444', text: 'ضعیف' },
            { color: '#f59e0b', text: 'متوسط' },
            { color: '#3b82f6', text: 'خوب' },
            { color: '#22c55e', text: 'قوی 💪' }
        ];
        const state = states[score];

        fill.style.background = state.color;
        label.textContent = 'قدرت رمز: ' + state.text;
        label.style.color = state.color;

        rules.forEach(li => {
            const k = li.dataset.rule;
            li.classList.toggle('ok', ruleMap[k](v));
        });
    }

    function checkMatch() {
        if (!matchMsg) return;
        if (!pwd2.value) { matchMsg.textContent = ''; return; }
        const match = pwd.value === pwd2.value;
        matchMsg.textContent = match ? '✓ رمزها مطابقت دارند' : '✗ رمزها مطابقت ندارند';
        matchMsg.style.color = match ? '#22c55e' : '#ef4444';
    }

    pwd.addEventListener('input', () => { updateStrength(); checkMatch(); });
    pwd2.addEventListener('input', checkMatch);
    updateStrength();
}

/* ---------------------------------------------------------
   4) کپچای تصویری جدید (رفرش + اعتبارسنجی آنی)
   --------------------------------------------------------- */
export function initCaptcha() {
    const captchaImg = document.getElementById('captcha-img');
    const refreshBtn = document.getElementById('refresh-captcha');
    const captchaInput = document.querySelector('.captcha-input');
    
    if (!captchaImg) return;

    // تابع رفرش تصویر
    const refreshCaptcha = () => {
        const baseUrl = captchaImg.src.split('?')[0];
        captchaImg.src = `${baseUrl}?t=${new Date().getTime()}`;
        if (captchaInput) {
            captchaInput.value = '';
            captchaInput.focus();
        }
        
        // افکت چرخش برای دکمه رفرش
        if (refreshBtn) {
            refreshBtn.style.transition = 'transform 0.5s ease';
            refreshBtn.style.transform = 'rotate(360deg)';
            setTimeout(() => { refreshBtn.style.transform = 'rotate(0deg)'; }, 500);
        }
    };

    captchaImg.addEventListener('click', refreshCaptcha);
    if (refreshBtn) refreshBtn.addEventListener('click', refreshCaptcha);

    // جلوگیری از ارسال خودکار فرم با Enter در فیلد کپچا
    if (captchaInput) {
        captchaInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') e.preventDefault();
        });
    }
}

export function initBirthDate() {
    const birth = document.getElementById('id_birth_date');
    const hint = document.getElementById('birthHint');
    if (!birth) return;

    // 🗓️ فعال‌سازی تقویم
    if (typeof flatpickr !== 'undefined') {
        flatpickr(birth, {
            locale: "fa",
            dateFormat: "Y-m-d",
            altInput: true,
            altFormat: "Y/m/d",
            maxDate: "today",
            disableMobile: true,
            onChange: function(selectedDates, dateStr, instance) {
                // وقتی کاربر تاریخ رو انتخاب کرد، اعتبارسنجی سن اجرا بشه
                birth.dispatchEvent(new Event('change'));
            }
        });
    } else {
        console.error("کتابخانه Flatpickr لود نشده است!");
    }

    // 🎂 اعتبارسنجی سن
    function validateAge() {
        if (!birth.value) {
            if (hint) { hint.textContent = ''; hint.className = 'birth-hint'; }
            birth.classList.remove('is-invalid');
            return;
        }

        const dob = new Date(birth.value);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;

        if (age < 13 || age > 100) {
            if (hint) {
                hint.textContent = '⚠️ سن باید بین ۱۳ تا ۱۰۰ سال باشد.';
                hint.className = 'birth-hint is-error';
            }
            birth.classList.add('is-invalid');
        } else {
            if (hint) {
                hint.textContent = `✓ سن شما: ${age} سال`;
                hint.className = 'birth-hint is-ok';
            }
            birth.classList.remove('is-invalid');
        }
    }

    birth.addEventListener('change', validateAge);
    if (birth.value) validateAge();
}
/* ---------------------------------------------------------
   6) OTP — حرکت بین خانه‌ها
   --------------------------------------------------------- */
export function initOtpInputs() {
    const inputs = Array.from(document.querySelectorAll('.otp-inputs input'));
    if (!inputs.length) return;

    inputs.forEach((input, idx) => {
        // فقط اعداد و پرش خودکار
        input.addEventListener('input', () => {
            input.value = input.value.replace(/[^0-9]/g, '').slice(0, 1);
            input.classList.toggle('filled', !!input.value);
            if (input.value && idx < inputs.length - 1) {
                inputs[idx + 1].focus();
            }
        });

        // Backspace برای برگشت
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && idx > 0) {
                inputs[idx - 1].focus();
            }
        });
    });
}

/* ---------------------------------------------------------
   7) OTP — پیست هوشمند + تایمر
   --------------------------------------------------------- */
export function initOtpPage() {
    const inputs = Array.from(document.querySelectorAll('.otp-inputs input'));
    if (!inputs.length) return;

    // پیست هوشمند (۶ رقمی)
    inputs[0].addEventListener('paste', (e) => {
        const text = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
        if (text.length >= 6) {
            e.preventDefault();
            inputs.forEach((inp, i) => { 
                inp.value = text[i] || ''; 
                inp.classList.toggle('filled', !!inp.value);
            });
            inputs[5].focus();
        }
    });

    // تایمر
    const timerEl = document.getElementById('otpTimer');
    let remaining = 180;
    if (timerEl) {
        const t = setInterval(() => {
            remaining--;
            if (remaining <= 0) {
                clearInterval(t);
                timerEl.textContent = '⌛ کد منقضی شد — دوباره ثبت‌نام کنید';
                timerEl.style.color = '#ef4444';
                inputs.forEach(inp => { inp.disabled = true; });
                return;
            }
            
            const m = String(Math.floor(remaining / 60)).padStart(2, '0');
            const s = String(remaining % 60).padStart(2, '0');
            timerEl.textContent = `⏳ اعتبار کد: ${m}:${s}`;
            
            // تغییر رنگ در ۳۰ ثانیه آخر
            timerEl.style.color = remaining <= 30 ? '#ef4444' : 'var(--accent-600)';
        }, 1000);
    }
}

/* ---------------------------------------------------------
   8) سیستم نمایش پیام‌های شیک (Toast)
   --------------------------------------------------------- */
export function initToastMessages() {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    // پیدا کردن تمام پیام‌های جنگو که در HTML ذخیره شدن
    const djangoMessages = document.querySelectorAll('.django-message');
    
    djangoMessages.forEach(msg => {
        const text = msg.dataset.text;
        const type = msg.dataset.type; // success, error, etc.
        showToast(text, type);
        msg.remove(); // بعد از نمایش، المان مخفی رو پاک میکنیم
    });

    function showToast(text, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast-message ${type}`;
        
        const iconSVG = type === 'error' 
            ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;

        toast.innerHTML = `
            ${iconSVG}
            <span>${text}</span>
        `;

        toastContainer.appendChild(toast);

        // حذف خودکار بعد از ۴ ثانیه
        setTimeout(() => {
            toast.classList.add('hiding');
            toast.addEventListener('animationend', () => toast.remove());
        }, 4000);
    }
}