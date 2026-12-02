<div align="center">

# 🍂 Autumn Shop

### فروشگاه آنلاین لوازم دکوری پاییزی

[![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Django](https://img.shields.io/badge/Django-5.x-092E20?style=for-the-badge&logo=django&logoColor=white)](https://djangoproject.com)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://sqlite.org)
[![uv](https://img.shields.io/badge/uv-package_manager-DE5FE1?style=for-the-badge&logo=astral&logoColor=white)](https://astral.sh/uv)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br>

**یک فروشگاه اینترنتی کامل با احراز هویت دو مرحله‌ای، امنیت بالا و طراحی مدرن پاییزی**

[مشاهده دمو](#-دمو) · [نصب سریع](#-نصب-و-راه‌اندازی) · [مستندات](#-ساختار-پروژه) · [گزارش باگ](https://github.com/your-username/autumn_shop/issues)

<br>

![Autumn Shop Preview](docs/images/preview.png)

</div>

---

## 📑 فهرست مطالب

- [✨ درباره پروژه](#-درباره-پروژه)
- [🎯 ویژگی‌ها](#-ویژگی‌ها)
- [🛠 تکنولوژی‌ها](#-تکنولوژی‌ها)
- [📸 اسکرین‌شات‌ها](#-اسکرین‌شات‌ها)
- [🏗 ساختار پروژه](#-ساختار-پروژه)
- [🚀 نصب و راه‌اندازی](#-نصب-و-راه‌اندازی)
- [🔐 امنیت](#-امنیت)
- [🎨 طراحی و UI](#-طراحی-و-ui)
- [📚 مستندات API](#-مستندات-api)
- [🤝 مشارکت](#-مشارکت)
- [📄 لایسنس](#-لایسنس)

---

## ✨ درباره پروژه

**Autumn Shop** یک فروشگاه اینترنتی کامل و حرفه‌ای است که با تمرکز بر **تجربه کاربری عالی**، **امنیت بالا** و **طراحی پاییزی چشم‌نواز** ساخته شده است.

این پروژه به عنوان یک نمونه‌ی کامل از پیاده‌سازی اصولی **Django** با معماری تمیز، احراز هویت دو مرحله‌ای، و رعایت استانداردهای امنیتی OWASP توسعه داده شده است.

> 🍁 **فلسفه طراحی:** ترکیب رنگ‌های گرم پاییزی (نارنجی، قرمز، قهوه‌ای) با تکنیک‌های مدرن UI (Glassmorphism، Gradients، Animations) برای خلق تجربه‌ای دلنشین و به‌یادماندنی.

---

## 🎯 ویژگی‌ها

### 🛒 فروشگاه
- ✅ نمایش محصولات در دسته‌بندی‌های مختلف
- ✅ اسلایدر محصولات با گروه‌بندی هوشمند (۳ تایی)
- ✅ صفحه‌ی جزئیات محصول با محصولات مرتبط
- ✅ Cache هوشمند برای صفحه اصلی (۵ دقیقه)
- ✅ بهینه‌سازی کوئری با `Prefetch` (N+1 Query Fix)

### 👤 احراز هویت
- ✅ ثبت‌نام با تأیید ایمیل (OTP ۶ رقمی)
- ✅ ورود امن با شماره موبایل
- ✅ **فراموشی رمز عبور ۳ مرحله‌ای** با توکن امن
- ✅ کپچای تصویری سفارشی
- ✅ Rate Limiting روی درخواست‌ها
- ✅ Honeypot ضد ربات

### 🛡 امنیت
- 🔒 هش پسورد با `PBKDF2-SHA256`
- 🔒 OTP با `secrets` (کریپتوگرافی امن)
- 🔒 مقایسه‌ی امن با `compare_digest` (جلوگیری از Timing Attack)
- 🔒 CSRF Protection روی همه‌ی فرم‌ها
- 🔒 Rate Limiting (حداکثر ۳ پیام در ۱۰ دقیقه)
- 🔒 پاکسازی ورودی با `strip_tags` (XSS Prevention)
- 🔒 توکن یکبارمصرف برای reset password
- 🔒 محدودیت ۵ تلاش برای OTP

### 🎨 طراحی
- ✨ تم پاییزی (Cherry Red + Autumn Orange)
- ✨ Glassmorphism Effects
- ✨ Smooth Animations (CSS + JS)
- ✨ Responsive Design (Mobile-First)
- ✨ Dark Mode Ready
- ✨ Custom Captcha (Leaf-themed)
- ✨ Persian Typography (Vazirmatn)

---

## 🛠 تکنولوژی‌ها

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=python" width="48" height="48" alt="Python" />
<br>Python 3.13
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=django" width="48" height="48" alt="Django" />
<br>Django 5.x
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=sqlite" width="48" height="48" alt="SQLite" />
<br>SQLite
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=html" width="48" height="48" alt="HTML5" />
<br>HTML5
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=css" width="48" height="48" alt="CSS3" />
<br>CSS3
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=js" width="48" height="48" alt="JavaScript" />
<br>JavaScript
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=git" width="48" height="48" alt="Git" />
<br>Git
</td>
</tr>
</table>

**Backend:**
- 🐍 Python 3.13
- 🌿 Django 5.x
- 🗄 SQLite (قابل تغییر به PostgreSQL)
- 📦 uv (مدیر پکیج)

**Frontend:**
- 🎨 HTML5 + CSS3 (Vanilla)
- ⚡ JavaScript (ES6 Modules)
- 🎭 Font Awesome Icons
- 📝 Vazirmatn Font

**ابزارها:**
- 🔧 Pillow (تولید کپچا)
- 📧 SMTP (ارسال ایمیل)
- 🔐 django.contrib.auth

---

## 📸 اسکرین‌شات‌ها

<div align="center">

### 🏠 صفحه اصلی
![Home Page](docs/images/home.png)

### 📝 ثبت‌نام
![Register Page](docs/images/register.png)

### 🔐 تأیید OTP
![OTP Page](docs/images/otp.png)

### 🔑 ورود
![Login Page](docs/images/login.png)

### 📮 تماس با ما
![Contact Page](docs/images/contact.png)

</div>

---

## 🏗 ساختار پروژه

```text
autumn_shop/
│
├── 📁 config/                    # تنظیمات اصلی پروژه
│   ├── settings.py               # تنظیمات Django
│   ├── urls.py                   # URLهای اصلی
│   ├── wsgi.py
│   └── asgi.py
│
├── 📁 users/                     # اپ کاربران
│   ├── migrations/
│   ├── utils/
│   │   ├── captcha.py            # تولید کپچا
│   │   └── user_ip.py            # گرفتن IP کاربر
│   ├── admin.py
│   ├── forms.py                  # فرم‌های ثبت‌نام/لاگین
│   ├── models.py                 # مدل user_register
│   ├── urls.py
│   └── views.py                  # ویوهای auth
│
├── 📁 autumn_products/           # اپ محصولات
│   ├── migrations/
│   ├── admin.py
│   ├── models.py                 # مدل‌های Category, Product
│   ├── urls.py
│   └── views.py                  # home, category, product_detail
│
├── 📁 templates/                 # قالب‌های HTML
│   ├── base.html
│   ├── home.html
│   ├── register.html
│   ├── otp.html
│   ├── login.html
│   ├── forgot_password.html
│   ├── forgot_verify.html
│   ├── forgot_reset.html
│   ├── contact.html
│   ├── category.html
│   ├── product_detail.html
│   │
│   └── emails/                   # قالب‌های ایمیل
│       ├── autumn_email.html
│       └── autumn_reset_email.html
│
├── 📁 static/                    # فایل‌های استاتیک
│   ├── css/
│   │   ├── style.css             # استایل اصلی
│   │   ├── login.css
│   │   ├── register.css
│   │   ├── forgot.css
│   │   ├── contact.css
│   │   └── home.css
│   ├── js/
│   │   ├── autumn.js             # Master JS
│   │   └── modules/
│   │       ├── auth.js
│   │       ├── forgot.js
│   │       ├── slider.js
│   │       ├── cart.js
│   │       └── ...
│   └── images/
│
├── 📁 media/                     # آپلودهای کاربر
│
├── 📁 docs/                      # مستندات و تصاویر
│   └── images/
│
├── .env                          # متغیرهای محیطی (مخفی)
├── .env.example                  # نمونه
├── .gitignore
├── manage.py
├── pyproject.toml
├── uv.lock
├── README.md
└── db.sqlite3                    # دیتابیس
```

---

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها

- Python 3.13+
- uv (`pip install uv` یا از [astral.sh](https://astral.sh/uv))
- Git

### قدم ۱: Clone

```bash
git clone https://github.com/your-username/autumn_shop.git
cd autumn_shop
```

### قدم ۲: نصب پکیج‌ها

```bash
uv sync
# یا:
uv pip install -r requirements.txt
```

### قدم ۳: تنظیم `.env`

```bash
cp .env.example .env
```

فایل `.env` رو باز کن و مقادیر رو بذار:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
```

### قدم ۴: Migrate

```bash
uv run python manage.py makemigrations
uv run python manage.py migrate
```

### قدم ۵: ساخت Superuser

```bash
uv run python manage.py createsuperuser
```

### قدم ۶: اجرا

```bash
uv run python manage.py runserver
```

**حالا برو:** [http://127.0.0.1:8000](http://127.0.0.1:8000) 🎉

---

## 🔐 امنیت

این پروژه با رعایت استانداردهای **OWASP Top 10** ساخته شده:

| تهدید | راه‌حل پیاده‌سازی‌شده |
|---|---|
| **SQL Injection** | Django ORM (خودکار) |
| **XSS** | `strip_tags` + Django Templates Auto-Escape |
| **CSRF** | `{% csrf_token %}` + `CsrfViewMiddleware` |
| **Brute Force** | Rate Limiting + محدودیت ۵ تلاش OTP |
| **Timing Attack** | `secrets.compare_digest` |
| **Password Leak** | `make_password` + `set_password` (PBKDF2) |
| **OTP Brute Force** | محدودیت ۵ تلاش + انقضا ۳ دقیقه |
| **Bot Attacks** | کپچا + Honeypot |
| **Session Hijacking** | Django Session Framework |
| **Information Disclosure** | عدم نمایش خطاهای داخلی |

### 🛡 کدهای امنیتی کلیدی

```python
# OTP امن (کریپتوگرافی)
otp = f"{secrets.randbelow(1000000):06d}"

# توکن امن برای reset password
token = secrets.token_urlsafe(32)

# مقایسه‌ی امن (جلوگیری از Timing Attack)
if not secrets.compare_digest(data.get("otp", ""), code):
    return render(request, "otp.html", {"wrong": True})

# هش پسورد
user.set_password(password)

# پاکسازی ورودی
contact_msg.name = strip_tags(contact_msg.name)
```

---

## 🎨 طراحی و UI

### 🎨 پالت رنگی

| رنگ | کد | استفاده |
|---|---|---|
| 🍒 Cherry Red | `#c41e3a` | Accent اصلی |
| 🍂 Autumn Orange | `#d35400` | Hover، Gradient |
| 🌰 Dark Brown | `#2c1810` | Background تیره |
| 🌾 Cream | `#fdfbf7` | Background روشن |
| 🍁 Warm Orange | `#e67e22` | Buttons |
| 🌿 Sage Green | `#22c55e` | Success |

### ✨ افکت‌های بصری

- **Glassmorphism:** `backdrop-filter: blur(30px)`
- **Gradient Buttons:** `linear-gradient(135deg, #c0392b, #e67e22)`
- **Smooth Transitions:** `cubic-bezier(0.16, 1, 0.3, 1)`
- **Particle Animations:** Canvas-based
- **Magnetic Buttons:** JS-powered

### 📱 Responsive

- **Desktop:** ≥ 768px (دو ستونه)
- **Tablet:** 480-768px (تک‌ستونه)
- **Mobile:** < 480px (بهینه‌سازی شده)

---

## 📚 مستندات API

### مسیرهای اصلی

| Method | URL | توضیح |
|---|---|---|
| `GET` | `/` | صفحه اصلی |
| `GET/POST` | `/register/` | ثبت‌نام |
| `GET/POST` | `/otp/` | تأیید کد |
| `GET/POST` | `/login/` | ورود |
| `GET/POST` | `/forgot-password/` | فراموشی رمز — مرحله ۱ |
| `GET/POST` | `/forgot-password/verify/<token>/` | تأیید OTP |
| `GET/POST` | `/forgot-password/reset/<token>/` | رمز جدید |
| `GET` | `/forgot-password/resend/<token>/` | ارسال مجدد |
| `GET/POST` | `/contact/` | تماس با ما |
| `GET` | `/captcha-image/` | تصویر کپچا |
| `GET` | `/category/<slug>/` | محصولات دسته |
| `GET` | `/product/<slug>/` | جزئیات محصول |

---

## 🧪 تست

```bash
# اجرای همه تست‌ها
uv run python manage.py test

# تست یک اپ خاص
uv run python manage.py test users

# با verbose
uv run python manage.py test --verbosity=2
```

---

## 🤝 مشارکت

از مشارکت شما استقبال می‌کنیم! برای مشارکت:

1. Fork کن
2. Branch بساز (`git checkout -b feature/amazing-feature`)
3. Commit کن (`git commit -m 'Add amazing feature'`)
4. Push کن (`git push origin feature/amazing-feature`)
5. Pull Request بده

---

## 📄 لایسنس

این پروژه تحت لایسنس **MIT** منتشر شده است. برای اطلاعات بیشتر [LICENSE](LICENSE) را ببینید.

---

## 👨‍💻 سازنده

<div align="center">

=======
Reyhane Naemi
 

**Reyhane Naemi**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/your-username)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/your-profile)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:reza.yahmadi63@gmail.com)

</div>

---

<div align="center">

### 🍂 ساخته شده با عشق و پاییز

⭐ اگه این پروژه رو دوست داشتی، یه ستاره بده! ⭐


</div>
=======
</div> 

