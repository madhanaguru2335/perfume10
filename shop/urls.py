from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('product<int:id>.html', views.product_detail, name='product_detail'),
    path('wishlist.html', views.wishlist, name='wishlist'),
    path('cart.html', views.cart, name='cart'),
    path('add-to-cart/<int:product_id>/', views.add_to_cart, name='add_to_cart'),
    path("checkout/", views.checkout, name="checkout"),
    path(
    "order/<int:order_id>/",
    views.order_confirmation,
    name="order_confirmation"
),
path(
    "add-to-wishlist/<int:product_id>/",
    views.add_to_wishlist,
    name="add_to_wishlist"
),
]