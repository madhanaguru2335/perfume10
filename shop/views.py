from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.views.decorators.http import require_POST
from .models import Product, Cart
from decimal import Decimal
from django.contrib.auth.decorators import login_required
from .models import Cart, Order
from django.shortcuts import get_object_or_404
from .models import Product, Cart, Wishlist


# Homepage
def home(request):
    products = Product.objects.all()

    return render(request, 'perfume.html', {
        'products': products
    })


# Product details
def product_detail(request, id):

    product = get_object_or_404(Product, id=id)

    return render(request, f'product{id}.html', {
        'product': product
    })


# Wishlist
def wishlist(request):
    return render(request, 'wishlist.html')


# Add to Cart
@login_required(login_url='/admin/login/')
@require_POST
def add_to_cart(request, product_id):

    product = get_object_or_404(Product, id=product_id)

    item, created = Cart.objects.get_or_create(
        user=request.user,
        product=product
    )

    if not created:
        item.quantity += 1
        item.save()

    return redirect('cart')


# Cart page
@login_required(login_url='/admin/login/')
def cart(request):

    items = Cart.objects.filter(
        user=request.user
    ).select_related('product')

    total = sum(
        item.product.price * item.quantity
        for item in items
    )

    return render(request, 'cart.html', {
        'items': items,
        'total': total
    })

@login_required(login_url="/admin/login/")
def checkout(request):

    items = Cart.objects.filter(
        user=request.user
    ).select_related("product")

    if not items.exists():
        return redirect("cart")

    total = sum(
        (item.product.price * item.quantity for item in items),
        Decimal("0.00")
    )

    if request.method == "POST":

        full_name = request.POST.get("full_name", "").strip()
        phone = request.POST.get("phone", "").strip()
        address = request.POST.get("address", "").strip()

        if not full_name or not phone or not address:
            return render(request, "checkout.html", {
                "total": total,
                "error": "Please complete all fields."
            })

        order = Order.objects.create(
            user=request.user,
            full_name=full_name,
            phone=phone,
            address=address,
            total_amount=total,
            payment_status="Pending"
        )

        return redirect("order_confirmation", order_id=order.id)

    return render(request, "checkout.html", {
        "total": total
    })

@login_required(login_url="/admin/login/")
def order_confirmation(request, order_id):

    order = get_object_or_404(
        Order,
        id=order_id,
        user=request.user
    )

    return render(request, "order_confirmation.html", {
        "order": order
    })

@login_required(login_url="/admin/login/")
@require_POST
def add_to_wishlist(request, product_id):

    product = get_object_or_404(Product, id=product_id)

    Wishlist.objects.get_or_create(
        user=request.user,
        product=product
    )

    return redirect("wishlist")


@login_required(login_url="/admin/login/")
def wishlist(request):

    items = Wishlist.objects.filter(
        user=request.user
    ).select_related("product")

    return render(request, "wishlist.html", {
        "items": items
    })