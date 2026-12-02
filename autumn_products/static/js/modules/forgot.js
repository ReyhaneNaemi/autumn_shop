/* =========================================================
   🔐 FORGOT PASSWORD — ماژول اختصاصی
   سه مرحله: شناسایی → OTP → رمز جدید
   ========================================================= */

/* ---------------------------------------------------------
   1) انیمیشن‌های ورودی (مشترک با auth.js ولی مستقل)
   --------------------------------------------------------- */
export function initForgotAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const inputs = document.querySelectorAll(
        '.forgot-form .form-control, .otp-inputs .otp-input'
    );

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            const parent = input.closest('.forgot-form__group') || input.parentElement;
            parent.style.transform = 'translateY(-2px)';
            parent.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        });
        input.addEventListener('blur', () => {
            const parent = input.closest('.forgot-form__group') || input.parentElement;
            parent.style.transform = 'translateY(0)';
        });
    });
}

/* ---------------------------------------------------------
   2) نمایش/مخفی رمز عبور
   --------------------------------------------------------- */
export function initForgotPasswordToggle() {
    const buttons = document.querySelectorAll('.forgot-form .toggle-pass');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = document.getElementById(btn.dataset.target);
            if (!input) return;

            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            btn.textContent = isPassword ? '🙈' : '👁';

            // افکت بصری
            btn.style.transform = 'translateY(-50%) scale(1.25)';
            setTimeout(() => {
                btn.style.transform = 'translateY(-50%) scale(1)';
            }, 200);
        });
    });
}

/* ---------------------------------------------------------
   3) OTP — حرکت خودکار + Backspace + فقط عدد
   --------------------------------------------------------- */
export function initForgotOtpInputs() {
    const inputs = Array.from(document.querySelectorAll('.otp-inputs .otp-input'));
    if (!inputs.length) return;

    inputs.forEach((input, idx) => {
        // فقط عدد + پرش خودکار
        input.addEventListener('input', (e) => {
            let val = e.target.value.replace(/[^0-9]/g, '');

            // اگه کاربر چند رقم پیست کرد، پخش کن
            if (val.length > 1) {
                const digits = val.split('');
                digits.forEach((d, i) => {
                    if (inputs[idx + i]) {
                        inputs[idx + i].value = d;
                        inputs[idx + i].classList.add('filled');
                    }
                });
                const next = Math.min(idx + digits.length, inputs.length - 1);
                inputs[next].focus();
                checkAllFilled(inputs);
                return;
            }

            input.value = val;
            input.classList.toggle('filled', !!val);

            if (val && idx < inputs.length - 1) {
                inputs[idx + 1].focus();
            }

            checkAllFilled(inputs);
        });

        // Backspace → برگشت
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !input.value && idx > 0) {
                inputs[idx - 1].focus();
                inputs[idx - 1].value = '';
                inputs[idx - 1].classList.remove('filled');
            }
            if (e.key === 'ArrowLeft' && idx < inputs.length - 1) {
                inputs[idx + 1].focus();
            }
            if (e.key === 'ArrowRight' && idx > 0) {
                inputs[idx - 1].focus();
            }
        });

        // Paste هوشمند
        input.addEventListener('paste', (e) => {
            e.preventDefault();
            const text = (e.clipboardData || window.clipboardData)
                .getData('text')
                .replace(/[^0-9]/g, '')
                .slice(0, 6);

            if (!text) return;

            text.split('').forEach((d, i) => {
                if (inputs[i]) {
                    inputs[i].value = d;
                    inputs[i].classList.add('filled');
                }
            });

            const last = Math.min(text.length - 1, inputs.length - 1);
            inputs[last].focus();
            checkAllFilled(inputs);
        });
    });

    // فوکوس روی اولین خانه
    if (inputs[0]) inputs[0].focus();
}

function checkAllFilled(inputs) {
    const allFilled = inputs.every(inp => inp.value.length === 1);
    if (allFilled) {
        inputs.forEach(inp => inp.classList.remove('is-wrong'));
    }
}

/* ---------------------------------------------------------
   4) تایمر OTP (۳ دقیقه)
   --------------------------------------------------------- */
export function initForgotOtpTimer() {
    const timerEl = document.getElementById('otpTimer');
    const resendBtn = document.getElementById('otpResend');
    if (!timerEl) return;

    let remaining = 180; // ۳ دقیقه

    const resendLink = document.getElementById('otpResendLink');

    function updateTimer() {
        const m = String(Math.floor(remaining / 60)).padStart(2, '0');
        const s = String(remaining % 60).padStart(2, '0');
        timerEl.textContent = `${m}:${s}`;

        // تغییر رنگ بر اساس زمان
        timerEl.classList.remove('is-warning', 'is-danger');
        if (remaining <= 30) {
            timerEl.classList.add('is-danger');
        } else if (remaining <= 60) {
            timerEl.classList.add('is-warning');
        }

        // اگه تمام شد
        if (remaining <= 0) {
            clearInterval(interval);
            timerEl.textContent = 'منقضی شد';
            timerEl.classList.add('is-danger');

            // قفل کردن خانه‌ها
            document.querySelectorAll('.otp-inputs .otp-input').forEach(inp => {
                inp.disabled = true;
            });

            // فعال کردن دکمه‌ی ارسال مجدد
            if (resendBtn) {
                resendBtn.disabled = false;
            }

            return;
        }

        remaining--;
    }

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    // ارسال مجدد → ری‌ست تایمر (فقط اگه دکمه فعال باشه)
    if (resendBtn) {
        resendBtn.addEventListener('click', () => {
            if (resendBtn.disabled) return;
            // TODO: اینجا می‌تونی به endpoint ارسال مجدد وصل کنی
            // location.href = '/forgot-password/resend/';
            // یا فقط تایمر رو ریست کن:
            remaining = 180;
            resendBtn.disabled = true;
            document.querySelectorAll('.otp-inputs .otp-input').forEach(inp => {
                inp.disabled = false;
                inp.value = '';
                inp.classList.remove('filled', 'is-wrong');
            });
            document.querySelector('.otp-inputs .otp-input').focus();
        });
    }
}

/* ---------------------------------------------------------
   5) قدرت رمز عبور (مرحله ۳)
   --------------------------------------------------------- */
export function initForgotPasswordStrength() {
    const pwd = document.getElementById('forgotPassword');
    const fill = document.getElementById('forgotStrengthFill');
    const label = document.getElementById('forgotStrengthLabel');
    const rules = document.querySelectorAll('#forgotStrengthRules li');

    if (!pwd || !fill || !label) return;

    const ruleMap = {
        length: v => v.length >= 8,
        upper: v => /[A-Z]/.test(v),
        lower: v => /[a-z]/.test(v),
        digit: v => /[0-9]/.test(v),
        symbol: v => /[^A-Za-z0-9]/.test(v),
    };

    function evaluate(v) {
        return Object.values(ruleMap).filter(fn => fn(v)).length;
    }

    function update() {
        const v = pwd.value;
        const score = evaluate(v);
        fill.style.width = (score / 5) * 100 + '%';

        const states = [
            { color: '#cbd5e1', text: '—' },
            { color: '#ef4444', text: 'ضعیف' },
            { color: '#ef4444', text: 'ضعیف' },
            { color: '#f59e0b', text: 'متوسط' },
            { color: '#3b82f6', text: 'خوب' },
            { color: '#22c55e', text: 'قوی 💪' },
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

    pwd.addEventListener('input', update);
    update();
}

/* ---------------------------------------------------------
   6) تطابق رمزها (مرحله ۳)
   --------------------------------------------------------- */
export function initForgotPasswordMatch() {
    const pwd = document.getElementById('forgotPassword');
    const pwd2 = document.getElementById('forgotPassword2');
    const msg = document.getElementById('forgotMatchMsg');

    if (!pwd || !pwd2 || !msg) return;

    function check() {
        msg.classList.remove('is-ok', 'is-error');

        if (!pwd2.value) {
            msg.textContent = '';
            return;
        }

        const match = pwd.value === pwd2.value;
        msg.textContent = match ? '✓ رمزها مطابقت دارند' : '✗ رمزها مطابقت ندارند';
        msg.classList.add(match ? 'is-ok' : 'is-error');
    }

    pwd.addEventListener('input', check);
    pwd2.addEventListener('input', check);
}

/* ---------------------------------------------------------
   7) اعتبارسنجی سمت کاربر (مرحله ۳)
   --------------------------------------------------------- */
export function initForgotResetValidation() {
    const form = document.getElementById('forgotResetForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        const pwd = document.getElementById('forgotPassword');
        const pwd2 = document.getElementById('forgotPassword2');

        if (!pwd || !pwd2) return;

        if (pwd.value.length < 8) {
            e.preventDefault();
            pwd.focus();
            return;
        }

        if (pwd.value !== pwd2.value) {
            e.preventDefault();
            pwd2.focus();
            return;
        }
    });
}

/* ---------------------------------------------------------
   8) اعتبارسنجی سمت کاربر (مرحله ۱)
   --------------------------------------------------------- */
export function initForgotIdentifierValidation() {
    const form = document.getElementById('forgotIdentifierForm');
    const input = document.getElementById('forgotIdentifier');
    if (!form || !input) return;

    form.addEventListener('submit', (e) => {
        const val = input.value.trim();

        if (!val) {
            e.preventDefault();
            input.focus();
            return;
        }

        // اگه ایمیل نبود، باید شماره ۱۱ رقمی باشه
        if (!val.includes('@')) {
            const digits = val.replace(/\D/g, '');
            if (digits.length !== 11) {
                e.preventDefault();
                input.focus();
                return;
            }
        } else {
            // اعتبارسنجی ساده‌ی ایمیل
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRe.test(val)) {
                e.preventDefault();
                input.focus();
                return;
            }
        }
    });
}

/* ---------------------------------------------------------
   9) راه‌اندازی همه با هم
   --------------------------------------------------------- */
export function initForgotPasswordPage() {
    initForgotAnimations();
    initForgotOtpInputs();
    initForgotOtpTimer();
    initForgotPasswordToggle();
    initForgotPasswordStrength();
    initForgotPasswordMatch();
    initForgotIdentifierValidation();
    initForgotResetValidation();
}