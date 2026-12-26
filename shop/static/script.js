// Wishlist
function addToWishlist(name) {

    let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

    if (!wishlist.includes(name)) {

        wishlist.push(name);

        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        alert(name + " added to wishlist ❤️");

    } else {
        alert("Already in wishlist!");
    }
}


// Cart
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart 🛒");
}


// Mobile Navbar
function toggleMenu() {

    document.getElementById("menu").classList.toggle("hidden");

}