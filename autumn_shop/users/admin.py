from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import user_register

@admin.register(user_register)
class CustomUserAdmin(UserAdmin):
    # اضافه کردن فیلد phone به فرم افزودن و ویرایش کاربر
    fieldsets = UserAdmin.fieldsets + (
        ('اطلاعات اضافی', {'fields': ('phone',)}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('اطلاعات اضافی', {'fields': ('phone',)}),
    )
    list_display = ('username', 'email', 'phone', 'is_staff')