from django.shortcuts import render, redirect
from django.contrib import messages
from django.utils.html import strip_tags
from django.core.cache import cache
from django.db.models import Prefetch
from django.views import View
from autumn_products.models import Category, Product
from .forms import ContactForm


# ============================================================
#  🏠 صفحه اصلی — نمایش محصولات به صورت اسلایدر
# ============================================================
def home(request):
    """صفحه اصلی — نمایش ۹ محصول از هر دسته با بهینه‌سازی"""

    sections = cache.get('home_sections')

    if sections is None:
        categories = Category.objects.filter(
            is_active=True,
            products__is_active=True,
        ).distinct().prefetch_related(
            Prefetch(
                'products',
                queryset=Product.objects.filter(is_active=True).order_by('-id'),
                to_attr='active_products',
            )
        )

        sections = []
        for category in categories:
            products = list(category.active_products)[:9]

            if products:
                slides = [products[i:i + 3] for i in range(0, len(products), 3)]
                sections.append({
                    'slug': category.slug,
                    'title': f"{category.icon} {category.name}",
                    'slides': slides,
                })

        cache.set('home_sections', sections, timeout=300)

    context = {'sections': sections}

    if request.user.is_authenticated:
        context['greeting_name'] = request.user.first_name or request.user.username

    return render(request, 'home.html', context)


# ============================================================
#  📮 صفحه تماس با ما — Rate Limit + کپچای تصویری + پاکسازی
# ============================================================
def contact(request):
    """صفحه تماس با ما با امنیت کامل (کپچای تصویری مثل register)"""

    # 🛡️ ۱. Rate Limiting — حداکثر ۳ پیام در ۱۰ دقیقه
    ip = request.META.get('REMOTE_ADDR', 'unknown')
    cache_key = f'contact_limit_{ip}'
    request_count = cache.get(cache_key, 0)

    if request_count >= 3:
        messages.error(
            request,
            'شما درخواست‌های زیادی ارسال کرده‌اید. لطفاً ۱۰ دقیقه دیگر تلاش کنید.'
        )
        return redirect('contact')

    if request.method == 'POST':
        form = ContactForm(request.POST)

        if form.is_valid():
            # 🛡️ ۲. بررسی کپچای تصویری (یکبارمصرف)
            user_captcha = form.cleaned_data.get('captcha_input', '').strip().upper()
            session_captcha = request.session.pop('captcha_code', None)

            if not session_captcha or user_captcha != session_captcha:
                form.add_error(
                    'captcha_input',
                    'کد تصویر اشتباه یا منقضی شده است. لطفاً دوباره تلاش کنید.'
                )
            else:
                contact_msg = form.save(commit=False)

                # 🛡️ ۳. پاکسازی شماره تماس
                if contact_msg.phone:
                    phone = contact_msg.phone.replace(' ', '').replace('-', '')
                    if phone.startswith('+98'):
                        phone = '0' + phone[3:]
                    elif phone.startswith('98'):
                        phone = '0' + phone[2:]
                    contact_msg.phone = phone

                # 🛡️ ۴. پاکسازی فیلدها (جلوگیری از XSS)
                contact_msg.name = strip_tags(contact_msg.name)
                contact_msg.subject = strip_tags(contact_msg.subject)
                contact_msg.message = strip_tags(contact_msg.message)

                # ۵. ذخیره در دیتابیس
                contact_msg.save()

                # ۶. ثبت در Rate Limit
                cache.set(cache_key, request_count + 1, timeout=600)

                messages.success(
                    request,
                    'پیام شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم.'
                )
                return redirect('contact')
    else:
        form = ContactForm()

    return render(request, 'contact.html', {'form': form})

