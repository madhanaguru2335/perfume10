const products = [
    {
        name: "Alpha Male Perfume",
        price: 999,
        image: "image/Alpha Male Perfume for Men _ Luxury Arabian Fragrance.jpg"
    },
    {
        name: "Versace Eros",
        price: 3499,
        image: "image/1020769071802254587.jpg"
    },
    {
        name: "Bella Vita CEO Man",
        price: 699,
        image: "image/Bella Vita Luxury CEO Man.jpg"
    }
];

// Read product ID from URL
const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id")) - 1;

// Find selected product
const product = products[id];

if (product) {

    document.getElementById("productImage").src = product.image;

    document.getElementById("productName").textContent = product.name;

    document.getElementById("productPrice").textContent = "₹" + product.price;

    document.getElementById("cartButton").onclick = function () {
        addToCart(product.name, product.price);
    };

    document.getElementById("wishlistButton").onclick = function () {
        addToWishlist(product.name);
    };

} else {

    document.getElementById("productName").textContent =
        "Product not found";

}