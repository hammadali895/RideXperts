// Product Data
const products = [
    // Rider Essentials
    { category: "Rider Essentials", name: "Breeches Brown", price: "$40", image: "A summer favorite made even more comfortable! The….jpg" },
    { category: "Rider Essentials", name: "Breeches Silver", price: "$40", image: "Combining your favorite lightweight breech fabric….jpg" },
    { category: "Rider Essentials", name: "Breeches Black", price: "$40", image: "Designed to sit low on the waist for a….jpg" },
    { category: "Rider Essentials", name: "Breeches Skyblue", price: "$40", image: "download (6).jpg" },
    { category: "Rider Essentials", name: "Cowboy shoes", price: "$140", image: "Size….jpg" },
    { category: "Rider Essentials", name: "Cowboy shoes Black", price: "$140", image: "We are excited to announce the Anima Ladies….jpg" },
    { category: "Rider Essentials", name: "Cowboy shoes Brown", price: "$140", image: "… (1).jpg" },
    { category: "Rider Essentials", name: "Cowboy shoes Premium", price: "$155", image: "download.jpg" },
    { category: "Rider Essentials", name: "Riding Helmet", price: "$160", image: "Black_Silver.jpg" },
    { category: "Rider Essentials", name: "Riding Helmet Pro", price: "$160", image: "_ 55.jpg" },
    { category: "Rider Essentials", name: "Riding Helmet Classic", price: "$155", image: "r….jpg" },
    { category: "Rider Essentials", name: "Riding Helmet Wide", price: "$160", image: "Wide Brim.jpg" },
    { category: "Rider Essentials", name: "Riding West", price: "$190", image: "125.jpg" },
    { category: "Rider Essentials", name: "Riding West Brown", price: "$190", image: "- Copy.jpg" },
    { category: "Rider Essentials", name: "Riding West Elite", price: "$190", image: "est –… (1).jpg" },
    { category: "Rider Essentials", name: "Riding West Youth", price: "$190", image: "Child….jpg" },
    { category: "Rider Essentials", name: "Riding Cap", price: "$50", image: "From Polo Ralph Lauren, this cap features_Classic….jpg" },
    { category: "Rider Essentials", name: "Riding Cap Blue", price: "$50", image: "125464.jpg" },
    { category: "Rider Essentials", name: "Riding Gloves", price: "$80", image: "Ride with Elegance - Designed for Comfort and….jpg" },
    { category: "Rider Essentials", name: "Riding Gloves Brown", price: "$80", image: "You are looking at a beautiful pair of adult horse….jpg" },

    // Horse Tack
    { category: "Horse Tack", name: "Saddle", price: "$350", image: "Selle.jpg" },
    { category: "Horse Tack", name: "Western Saddle", price: "$360", image: "English Soft leather Saddle.jpg" },
    { category: "Horse Tack", name: "Saddle Pad Black", price: "$95", image: "SmartPak Deluxe AP Saddle Pad - Bling Collection.jpg" },
    { category: "Horse Tack", name: "Saddle Pad Blue", price: "$95", image: "Tack Store.jpg" },
    { category: "Horse Tack", name: "Circle Bit", price: "$45", image: "1.jpeg" },
    { category: "Horse Tack", name: "D shape Bit", price: "$45", image: "2.jpeg" },
    { category: "Horse Tack", name: "D shape Bit Gold", price: "$45", image: "3.jpeg" },
    { category: "Horse Tack", name: "English Bit", price: "$45", image: "4.jpg" },
    { category: "Horse Tack", name: "Western Spurs", price: "$96", image: "5.jpg" },
    { category: "Horse Tack", name: "Spurs", price: "$98", image: "6.jpg" },
    { category: "Horse Tack", name: "Western Stirrups", price: "$56", image: "7.jpeg" },
    { category: "Horse Tack", name: "Stirrups", price: "$52", image: "8.jpg" },

    // Safety
    { category: "Safety", name: "Horse Flyer", price: "$80", image: "19.jpeg" },
    { category: "Safety", name: "Horse Flyer Premium", price: "$80", image: "23.jpeg" },
    { category: "Safety", name: "Horse Blanket", price: "$85", image: "20.jpg" },
    { category: "Safety", name: "Horse Blanket Pro", price: "$85", image: "24.jpg" },
    { category: "Safety", name: "Face Flyer", price: "$75", image: "21.jpg" },
    { category: "Safety", name: "Face Flyer Secure", price: "$75", image: "22.jpg" },
    { category: "Safety", name: "Leg Warps", price: "$32", image: "25.jpg" },
    { category: "Safety", name: "Leg Warps Elite", price: "$80", image: "26.jpg" },
    { category: "Safety", name: "Horse Shoes", price: "$36", image: "27.jpg" },
    { category: "Safety", name: "Horse Shoes Pro", price: "$80", image: "28.jpg" },

    // Grooming
    { category: "Grooming", name: "Farrier Tools Kit", price: "$152", image: "9255.jpeg" },
    { category: "Grooming", name: "Farrier Tools Kit Pro", price: "$168", image: "10.webp" },
    { category: "Grooming", name: "Farrier Tools Kit Elite", price: "$150", image: "11.jpg" },
    { category: "Grooming", name: "Farrier Tools Kit Master", price: "$168", image: "12.jpg" },
    { category: "Grooming", name: "Farrier Apron", price: "$125", image: "13.jpg" },
    { category: "Grooming", name: "Farrier Apron Leather", price: "$125", image: "14.jpg" },
    { category: "Grooming", name: "Grooming Kit", price: "$130", image: "15.webp" },
    { category: "Grooming", name: "Grooming Kit Complete", price: "$130", image: "16.jpg" },
    { category: "Grooming", name: "Farrier Stand", price: "$185", image: "17.jpg" },
    { category: "Grooming", name: "Farrier Stand Pro", price: "$185", image: "18.jpg" },

    // Stable
    { category: "Stable", name: "Hay Net", price: "$35", image: "29.jpeg" },
    { category: "Stable", name: "Hay Net Large", price: "$37", image: "30.jpg" },
    { category: "Stable", name: "Salt Holder", price: "$39", image: "31.jpg" },
    { category: "Stable", name: "Salt Holder Metal", price: "$41", image: "32.jpg" },
    { category: "Stable", name: "Feed Basket", price: "$43", image: "33.jpg" },
    { category: "Stable", name: "Wheelbarrow", price: "$185", image: "34.jpg" },
    { category: "Stable", name: "Shovel", price: "$47", image: "35.jpg" },
    { category: "Stable", name: "Muck Fork", price: "$49", image: "36.jpg" },
    { category: "Stable", name: "Stable Broom", price: "$51", image: "37.jpg" },
    { category: "Stable", name: "Water Tank", price: "$53", image: "38.jpg" },

    // Training
    { category: "Training", name: "Whips", price: "$30", image: "39.jpg" },
    { category: "Training", name: "Whips Pro", price: "$30", image: "40.jpg" },
    { category: "Training", name: "HeadCollor", price: "$59", image: "41.jpg" },
    { category: "Training", name: "HeadCollor Elite", price: "$59", image: "42.jpg" },
    { category: "Training", name: "Reins", price: "$52", image: "43.jpg" },
    { category: "Training", name: "Reins Leather", price: "$52", image: "44.jpeg" },
    { category: "Training", name: "Side Reins", price: "50", image: "45.jpg" },
    { category: "Training", name: "Side Reins Pro", price: "$50", image: "46.jpeg" }
];

// Global Cart State
let cart = JSON.parse(localStorage.getItem("rideXperts_cart")) || [];

// DOM Elements
const productContainer = document.getElementById("productContainer");
const filterBtns = document.querySelectorAll(".cat-btn");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");
const cartCountElements = document.querySelectorAll(".cart-count");

// Render Products
function renderProducts(list) {
    if (!productContainer) return;
    productContainer.innerHTML = "";
    
    list.forEach((p, index) => {
        const fallbackImg = "https://via.placeholder.com/600x700?text=RideXperts";
        productContainer.innerHTML += `
            <div class="product-card reveal active" style="animation-delay: ${(index % 8) * 0.05}s">
                <div class="product-img-wrapper">
                    <span class="product-category">${p.category}</span>
                    <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallbackImg}';">
                </div>
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <div class="price">${p.price}</div>
                    <div class="product-actions">
                        <button class="cart-btn" onclick="addToCart('${p.name}', '${p.price}', '${p.image}')">
                            <i class="fa-solid fa-cart-shopping"></i> Add
                        </button>
                        <button class="order-btn" onclick="orderWhatsApp('${p.name}', '${p.price}', '${p.image}')">
                            <i class="fa-brands fa-whatsapp"></i> Order
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Filter Products
function filterProducts(cat) {
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove("active"));
    const activeBtn = Array.from(filterBtns).find(btn => btn.textContent.trim() === cat || (cat === 'all' && btn.textContent.trim() === 'All'));
    if(activeBtn) activeBtn.classList.add("active");

    if (cat === "all") {
        renderProducts(products);
    } else {
        renderProducts(products.filter(p => p.category === cat));
    }
}

// Cart Functionality
function addToCart(name, priceStr, image) {
    const price = parseFloat(priceStr.replace('$', ''));
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    openCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem("rideXperts_cart", JSON.stringify(cart));
}

function updateCartUI() {
    // Update Counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);
    
    if(!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = "";
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p class='empty-cart-msg'>Your cart is empty.</p>";
        cartTotalElement.textContent = "$0.00";
        return;
    }
    
    let total = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const fallbackImg = "https://via.placeholder.com/150?text=No+Image";
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null;this.src='${fallbackImg}';">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartTotalElement.textContent = "$" + total.toFixed(2);
}

function openCart() {
    if(cartSidebar) cartSidebar.classList.add("open");
    if(cartOverlay) cartOverlay.classList.add("show");
}

function closeCart() {
    if(cartSidebar) cartSidebar.classList.remove("open");
    if(cartOverlay) cartOverlay.classList.remove("show");
}

function checkout(event) {
    event.preventDefault();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    const d = new FormData(event.target);
    let total = 0;
    const items = cart.map((item, i) => {
        total += item.price * item.quantity;
        return `${i + 1}. ${item.name} - ${item.quantity} x $${item.price} = $${(item.price * item.quantity).toFixed(2)}`;
    });
    const msg = [
        "*New Order - RideXperts*", "",
        "*Customer details*",
        ...["Name", "Phone", "Address", "City", "Country", "Note"].map(k => `${k}: ${d.get(k) || "-"}`), "",
        "*Order*", ...items, "",
        `Total: $${total.toFixed(2)}`
    ].join("\n");
    window.open(`https://wa.me/923426483104?text=${encodeURIComponent(msg)}`, "_blank");
}

// Single WhatsApp Order from product card
function orderWhatsApp(name, price, image) {
    addToCart(name, price, image);
}

function sendContactMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = [
        "Hello RideXperts, I have a contact inquiry.",
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        data.get("phone") ? `Phone: ${data.get("phone")}` : null,
        `Message: ${data.get("message")}`
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/923426483104?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(".reveal, section:not(.hero), footer");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0 });
        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("active"));
    }

    // Render all products initially
    if(productContainer) {
        renderProducts(products);
        filterProducts('all');
    }
    
    // Init Cart UI
    updateCartUI();
    
    // FAQ Toggle
    document.querySelectorAll(".faq-question").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.parentElement;
            document.querySelectorAll(".faq-item").forEach(other => {
                const question = other.querySelector(".faq-question");
                const answer = other.querySelector(".faq-answer");
                const isOpen = other === item && !item.classList.contains("active");
                other.classList.toggle("active", isOpen);
                question.setAttribute("aria-expanded", String(isOpen));
                answer.setAttribute("aria-hidden", String(!isOpen));
            });
        });
    });
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    if(mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        
        // Close menu on link click
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }

});
