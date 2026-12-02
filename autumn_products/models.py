from django.db import models
from django.utils.text import slugify
import secrets


# ============================================================
# 🗂️ Category — دسته‌بندی
# ============================================================
class Category(models.Model):
    """دسته‌بندی محصولات (شمع، تابلو، ماگ و...)"""

    name = models.CharField(max_length=80, verbose_name='نام دسته')
    slug = models.SlugField(
        max_length=100,
        unique=True,
        blank=True,
        allow_unicode=True,
        verbose_name='اسلاگ (URL)'
    )
    icon = models.CharField(max_length=10, blank=True, default='', verbose_name='ایموجی')
    order = models.PositiveIntegerField(default=0, verbose_name='ترتیب نمایش')
    is_active = models.BooleanField(default=True, verbose_name='فعال؟')

    class Meta:
        verbose_name = 'دسته‌بندی'
        verbose_name_plural = 'دسته‌بندی‌ها'
        ordering = ['order']

    def __str__(self):
        return f'{self.icon} {self.name}'

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name, allow_unicode=True) or 'category'
            slug = base_slug
            counter = 1
            while Category.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f'{base_slug}-{counter}'
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)


# ============================================================
# 📦 Product — محصولات (اسم قبلی: HomeModel)
# ============================================================
class Product(models.Model):
    """محصولات فروشگاه Autumn"""

    # ---------- دسته‌بندی ----------
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='products',
        verbose_name='دسته‌بندی'
    )

    # ---------- اطلاعات اصلی ----------
    name = models.CharField(max_length=100, verbose_name='نام محصول')
    slug = models.SlugField(
        max_length=150,
        unique=True,
        blank=True,
        allow_unicode=True,
        verbose_name='اسلاگ (URL)'
    )
    description = models.TextField(blank=True, default='', verbose_name='توضیحات')

    # ---------- قیمت ----------
    price = models.PositiveIntegerField(verbose_name='قیمت (تومان)')
    old_price = models.PositiveIntegerField(
        null=True, blank=True,
        verbose_name='قیمت قبل از تخفیف'
    )

    # ---------- تصویر ----------
    img = models.ImageField(
        upload_to='products',
        null=True, blank=True,
        verbose_name='تصویر'
    )

    # ---------- موجودی ----------
    stock = models.PositiveIntegerField(default=10, verbose_name='موجودی')

    # ---------- امتیاز ----------
    rating = models.FloatField(default=4.5, verbose_name='امتیاز (۰ تا ۵)')
    review_count = models.PositiveIntegerField(default=0, verbose_name='تعداد نظرات')

    # ---------- وضعیت ----------
    is_new = models.BooleanField(default=False, verbose_name='جدید؟')
    is_active = models.BooleanField(default=True, verbose_name='فعال؟')

    # ---------- اطلاعات سیستمی ----------
    uuid = models.CharField(
        max_length=20,
        null=True, blank=True, unique=True,
        verbose_name='کد پیگیری'
    )
    created_at = models.DateTimeField(
        auto_now_add=True,
        null=True, blank=True,
        verbose_name='تاریخ ایجاد'
    )
    updated_at = models.DateTimeField(
        auto_now=True,
        null=True, blank=True,
        verbose_name='تاریخ آپدیت'
    )

    class Meta:
        # اگر دیتابیس جدید داری و می‌خوای اسم جدول استاندارد باشه، این خط را پاک کن
        db_table = "HomeModel" 
        verbose_name = 'محصول'
        verbose_name_plural = 'محصولات'
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    # ---------- خواص کمکی ----------
    @property
    def discount(self):
        if self.old_price and self.old_price > self.price:
            return int((self.old_price - self.price) / self.old_price * 100)
        return 0

    @property
    def is_available(self):
        return self.stock > 0

    @property
    def stars_filled(self):
        return int(round(self.rating))

    # ---------- ذخیره‌سازی ----------
    def save(self, *args, **kwargs):
        # ۱. ساخت اسلاگ خودکار
        if not self.slug:
            base_slug = slugify(self.name, allow_unicode=True) or 'product'
            slug = base_slug
            counter = 1
            while Product.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f'{base_slug}-{counter}'
                counter += 1
            self.slug = slug

        # ۲. ساخت UUID خودکار
        if not self.uuid:
            self.uuid = f"aut{secrets.token_urlsafe(7)}"

        super().save(*args, **kwargs)