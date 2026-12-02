from django.urls import path, register_converter
from django.urls.converters import SlugConverter
from . import views

# 🎯 یه Converter سفارشی که یونیکد (فارسی) رو هم قبول کنه
class UnicodeSlugConverter:
    regex = r'[-\w]+'
    
    def to_python(self, value):
        return value
    
    def to_url(self, value):
        return value

# ثبت کردنش
register_converter(UnicodeSlugConverter, 'uslug')

urlpatterns = [
    path('category/<uslug:slug>/', views.category_products, name='category'),
    path('<uslug:slug>/', views.product_detail, name='product_detail'),
]