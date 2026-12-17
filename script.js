// =====================================
// SMARTCART - TRACTOR SPARE PARTS
// =====================================

const brandModels = {
    "Mahindra": "Mahindra 575 DI",
    "John Deere": "John Deere 5050D",
    "Swaraj": "Swaraj 744 FE",
    "Massey Ferguson": "Massey Ferguson 241 DI",
    "Sonalika": "Sonalika DI 750 III",
    "TAFE": "TAFE 45 DI",
    "Eicher": "Eicher 380",
    "New Holland": "New Holland 3630"
};

const spareParts = [
    ["Engine Oil Filter", "Oil Filters", 450],
    ["Air Filter", "Air Filters", 650],
    ["Fuel Filter", "Engine Parts", 550],
    ["Clutch Plate", "Clutch Parts", 1800],
    ["Engine Piston", "Engine Parts", 2200],
    ["Battery", "Electrical Parts", 3500],
    ["Headlight", "Electrical Parts", 550],
    ["Hydraulic Pump", "Hydraulic Parts", 4500],
    ["Water Pump", "Engine Parts", 1600],
    ["Brake Assembly", "Brake Parts", 2800],
    ["Radiator", "Engine Parts", 3200],
    ["Hydraulic Filter", "Hydraulic Parts", 650],
    ["Starter Motor", "Electrical Parts", 2800],
    ["Alternator", "Electrical Parts", 2400],
    ["Piston Ring", "Engine Parts", 950],
    ["Clutch Bearing", "Clutch Parts", 750]
];

// General product images.
// Replace these URLs with verified spare-part photos
// when you have brand/model-specific product images.

const partImages = {
    "Engine Parts":
    "https://placehold.co/500x350?text=Engine+Parts",

    "Oil Filters":
    "https://placehold.co/500x350?text=Oil+Filter",

    "Air Filters":
    "https://placehold.co/500x350?text=Air+Filter",

    "Hydraulic Parts":
    "https://placehold.co/500x350?text=Hydraulic+Pump",

    "Clutch Parts":
    "https://placehold.co/500x350?text=Clutch+Plate",

    "Electrical Parts":
    "https://placehold.co/500x350?text=Electrical+Parts",

    "Brake Parts":
    "https://placehold.co/500x350?text=Brake+Parts"
};

let products = [];
let cart = [];
let wishlist = [];

let selectedBrand = "";
let selectedCategory = "";
let selectedModel = "";
let searchText = "";

// =====================================
// CREATE PRODUCTS
// =====================================

let id = 1;

Object.keys(brandModels).forEach(brand => {

    spareParts.forEach(part => {

        products.push({

            id: id++,

            name: brand + " " + part[0],

            brand: brand,

            model: brandModels[brand],

            category: part[1],

            price: part[2],

            image: "images/tractor-brands.png"

        });

    });

});

console.log("SMARTCART Products:", products.length);

// =====================================
// DISPLAY PRODUCTS
// =====================================

function showProducts(list = products) {

    const container = document.getElementById("product-list");

    container.innerHTML = "";

    document.getElementById("product-count").innerText =
        "Showing " + list.length + " Spare Parts";

    if (list.length === 0) {

        container.innerHTML = "<h3>No Products Found!</h3>";

        return;

    }

    list.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/300x200?text=Spare+Part';"
            >

            <h3>${product.name}</h3>

            <p><b>Brand:</b> ${product.brand}</p>

            <p><b>Model:</b> ${product.model}</p>

            <p><b>Category:</b> ${product.category}</p>

            <h3>₹${product.price}</h3>

            <button onclick="addToCart(${product.id})">
                🛒 Add to Cart
            </button>

            <button onclick="addToWishlist(${product.id})">
                ❤️ Wishlist
            </button>

        </div>

        `;

    });

}

// =====================================
// FILTER PRODUCTS
// =====================================

function applyFilters() {

    let filtered = products.filter(product => {

        const brandMatch =
            !selectedBrand || product.brand === selectedBrand;

        const categoryMatch =
            !selectedCategory || product.category === selectedCategory;

        const modelMatch =
            !selectedModel || product.model === selectedModel;

        const searchMatch =
            !searchText ||
            product.name.toLowerCase().includes(searchText) ||
            product.brand.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.model.toLowerCase().includes(searchText);

        return brandMatch && categoryMatch && modelMatch && searchMatch;

    });

    showProducts(filtered);

}

// =====================================
// SEARCH
// =====================================

function searchProducts() {

    searchText = document.getElementById("search")
        .value.trim().toLowerCase();

    applyFilters();

}

// =====================================
// BRAND FILTER
// =====================================

function filterBrand(brand) {

    selectedBrand = brand;

    selectedCategory = "";

    selectedModel = "";

    document.getElementById("tractor-model").value = "";

    applyFilters();

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

}

// =====================================
// CATEGORY FILTER
// =====================================

function filterCategory(category) {

    selectedCategory = category;

    applyFilters();

    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });

}

// =====================================
// MODEL FILTER
// =====================================

function filterModel() {

    selectedModel =
        document.getElementById("tractor-model").value;

    selectedBrand = "";

    applyFilters();

}

// =====================================
// CART
// =====================================

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(p => p.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert(product.name + " added to cart!");

}

function updateCart() {

    const container = document.getElementById("cart-list");

    container.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price * product.quantity;

        container.innerHTML += `

        <div class="product-card">

            <h3>${product.name}</h3>

            <p>Price: ₹${product.price}</p>

            <p>Quantity: ${product.quantity}</p>

            <button onclick="changeQuantity(${index}, -1)">
                -
            </button>

            <button onclick="changeQuantity(${index}, 1)">
                +
            </button>

            <button onclick="removeFromCart(${index})">
                Remove
            </button>

        </div>

        `;

    });

    document.getElementById("cart-total").innerText =
        "Total: ₹" + total;

}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}

// =====================================
// WISHLIST
// =====================================

function addToWishlist(id) {

    const product = products.find(p => p.id === id);

    if (wishlist.some(p => p.id === id)) {

        alert("Already in Wishlist!");

        return;

    }

    wishlist.push(product);

    updateWishlist();

    alert("Added to Wishlist!");

}

function updateWishlist() {

    const container =
        document.getElementById("wishlist-list");

    container.innerHTML = "";

    wishlist.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

        </div>

        `;

    });

}

// =====================================
// PRODUCT COMPARISON
// =====================================

function loadComparisonProducts() {

    const first = document.getElementById("compare1");

    const second = document.getElementById("compare2");

    products.forEach(product => {

        const option1 = document.createElement("option");

        option1.value = product.id;

        option1.textContent = product.name;

        first.appendChild(option1);

        const option2 = document.createElement("option");

        option2.value = product.id;

        option2.textContent = product.name;

        second.appendChild(option2);

    });

}

function compareProducts() {

    const id1 = Number(
        document.getElementById("compare1").value
    );

    const id2 = Number(
        document.getElementById("compare2").value
    );

    const result =
        document.getElementById("comparison-result");

    if (!id1 || !id2) {

        alert("Please select two products!");

        return;

    }

    if (id1 === id2) {

        alert("Please select two different products!");

        return;

    }

    const p1 = products.find(p => p.id === id1);

    const p2 = products.find(p => p.id === id2);

    result.innerHTML = `

    <table>

        <tr>
            <th>Specifications</th>
            <th>${p1.name}</th>
            <th>${p2.name}</th>
        </tr>

        <tr>
            <td>Brand</td>
            <td>${p1.brand}</td>
            <td>${p2.brand}</td>
        </tr>

        <tr>
            <td>Model</td>
            <td>${p1.model}</td>
            <td>${p2.model}</td>
        </tr>

        <tr>
            <td>Category</td>
            <td>${p1.category}</td>
            <td>${p2.category}</td>
        </tr>

        <tr>
            <td>Price</td>
            <td>₹${p1.price}</td>
            <td>₹${p2.price}</td>
        </tr>

    </table>

    `;

}

// =====================================
// IMAGE SEARCH PREVIEW
// =====================================

function searchByImage() {

    const file =
        document.getElementById("imageSearch").files[0];

    const message =
        document.getElementById("image-message");

    const preview =
        document.getElementById("image-preview");

    if (!file) {

        message.innerText = "Please select an image!";

        return;

    }

    if (!file.type.startsWith("image/")) {

        message.innerText = "Upload a valid image!";

        return;

    }

    const reader = new FileReader();

    reader.onload = function(event) {

        preview.src = event.target.result;

        preview.style.display = "block";

        message.innerText =
            "Image uploaded successfully! AI matching is not connected yet.";

    };

    reader.readAsDataURL(file);

}

// =====================================
// BUY NOW
// =====================================

function buyNow() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert(
        "Your order is ready! Payment gateway integration is the next step."
    );

}

// =====================================
// INITIALIZE WEBSITE
// =====================================

document.getElementById("search")
    .addEventListener("input", searchProducts);

showProducts();

loadComparisonProducts();

updateCart();

updateWishlist();

console.log("SMARTCART Website Loaded Successfully!");