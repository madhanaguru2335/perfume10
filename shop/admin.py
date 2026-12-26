from django.contrib import admin
from .models import Product, Wishlist, Cart
from .models import Order

admin.site.register(Product)
admin.site.register(Wishlist)
admin.site.register(Cart)
admin.site.register(Order)