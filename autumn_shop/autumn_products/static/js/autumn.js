/* =========================================================
   🍂 AUTUMN — Master JS
   ========================================================= */

import { initSliders } from './modules/slider.js';
import { initInteractions } from './modules/interactions.js';
import { initCounters } from './modules/counters.js';
import { initAnimations } from './modules/animations.js';
import { initCart } from './modules/cart.js';
import { initUserMenu } from './modules/user-menu.js';
import {
    initAuthAnimations,
    initPasswordToggle,
    initPasswordStrength,
    initCaptcha,
    initBirthDate,
    initOtpInputs,
    initOtpPage
} from './modules/auth.js';

// 🔐 فراموشی رمز عبور
import { initForgotPasswordPage } from './modules/forgot.js';

import { initContactAnimations } from './modules/contact.js';
import { initParticles } from './modules/particles.js';
import { initMagneticButtons } from './modules/magnetic.js';
import { initPageTransitions } from './modules/page-transition.js';

document.addEventListener('DOMContentLoaded', () => {
    initSliders();
    initInteractions();
    initCounters();
    initAnimations();
    initCart();
    initUserMenu();

    // 🍂 Auth (register / otp / login)
    initAuthAnimations();
    initPasswordToggle();
    initPasswordStrength();
    initCaptcha();
    initBirthDate();
    initOtpInputs();
    initOtpPage();

    // 🔐 Forgot Password (3 مرحله) — هر تابع خودش چک می‌کنه المان هست یا نه
    initForgotPasswordPage();

    initContactAnimations();
    initParticles();
    initMagneticButtons();
    initPageTransitions();
});