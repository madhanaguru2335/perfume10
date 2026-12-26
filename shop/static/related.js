// All 20 perfume products
const products = [
    {
        id: 1,
        name: "Alpha Male Perfume",
        image: "image/Alpha Male Perfume for Men _ Luxury Arabian Fragrance.jpg"
    },
    {
        id: 2,
        name: "Perfume 2",
        image: "image/1020769071802254587.jpg"
    },
    {
        id: 3,
        name: "Perfume 3",
        image: "image/537546905568310170.jpg"
    },
    {
        id: 4,
        name: "Arabian Aroma Seduction Ice",
        image: "image/Arabian Aroma Seduction Ice Eau de Parfum for Men, Fresh Citrus & Fruity Fragrance _ Long Lasting Perfume for Man (50 Ml).jpg"
    },
    {
        id: 5,
        name: "Armaf Club de Nuit Intense",
        image: "image/Armaf Club de Nuit Intense Man – The Ultimate Power Fragrance for Men.jpg"
    },
    {
        id: 6,
        name: "Creed Aventus",
        image: "image/Aventus Eau de Parfum 3_3 oz for men.jpg"
    },
    {
        id: 7,
        name: "Bella Vita CEO Man",
        image: "image/Bella Vita Luxury CEO Man.jpg"
    },
    {
        id: 8,
        name: "Bella Vita SKAI",
        image: "image/BellaVita SKAI Aquatic Eau De Cologne 100ml _ Fresh Aquatic Perfume For Men 2026.jpg"
    },
    {
        id: 9,
        name: "Bella Vita Honey Oud",
        image: "image/Bellavita Honey Oud — perfume de mujer.jpg"
    },
    {
        id: 10,
        name: "Summer Fragrance",
        image: "image/Best Summer Fragrances for Men to Smell Sharp and Fresh.jpg"
    },
    {
        id: 11,
        name: "Perfume 11",
        image: "image/Best.jpg"
    },
    {
        id: 12,
        name: "Blue Perfume",
        image: "image/Blue - Mandy Stoller.jpg"
    },
    {
        id: 13,
        name: "Givenchy Gentleman",
        image: "image/Gentleman by Givenchy Eau de Parfum For Men 100ml.jpg"
    },
    {
        id: 14,
        name: "Jean Paul Gaultier Le Beau",
        image: "image/Jean Paul Gaultier _Le Beau_ Le parfum Intense.jpg"
    },
    {
        id: 15,
        name: "Jean Paul Gaultier Le Male",
        image: "image/Jean Paul Gaultier Le Male Le Parfum Eau de Parfum Intense (Men) _ Nordstrom.jpg"
    },
    {
        id: 16,
        name: "Lattafa Khamrah Qahwa",
        image: "image/Khamrah Qahwa 100ml EDP By Lattafa (Unisex).jpg"
    },
    {
        id: 17,
        name: "Viktor & Rolf Spicebomb",
        image: "image/Viktor & Rolf Spicebomb Eau De Toilette Spray for….jpg"
    },
    {
        id: 18,
        name: "Luxury Perfume",
        image: "image/🔥 O perfume que grita LUXO_ Não é só fragrância é….jpg"
    },
    {
        id: 19,
        name: "Rasasi Hawas",
        image: "image/🔥 Rasasi Hawas For Men - The Ultimate Masculine Fragrance! Shop Now! 💯.jpg"
    },
    {
        id: 20,
        name: "Lattafa Khamrah",
        image: "image/Lattafa Khamrah - Vanilla, Warm Spicy, Amber, Cinnamon - 3_40 Ounce _ 100 ml.jpg"
    }
];

// Find which product page is open
const filename = window.location.pathname.split("/").pop();

const currentId = Number(
    filename.match(/product(\d+)\.html/)?.[1]
);

// Get 4 other products
const relatedProducts = products
    .filter(product => product.id !== currentId)
    .slice(0, 4);

// Find related products container
const container = document.getElementById("relatedProducts");

// Display products
if (container) {

    relatedProducts.forEach(product => {

        container.innerHTML += `
            <a href="product${product.id}.html"
               class="border rounded-lg p-2 shadow hover:shadow-lg">

              <img src="/static/${product.image.split('/').map(encodeURIComponent).join('/')}"
                     class="w-full h-40 object-contain"
                     alt="${product.name}">

                <h3 class="font-bold mt-2">
                    ${product.name}
                </h3>

                <p class="text-green-600">
                    View Product →
                </p>

            </a>
        `;
    });
}