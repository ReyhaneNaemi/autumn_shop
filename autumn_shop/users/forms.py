from django import forms
from django.contrib.auth.forms import UserCreationForm
from .models import user_register
from django.core.validators import RegexValidator


class UserRegisterForm(UserCreationForm):
    full_name = forms.CharField(
        required=True,
        max_length=100,
        min_length=3,
        validators=[RegexValidator(
            regex=r'^[a-zA-Zآ-ی\s]+$',
            message='نام فقط می‌تواند شامل حروف باشد.'
        )],
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'نام و نام خانوادگی'
        })
    )

    username = forms.CharField(
        required=True,
        max_length=150,
        min_length=4,
        validators=[RegexValidator(
            regex=r'^[a-zA-Z0-9_]+$',
            message='نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و آندرلاین باشد.'
        )],
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'نام کاربری'
        })
    )

    email = forms.EmailField(
        required=True,
        max_length=254,
        widget=forms.EmailInput(attrs={
            'class': 'form-control',
            'placeholder': 'ایمیل'
        })
    )

    phone = forms.CharField(
        required=True,
        max_length=11,
        min_length=11,
        validators=[RegexValidator(
            regex=r'^09[0-9]{9}$',
            message='شماره تماس باید یک شماره موبایل معتبر ایرانی باشد (مثلاً 09123456789).'
        )],
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'شماره موبایل'
        })
    )

    terms = forms.BooleanField(
        required=True,
        error_messages={'required': 'شما باید قوانین و مقررات را بپذیرید.'},
        widget=forms.CheckboxInput(attrs={'class': 'form-check-input'})
    )

    # ================= فیلدهای امنیتی جدید =================
    captcha_input = forms.CharField(
        required=True,
        label="کد تصویر",
        error_messages={'required': 'لطفاً کد تصویر را وارد کنید.'},
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'کد داخل تصویر',
            'autocomplete': 'off',
        })
    )
    website_url = forms.CharField(
    required=False,
    widget=forms.HiddenInput(),   # ✅ مخفی
    )
    # ========================================================

    class Meta:
        model = user_register
        fields = ['username', 'email', 'phone']

    def __init__(self, *args, **kwargs):
        # دریافت request از ویو برای دسترسی به session
        self.request = kwargs.pop('request', None)
        super().__init__(*args, **kwargs)
        
        self.fields['password1'].widget.attrs.update({
            'class': 'form-control', 'placeholder': 'رمز عبور'
        })
        self.fields['password2'].widget.attrs.update({
            'class': 'form-control', 'placeholder': 'تکرار رمز عبور'
        })

    def clean_email(self):
        email = self.cleaned_data.get('email')
        if user_register.objects.filter(email=email).exists():
            raise forms.ValidationError("این ایمیل قبلاً در سیستم ثبت شده است.")
        return email

    def clean_phone(self):
        phone = self.cleaned_data.get('phone')
        # پاکسازی
        phone = phone.replace(' ', '').replace('-', '')
        if phone.startswith('+98'):
            phone = '0' + phone[3:]
        elif phone.startswith('98'):
            phone = '0' + phone[2:]

        if user_register.objects.filter(phone=phone).exists():
            raise forms.ValidationError("این شماره تلفن قبلاً ثبت شده است.")
        return phone
    # ================= متدهای اعتبارسنجی کپچا =================
    def clean_website_url(self):
        if self.cleaned_data.get('website_url'):
            raise forms.ValidationError("دسترسی غیرمجاز (Bot Detected).")
        return self.cleaned_data.get('website_url')

    def clean_captcha_input(self):
        user_input = self.cleaned_data.get('captcha_input', '').strip().upper()
        session_captcha = self.request.session.get('captcha_code') if self.request else None
        
        if not session_captcha or user_input != session_captcha:
            raise forms.ValidationError("کد تصویر اشتباه یا منقضی شده است.")
        
        if self.request:
            del self.request.session['captcha_code']
        return user_input
    # ==========================================================

    def clean(self):
        cleaned_data = super().clean()
        password1 = cleaned_data.get('password1')
        password2 = cleaned_data.get('password2')
        if password1 and password2 and password1 != password2:
            self.add_error('password2', 'رمز عبور و تکرار آن متفاوت‌اند.')
        return cleaned_data