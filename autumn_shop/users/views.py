from django.views import View
from django.shortcuts import render, redirect
from django.http import HttpResponse
from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.hashers import make_password
from django.utils import timezone
from django.core.cache import cache
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
import secrets
import os
import random
import string

from .utils.captcha import generate_captcha_image
from .forms import UserRegisterForm
from .models import user_register
from .utils.user_ip import get_user_ip


# ============================================================
#  📧 تابع کمکی: ارسال ایمیل OTP
# ============================================================
# 🔴 تغییر ۱: پارامتر template اضافه شد
def _send_otp_email(
    email,
    full_name,
    otp,
    subject_text="کد تایید",
    sender_name="سیستم",
    template="autumn_email.html",   # ← پارامتر جدید
):
    """ارسال ایمیل حاوی کد OTP. True=موفق، False=خطا."""
    if not email:
        return False

    context = {
        'receiver_name': full_name or 'کاربر گرامی',
        'sender_name': sender_name,
        'sender_email': 'noreply@yourdomain.com',
        'otp': otp,   # ← اضافه شد (قالب‌های جدید از {{ otp }} استفاده می‌کنن)
        'message_content': (
            f"کد تایید شما: {otp}\n\n"
            "این کد تا ۳ دقیقه دیگر منقضی می‌شود.\n"
            "لطفاً آن را در اختیار دیگران قرار ندهید."
        ),
        'site_name': 'Autumn Shop',
    }

    # 🔴 تغییر ۲: از template پاس‌داده‌شده استفاده می‌کنه
    html_content = render_to_string(template, context)
    text_content = strip_tags(html_content)

    subject = f'🍂 {subject_text}'
    from_email = os.getenv('EMAIL_HOST_USER')
    to_email = [email]

    msg = EmailMultiAlternatives(subject, text_content, from_email, to_email)
    msg.attach_alternative(html_content, "text/html")

    try:
        msg.send()
        return True
    except Exception as e:
        print(f"❌ Error sending email: {type(e).__name__}: {e}")
        return False


# ============================================================
#  🖼 کپچا
# ============================================================
class CaptchaImageView(View):
    """تولید و ارسال عکس کپچا"""

    def get(self, request):
        code = ''.join(random.choices(string.ascii_uppercase + string.digits, k=5))
        request.session['captcha_code'] = code
        image_data = generate_captcha_image(code)
        return HttpResponse(image_data, content_type="image/png")


# ============================================================
#  📝 ثبت‌نام — مرحله ۱: فرم + ارسال OTP
# ============================================================
class RegisterView(View):

    def get(self, request):
        form = UserRegisterForm()
        return render(request, 'register.html', {'form': form})

    def post(self, request):
        form = UserRegisterForm(request.POST, request=request)

        if form.is_valid():
            username = form.cleaned_data.get('username')
            email = form.cleaned_data.get('email')
            phone = form.cleaned_data.get('phone')
            full_name = form.cleaned_data.get('full_name')
            password = form.cleaned_data.get('password1')

            parts = full_name.split(' ', 1)
            first_name = parts[0]
            last_name = parts[1] if len(parts) > 1 else ''

            otp = f"{secrets.randbelow(1000000):06d}"
            print(f"🔐 Register OTP for {email}: {otp}")

            # ارسال ایمیل (قالب پیش‌فرض: autumn_email.html)
            _send_otp_email(
                email=email,
                full_name=full_name,
                otp=otp,
                subject_text="کد تایید ثبت‌نام شما",
                sender_name="سیستم ثبت‌نام",
                # template="autumn_email.html",   ← پیش‌فرضه، نیازی به نوشتن نیست
            )

            ip = get_user_ip(request)
            ip_key = ip.replace('.', '_')
            cache_key = f"otp_{ip_key}"

            cache.set(cache_key, {
                'username': username,
                'email': email,
                'phone': phone,
                'first_name': first_name,
                'last_name': last_name,
                'password': make_password(password),
                'otp': otp,
                'ip': ip_key,
                'time': timezone.now().timestamp(),
            }, timeout=180)

            return redirect('otp-page')

        return render(request, 'register.html', {'form': form})


# ============================================================
#  🔢 ثبت‌نام — مرحله ۲: تأیید OTP و ساخت کاربر
# ============================================================
class OtpView(View):

    def _check_user(self, request):
        ip = get_user_ip(request)
        cache_key = f"otp_{ip.replace('.', '_')}"
        data = cache.get(cache_key)
        if data:
            return data, cache_key
        return None, None

    def get(self, request):
        data, cache_key = self._check_user(request)
        if data is None:
            return redirect('register-page')
        return render(request, 'otp.html')

    def post(self, request):
        data, cache_key = self._check_user(request)
        if data is None:
            return redirect('register-page')

        code = (
            request.POST.get("entry1", "") +
            request.POST.get("entry2", "") +
            request.POST.get("entry3", "") +
            request.POST.get("entry4", "") +
            request.POST.get("entry5", "") +
            request.POST.get("entry6", "")
        )

        if len(code) != 6 or not code.isdigit():
            return render(request, "otp.html", {"wrong": True})

        if not secrets.compare_digest(data.get("otp", ""), code):
            return render(request, "otp.html", {"wrong": True})

        if user_register.objects.filter(phone=data.get('phone')).exists():
            cache.delete(cache_key)
            messages.error(request, 'این شماره قبلاً ثبت شده است.')
            return redirect('register-page')

        if user_register.objects.filter(email=data.get('email')).exists():
            cache.delete(cache_key)
            messages.error(request, 'این ایمیل قبلاً ثبت شده است.')
            return redirect('register-page')

        user = user_register(
            username=data.get('username'),
            email=data.get('email'),
            phone=data.get('phone'),
            first_name=data.get('first_name'),
            last_name=data.get('last_name'),
            password=data.get('password'),
        )
        user.save()

        cache.delete(cache_key)
        return redirect('login-page')


# ============================================================
#  🔑 لاگین
# ============================================================
class LoginView(View):

    def get(self, request):
        return render(request, 'login.html')

    def post(self, request):
        phone = request.POST.get("username", "").strip()
        password = request.POST.get("password", "")

        if len(phone) < 11:
            return render(request, 'login.html', {'phone_len': True})

        if len(password) < 8:
            return render(request, 'login.html', {'password_len': True})

        user = user_register.objects.filter(phone=phone).first()

        if user is None:
            return render(request, 'login.html', {'user_not_found': True})

        if not user.check_password(password):
            return render(request, 'login.html', {'password_wrong': True})

        login(request, user)
        messages.success(
            request,
            f'خوش آمدید {user.first_name} عزیز! ورود شما با موفقیت انجام شد. 🍂'
        )
        return redirect('home')


# ============================================================
#  🔐 فراموشی رمز — مرحله ۱: شناسایی + ارسال OTP
# ============================================================
class forgotpasswordview(View):

    def get(self, request):
        return render(request, "forgot_password.html")

    def post(self, request):
        identifier = request.POST.get("identifier", "").strip()

        if not identifier:
            return render(request, "forgot_password.html", {"identifier_required": True})

        if "@" in identifier:
            user = user_register.objects.filter(email=identifier).first()
        else:
            if len(identifier) < 11:
                return render(request, "forgot_password.html", {"phone_len": True})
            user = user_register.objects.filter(phone=identifier).first()

        if user is None:
            return render(request, "forgot_password.html", {"user_not_found": True})

        otp = f"{secrets.randbelow(1000000):06d}"
        token = secrets.token_urlsafe(32)
        print(f"🔐 Reset OTP for {identifier}: {otp}  |  Token: {token}")

        full_name = f"{user.first_name} {user.last_name}".strip() or user.username
        # 🔴 تغییر ۳: template برای ایمیل بازیابی رمز
        email_sent = _send_otp_email(
            email=user.email,
            full_name=full_name,
            otp=otp,
            subject_text="کد بازیابی رمز عبور",
            sender_name="بازیابی رمز عبور",
            template="autumn_reset_email.html",   # ← قالب جدید
        )

        if not email_sent:
            return render(request, "forgot_password.html", {"email_error": True})

        cache_key = f"reset_token_{token}"
        cache.set(cache_key, {
            "user_id": user.id,
            "otp": otp,
            "verified": False,
            "attempts": 0,
            "timestamp": timezone.now().timestamp(),
        }, timeout=180)

        return redirect("forgot-verify-page", token=token)


# ============================================================
#  🔐 فراموشی رمز — مرحله ۲: تأیید OTP
# ============================================================
class forgotverifyview(View):

    def _get_cache(self, token):
        cache_key = f"reset_token_{token}"
        return cache.get(cache_key), cache_key

    def get(self, request, token):
        data, _ = self._get_cache(token)
        if data is None:
            return redirect("forgot-password-page")
        return render(request, "forgot_verify.html", {"token": token})

    def post(self, request, token):
        data, cache_key = self._get_cache(token)
        if data is None:
            return redirect("forgot-password-page")

        if data.get("attempts", 0) >= 5:
            cache.delete(cache_key)
            return redirect("forgot-password-page")

        code = (
            request.POST.get("entry1", "") +
            request.POST.get("entry2", "") +
            request.POST.get("entry3", "") +
            request.POST.get("entry4", "") +
            request.POST.get("entry5", "") +
            request.POST.get("entry6", "")
        )

        if len(code) != 6 or not code.isdigit():
            return render(request, "forgot_verify.html", {
                "wrong": True,
                "token": token,
            })

        if not secrets.compare_digest(data.get("otp", ""), code):
            data["attempts"] = data.get("attempts", 0) + 1
            cache.set(cache_key, data, timeout=180)

            if data["attempts"] >= 5:
                cache.delete(cache_key)
                return redirect("forgot-password-page")

            return render(request, "forgot_verify.html", {
                "wrong": True,
                "attempts_left": 5 - data["attempts"],
                "token": token,
            })

        data["verified"] = True
        cache.set(cache_key, data, timeout=180)
        return redirect("forgot-reset-page", token=token)


# ============================================================
#  🔐 فراموشی رمز — مرحله ۳: تنظیم رمز جدید
# ============================================================
class forgotresetview(View):

    def _get_cache(self, token):
        cache_key = f"reset_token_{token}"
        return cache.get(cache_key), cache_key

    def get(self, request, token):
        data, _ = self._get_cache(token)
        if data is None or not data.get("verified"):
            return redirect("forgot-password-page")
        return render(request, "forgot_reset.html", {"token": token})

    def post(self, request, token):
        data, cache_key = self._get_cache(token)
        if data is None or not data.get("verified"):
            return redirect("forgot-password-page")

        password = request.POST.get("password", "")
        re_password = request.POST.get("re_password", "")

        if len(password) < 8:
            return render(request, "forgot_reset.html", {
                "password_len": True,
                "token": token,
            })

        if password != re_password:
            return render(request, "forgot_reset.html", {
                "password_mismatch": True,
                "token": token,
            })

        user = user_register.objects.filter(id=data["user_id"]).first()
        if user is None:
            cache.delete(cache_key)
            return redirect("forgot-password-page")

        user.set_password(password)
        user.save()

        cache.delete(cache_key)
        return redirect("login-page")


# ============================================================
#  🔁 ارسال مجدد OTP — با همون توکن
# ============================================================
class forgotresendview(View):

    def get(self, request, token):
        cache_key = f"reset_token_{token}"
        data = cache.get(cache_key)

        if data is None:
            return redirect("forgot-password-page")

        user = user_register.objects.filter(id=data["user_id"]).first()
        if user is None:
            cache.delete(cache_key)
            return redirect("forgot-password-page")

        otp = f"{secrets.randbelow(1000000):06d}"
        print(f"🔁 Resend OTP: {otp}")

        full_name = f"{user.first_name} {user.last_name}".strip() or user.username
        # 🔴 تغییر ۴: template برای ارسال مجدد
        _send_otp_email(
            email=user.email,
            full_name=full_name,
            otp=otp,
            subject_text="کد بازیابی رمز عبور (ارسال مجدد)",
            sender_name="بازیابی رمز عبور",
            template="autumn_reset_email.html",   # ← قالب جدید
        )

        data["otp"] = otp
        data["attempts"] = 0
        data["verified"] = False
        cache.set(cache_key, data, timeout=180)

        return redirect("forgot-verify-page", token=token)