const products = [

    // ---------------- CLOTHING ----------------
    { name: "Cotton T-Shirt", price: 599, rating: 4.2, category: "Clothing" },
    { name: "Denim Jeans", price: 1499, rating: 4.4, category: "Clothing" },
    { name: "Casual Shirt", price: 999, rating: 4.1, category: "Clothing" },
    { name: "Hooded Sweatshirt", price: 1799, rating: 4.5, category: "Clothing" },

    // ---------------- HOUSEHOLD ----------------
    { name: "Floor Cleaning Liquid", price: 280, rating: 4.0, category: "Household" },
    { name: "Dish Wash Gel", price: 180, rating: 4.1, category: "Household" },
    { name: "Garbage Bags Pack", price: 160, rating: 3.9, category: "Household" },
    { name: "Laundry Detergent", price: 420, rating: 4.3, category: "Household" },

    // ---------------- LIFESTYLE ----------------
    { name: "Scented Candle", price: 450, rating: 4.4, category: "Lifestyle" },
    { name: "Aroma Diffuser", price: 1299, rating: 4.6, category: "Lifestyle" },
    { name: "Decor Wall Frame", price: 799, rating: 4.2, category: "Lifestyle" },
    { name: "Desk Plant Pot", price: 350, rating: 4.3, category: "Lifestyle" },

    // ---------------- BEAUTY & WELLNESS ----------------
    { name: "Face Wash", price: 299, rating: 4.1, category: "Beauty & Wellness" },
    { name: "Herbal Shampoo", price: 499, rating: 4.3, category: "Beauty & Wellness" },
    { name: "Body Lotion", price: 349, rating: 4.2, category: "Beauty & Wellness" },
    { name: "Hair Oil", price: 259, rating: 4.0, category: "Beauty & Wellness" },

    // ---------------- SNACKS & DRINKS ----------------
    { name: "Potato Chips", price: 60, rating: 4.0, category: "Snacks & Drinks" },
    { name: "Chocolate Cookies", price: 120, rating: 4.3, category: "Snacks & Drinks" },
    { name: "Fruit Juice Pack", price: 90, rating: 4.1, category: "Snacks & Drinks" },
    { name: "Cold Coffee Can", price: 75, rating: 4.2, category: "Snacks & Drinks" },

    // ---------------- FRESH ITEMS ----------------
    { name: "Fresh Apples (1kg)", price: 180, rating: 4.4, category: "Fresh Items" },
    { name: "Tomatoes (1kg)", price: 60, rating: 4.1, category: "Fresh Items" },
    { name: "Onions (1kg)", price: 55, rating: 4.0, category: "Fresh Items" },
    { name: "Milk Packet", price: 56, rating: 4.3, category: "Fresh Items" }
];

let current = [...products];

const box = document.getElementById("productBox");
const category = document.getElementById("category");
const sort = document.getElementById("sort");

function showProducts(list) {
    box.innerHTML = "";

    list.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <div class="name">${p.name}</div>
            <div class="price">Price: ₹${p.price}</div>
            <div class="info">Rating: ${p.rating}</div>
            <div class="info">Category: ${p.category}</div>
        `;

        box.appendChild(div);
    });
}

category.addEventListener("change", () => {
    if (category.value === "all") {
        current = [...products];
    } else {
        current = products.filter(
            item => item.category === category.value
        );
    }
    applySort();
});

sort.addEventListener("change", applySort);

function applySort() {
    let list = [...current];

    if (sort.value === "plh") {
        list.sort((a, b) => a.price - b.price);
    } 
    else if (sort.value === "phl") {
        list.sort((a, b) => b.price - a.price);
    } 
    else if (sort.value === "na") {
        list.sort((a, b) => a.name.localeCompare(b.name));
    } 
    else if (sort.value === "nd") {
        list.sort((a, b) => b.name.localeCompare(a.name));
    } 
    else if (sort.value === "rlh") {
        list.sort((a, b) => a.rating - b.rating);
    } 
    else if (sort.value === "rhl") {
        list.sort((a, b) => b.rating - a.rating);
    }

    showProducts(list);
}

showProducts(products);
