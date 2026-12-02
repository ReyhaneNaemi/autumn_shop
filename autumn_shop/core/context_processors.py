from autumn_products.models import Category

def categories(request):
    return {
        'all_categories': Category.objects.filter(is_active=True),
    }