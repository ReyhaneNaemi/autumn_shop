from django import forms
from .models import ContactMessage
from django.core.validators import RegexValidator


class ContactForm(forms.ModelForm):

    # نام و نام خانوادگی
    name = forms.CharField(
        required=True,
        max_length=100,
        min_length=3,
        validators=[
            RegexValidator(
                regex=r'^[a-zA-Zآ-ی\s]+$',
                message='نام فقط می‌تواند شامل حروف باشد.',
            )
        ],
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'نام و نام خانوادگی',
        })
    )

    # ایمیل
    email = forms.EmailField(
        required=True,
        max_length=254,
        widget=forms.EmailInput(attrs={
            'class': 'form-control',
            'placeholder': 'ایمیل',
        })
    )

    # شماره موبایل
    phone = forms.CharField(
        required=False,
        max_length=11,
        min_length=11,
        validators=[
            RegexValidator(
                regex=r'^09[0-9]{9}$',
                message='شماره تماس باید یک شماره موبایل معتبر ایرانی باشد (مثلاً 09123456789).',
            )
        ],
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'شماره موبایل (مثلاً 09123456789)',
            'maxlength': '11',
            'inputmode': 'numeric',
        })
    )

    # موضوع
    subject = forms.CharField(
        required=True,
        max_length=200,
        min_length=3,
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'موضوع',
        })
    )

    # متن پیام
    message = forms.CharField(
        required=True,
        max_length=5000,
        min_length=10,
        widget=forms.Textarea(attrs={
            'class': 'form-control',
            'placeholder': 'متن پیام شما...',
            'rows': 5,
        })
    )

    # کپچای تصویری
    captcha_input = forms.CharField(
        required=True,
        max_length=10,
        error_messages={'required': 'لطفاً کد تصویر را وارد کنید.'},
        widget=forms.TextInput(attrs={
            'class': 'form-control',
            'placeholder': 'کد داخل تصویر',
            'autocomplete': 'off',
            'dir': 'ltr',
            'style': 'text-align: center; letter-spacing: 4px; font-weight: bold;',
        })
    )

    # فیلد Honeypot (تله ربات)
    website_url = forms.CharField(required=False, widget=forms.HiddenInput())

    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'subject', 'message']

    # 🛡️ Honeypot check
    def clean_website_url(self):
        if self.cleaned_data.get('website_url'):
            raise forms.ValidationError("دسترسی غیرمجاز (Bot Detected).")
        return self.cleaned_data.get('website_url')