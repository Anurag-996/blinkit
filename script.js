(() => {
    "use strict";

    const ETA_ICON =
        "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/eta-icons/15-mins.png";

    const FREE_DELIVERY_THRESHOLD = 199;
    const DELIVERY_CHARGE = 25;
    const HANDLING_CHARGE = 4;

    const CATEGORIES = [
        {
            name: "Paan Corner",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-12/paan-corner_web.png",
            target: "#rolling-paper",
        },
        {
            name: "Dairy, Bread & Eggs",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-2_10.png",
            target: "#dairy-bread-eggs",
        },
        {
            name: "Fruits & Vegetables",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-3_9.png",
        },
        {
            name: "Cold Drinks & Juices",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-4_9.png",
        },
        {
            name: "Snacks & Munchies",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-5_4.png",
        },
        {
            name: "Breakfast & Instant Food",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-6_5.png",
            target: "#dairy-bread-eggs",
        },
        {
            name: "Sweet Tooth",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=225/layout-engine/2022-11/Slice-7_3.png",
        },
        {
            name: "Bakery & Biscuits",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-8_4.png",
        },
        {
            name: "Tea, Coffee & Health Drink",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-9_3.png",
        },
        {
            name: "Atta, Rice & Dal",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-10.png",
        },
        {
            name: "Masala, Oil & More",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-11.png",
        },
        {
            name: "Sauces & Spreads",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-12.png",
        },
        {
            name: "Chicken, Meat & Fish",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-13.png",
        },
        {
            name: "Organic & Healthy Living",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-14.png",
        },
        {
            name: "Baby Care",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-15.png",
        },
        {
            name: "Pharma & Wellness",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-16.png",
        },
        {
            name: "Cleaning Essentials",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-17.png",
        },
        {
            name: "Home & Office",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-18.png",
        },
        {
            name: "Personal Care",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-19.png",
        },
        {
            name: "Pet Care",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-20.png",
        },
    ];

    const SHELVES = [
        {
            id: "dairy-bread-eggs",
            title: "Dairy, Bread & Eggs",
            items: [
                {
                    id: "d1",
                    name: "Amul Taaza Toned Fresh Milk",
                    weight: "500 ml",
                    price: 28,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/19512a.jpg?ts=1700652991",
                },
                {
                    id: "d2",
                    name: "Britannia 100% Whole Wheat Bread",
                    weight: "400 g",
                    price: 55,
                    mrp: 60,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/127031a.jpg?ts=1688811024",
                },
                {
                    id: "d3",
                    name: "Amul Fresh Malai Paneer",
                    weight: "200 g",
                    price: 92,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/329500a.jpg?ts=1687949315",
                },
                {
                    id: "d4",
                    name: "Amul Cheese Cubes",
                    weight: "200 g",
                    price: 135,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/170a.jpg?ts=1689327537",
                },
                {
                    id: "d5",
                    name: "Mother Dairy Classic Pouch Curd",
                    weight: "400 g",
                    price: 35,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/86446a.jpg?ts=1687948913",
                },
                {
                    id: "d6",
                    name: "Amul Salted Butter",
                    weight: "100 g",
                    price: 60,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/160a.jpg?ts=1689327537",
                },
                {
                    id: "d7",
                    name: "Amul Mithai Mate Condensed Milk",
                    weight: "200 g",
                    price: 66,
                    mrp: 72,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/26164a.jpg?ts=1690814323",
                },
                {
                    id: "d8",
                    name: "Britannia Vitarich Sandwich White Bread",
                    weight: "350 g",
                    price: 40,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/368150a.jpg?ts=1690813704",
                },
                {
                    id: "d9",
                    name: "Amul Cheese Slices",
                    weight: "100 g",
                    price: 85,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/125240a.jpg?ts=1688628278",
                },
                {
                    id: "d10",
                    name: "Amul Masti Curd Cup",
                    weight: "200 g",
                    price: 23,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/68554a.jpg?ts=1701174619",
                },
                {
                    id: "d11",
                    name: "Nestle Milkmaid Sweetened Condensed Milk",
                    weight: "380 g",
                    price: 144,
                    mrp: 155,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/10491a.jpg?ts=1688463545",
                },
                {
                    id: "d12",
                    name: "Amul Cheese Slices (10 pcs)",
                    weight: "200 g",
                    price: 145,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/168a.jpg?ts=1689327537",
                },
                {
                    id: "d13",
                    name: "Britannia Brown Bread",
                    weight: "400 g",
                    price: 45,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/15364a.jpg?ts=1687525088",
                },
                {
                    id: "d14",
                    name: "Mother Dairy Classic Cup Curd",
                    weight: "400 g",
                    price: 50,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/329549a.jpg?ts=1690805806",
                },
                {
                    id: "d15",
                    name: "Amul Mithai Mate Condensed Milk",
                    weight: "400 g",
                    price: 126,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/10492a.jpg?ts=1690814419",
                },
            ],
        },
        {
            id: "rolling-paper",
            title: "Rolling paper & tobacco",
            items: [
                {
                    id: "r1",
                    name: "Stash Pro Brown Rolling Paper Cones",
                    weight: "6 pieces",
                    price: 90,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/496996a.jpg?ts=1690814374",
                },
                {
                    id: "r2",
                    name: "Stash Pro Brown Rolling Paper (King Size)",
                    weight: "32 leaves",
                    price: 50,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/477311a.jpg?ts=1692701354",
                },
                {
                    id: "r3",
                    name: "Mozo Ultimate Rolling Paper with Tips",
                    weight: "32 leaves + 32 filters",
                    price: 90,
                    mrp: 100,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/478728a.jpg?ts=1690814280",
                },
                {
                    id: "r4",
                    name: "Stash Pro Brown Rolling Paper (Small)",
                    weight: "40 leaves",
                    price: 45,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/496994a.jpg?ts=1698309251",
                },
                {
                    id: "r5",
                    name: "RAW Classic King Size Slim Rolling Paper",
                    weight: "32 leaves",
                    price: 100,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/477465a.jpg?ts=1690814481",
                },
                {
                    id: "r6",
                    name: "RAW Classic Connoisseur Paper with Tips",
                    weight: "32 leaves + tips",
                    price: 150,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/477466a.jpg?ts=1690815071",
                },
                {
                    id: "r7",
                    name: "RAW Black Organic Hemp Rolling Paper",
                    weight: "32 leaves",
                    price: 120,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480944a.jpg?ts=1690815233",
                },
                {
                    id: "r8",
                    name: "Elements Ultra Thin Rice Rolling Paper",
                    weight: "32 leaves",
                    price: 120,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480951a.jpg?ts=1690814339",
                },
                {
                    id: "r9",
                    name: "Elements Wide Perforated Rolling Tips",
                    weight: "50 tips",
                    price: 50,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480940a.jpg?ts=1690813442",
                },
                {
                    id: "r10",
                    name: "RAW Classic Single Wide Rolling Paper",
                    weight: "50 leaves",
                    price: 60,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480942a.jpg?ts=1690808898",
                },
                {
                    id: "r11",
                    name: "Juicy Jay's Mello Mango Rolling Paper",
                    weight: "32 leaves",
                    price: 120,
                    mrp: 140,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480960a.jpg?ts=1690815001",
                },
                {
                    id: "r12",
                    name: "Stash Pro Super Slim Brown Rolling Paper",
                    weight: "32 leaves",
                    price: 55,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/484825a.jpg?ts=1690814502",
                },
            ],
        },
        {
            id: "hookah",
            title: "Hookah",
            items: [
                {
                    id: "h1",
                    name: "Soex Double Apple Herbal Hookah Flavor",
                    weight: "50 g",
                    price: 100,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480934a.jpg?ts=1688628164",
                },
                {
                    id: "h2",
                    name: "Soex Pan Raas Herbal Hookah Flavor",
                    weight: "50 g",
                    price: 100,
                    mrp: 120,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480935a.jpg?ts=1687523763",
                },
                {
                    id: "h3",
                    name: "Soex Brain Freeze Up Herbal Hookah Flavor",
                    weight: "50 g",
                    price: 100,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480927a.jpg?ts=1689328456",
                },
                {
                    id: "h4",
                    name: "Soex Chief Commissioner Herbal Hookah Flavor",
                    weight: "50 g",
                    price: 100,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480928a.jpg?ts=1687523762",
                },
                {
                    id: "h5",
                    name: "Soex Watermelon Herbal Hookah Flavor",
                    weight: "50 g",
                    price: 100,
                    img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/480929a.jpg?ts=1687951095",
                },
            ],
        },
    ];

    const LOCATIONS = [
        { city: "Mumbai", area: "Bandra West, Mumbai, Maharashtra, India", eta: 8 },
        { city: "New Delhi", area: "Connaught Place, New Delhi, India", eta: 9 },
        { city: "Bengaluru", area: "Indiranagar, Bengaluru, Karnataka, India", eta: 10 },
        { city: "Gurugram", area: "DLF Cyber City, Gurugram, Haryana, India", eta: 8 },
        { city: "Hyderabad", area: "Jubilee Hills, Hyderabad, Telangana, India", eta: 11 },
        { city: "Pune", area: "Koregaon Park, Pune, Maharashtra, India", eta: 12 },
    ];

    const SEARCH_SUGGESTIONS = [
        'Search "milk"',
        'Search "bread"',
        'Search "paneer"',
        'Search "butter"',
        'Search "cheese"',
        'Search "curd"',
        'Search "rolling paper"',
        'Search "hookah"',
    ];

    // Flatten product lookup map
    const PRODUCT_MAP = new Map();
    SHELVES.forEach((shelf) => {
        shelf.items.forEach((item) => {
            PRODUCT_MAP.set(item.id, { ...item, category: shelf.title });
        });
    });

    // State
    let cart = loadCart();
    let currentLocation = loadLocation();
    let searchQuery = "";
    let toastTimer = null;

    // Elements
    const categoryGrid = document.getElementById("categoryGrid");
    const productShelves = document.getElementById("productShelves");
    const homeFeed = document.getElementById("homeFeed");
    const searchResultsSection = document.getElementById("searchResultsSection");
    const searchResultsTitle = document.getElementById("searchResultsTitle");
    const searchResultsGrid = document.getElementById("searchResultsGrid");
    const searchEmpty = document.getElementById("searchEmpty");
    const clearSearchLink = document.getElementById("clearSearchLink");

    const siteHeader = document.getElementById("siteHeader");
    const mobileSearchSticky = document.getElementById("mobileSearchSticky");
    const searchInputDesktop = document.getElementById("searchInputDesktop");
    const searchInputMobile = document.getElementById("searchInputMobile");
    const searchClearDesktop = document.getElementById("searchClearDesktop");
    const searchClearMobile = document.getElementById("searchClearMobile");
    const searchTickerDesktop = document.getElementById("searchTickerDesktop");
    const searchTickerMobile = document.getElementById("searchTickerMobile");
    const searchSuggestionsDesktop = document.getElementById("searchSuggestionsDesktop");
    const searchMicBtn = document.getElementById("searchMicBtn");
    const searchMicDivider = document.getElementById("searchMicDivider");

    const deliveryEtaEl = document.getElementById("deliveryEta");
    const deliveryLocationEl = document.getElementById("deliveryLocation");
    const locationTrigger = document.getElementById("locationTrigger");
    const locationModal = document.getElementById("locationModal");
    const closeLocationBtn = document.getElementById("closeLocationBtn");
    const detectLocationBtn = document.getElementById("detectLocationBtn");
    const locationSearchInput = document.getElementById("locationSearchInput");
    const locationList = document.getElementById("locationList");

    const loginBtn = document.getElementById("loginBtn");
    const mobileProfileBtn = document.getElementById("mobileProfileBtn");
    const loginModal = document.getElementById("loginModal");
    const closeLoginBtn = document.getElementById("closeLoginBtn");
    const loginForm = document.getElementById("loginForm");
    const phoneInput = document.getElementById("phoneInput");
    const loginError = document.getElementById("loginError");

    const cartBtn = document.getElementById("cartBtn");
    const cartBtnContent = document.getElementById("cartBtnContent");
    const mobileCartBar = document.getElementById("mobileCartBar");
    const mobileCartCount = document.getElementById("mobileCartCount");
    const mobileCartTotal = document.getElementById("mobileCartTotal");

    const cartDrawer = document.getElementById("cartDrawer");
    const closeCartBtn = document.getElementById("closeCartBtn");
    const cartDrawerBody = document.getElementById("cartDrawerBody");
    const cartDrawerFooter = document.getElementById("cartDrawerFooter");
    const checkoutGrandTotal = document.getElementById("checkoutGrandTotal");
    const cartCheckoutBtn = document.getElementById("cartCheckoutBtn");

    const overlay = document.getElementById("overlay");
    const toastEl = document.getElementById("toast");

    // Persistence helpers
    function loadCart() {
        try {
            const raw = localStorage.getItem("blinkit_clone_cart");
            return raw ? JSON.parse(raw) : {};
        } catch {
            return {};
        }
    }

    function saveCart() {
        try {
            localStorage.setItem("blinkit_clone_cart", JSON.stringify(cart));
        } catch {
            // Ignore storage errors in restricted contexts
        }
    }

    function loadLocation() {
        try {
            const raw = localStorage.getItem("blinkit_clone_location");
            return raw ? JSON.parse(raw) : { city: "Mumbai", area: "Mumbai, Maharashtra, India", eta: 8 };
        } catch {
            return { city: "Mumbai", area: "Mumbai, Maharashtra, India", eta: 8 };
        }
    }

    function saveLocation() {
        try {
            localStorage.setItem("blinkit_clone_location", JSON.stringify(currentLocation));
        } catch {
            // Ignore
        }
    }

    // UI helpers
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function showToast(message) {
        toastEl.textContent = message;
        toastEl.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.hidden = true;
        }, 2400);
    }

    function getCartStats() {
        let count = 0;
        let subtotal = 0;
        let mrpTotal = 0;
        Object.entries(cart).forEach(([id, qty]) => {
            const product = PRODUCT_MAP.get(id);
            if (!product || qty <= 0) return;
            count += qty;
            subtotal += product.price * qty;
            mrpTotal += (product.mrp || product.price) * qty;
        });
        const delivery = count === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
        const handling = count === 0 ? 0 : HANDLING_CHARGE;
        return {
            count,
            subtotal,
            savings: mrpTotal - subtotal,
            delivery,
            handling,
            grandTotal: subtotal + delivery + handling,
        };
    }

    // Render Categories
    function renderCategories() {
        categoryGrid.innerHTML = CATEGORIES.map((cat) => {
            const href = cat.target || "#category-grid";
            const toastAttr = cat.target ? "" : ` data-toast="${escapeHtml(cat.name)} — demo shelf coming soon"`;
            return `<a href="${href}" class="category-tile"${toastAttr} aria-label="${escapeHtml(cat.name)}">
                <img src="${cat.img}" alt="${escapeHtml(cat.name)}">
            </a>`;
        }).join("");
    }

    // Product card markup
    function renderActionControl(id) {
        const qty = cart[id] || 0;
        if (qty <= 0) {
            return `<button type="button" class="add-btn" data-action="add" data-id="${id}" aria-label="Add ${escapeHtml(
                PRODUCT_MAP.get(id)?.name || "item"
            )} to cart">ADD</button>`;
        }
        return `<div class="qty-stepper" role="group" aria-label="Quantity controls">
            <button type="button" data-action="dec" data-id="${id}" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-value">${qty}</span>
            <button type="button" data-action="inc" data-id="${id}" aria-label="Increase quantity">+</button>
        </div>`;
    }

    function renderProductCard(item) {
        const discountPct =
            item.mrp && item.mrp > item.price ? Math.round(((item.mrp - item.price) / item.mrp) * 100) : 0;
        const badgeHtml = discountPct > 0 ? `<span class="offer-badge">${discountPct}%<br>OFF</span>` : "";
        const mrpHtml = item.mrp ? `<span class="price-mrp">&#8377;${item.mrp}</span>` : "";
        return `<article class="product-card" data-product-id="${item.id}">
            ${badgeHtml}
            <div class="product-img-wrap">
                <img src="${item.img}" alt="${escapeHtml(item.name)}">
            </div>
            <span class="eta-pill">
                <img src="${ETA_ICON}" alt="" aria-hidden="true">
                ${currentLocation.eta} MINS
            </span>
            <h3 class="product-title">${escapeHtml(item.name)}</h3>
            <p class="product-weight">${escapeHtml(item.weight)}</p>
            <div class="product-footer">
                <div class="price-block">
                    <span class="price-current">&#8377;${item.price}</span>
                    ${mrpHtml}
                </div>
                <div class="card-action-slot" data-slot-id="${item.id}">
                    ${renderActionControl(item.id)}
                </div>
            </div>
        </article>`;
    }

    // Render Shelves
    function renderShelves() {
        productShelves.innerHTML = SHELVES.map(
            (shelf) => `<section class="shelf-section" id="${shelf.id}">
                <div class="section-header">
                    <h2 class="section-title">${escapeHtml(shelf.title)}</h2>
                    <button type="button" class="see-all-btn" data-toggle-shelf="${shelf.id}">see all</button>
                </div>
                <div class="carousel-wrapper">
                    <button type="button" class="carousel-arrow carousel-arrow-prev" data-target="track-${shelf.id}" aria-label="Scroll ${escapeHtml(shelf.title)} left" hidden>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>
                    <div class="products-track" id="track-${shelf.id}">
                        ${shelf.items.map(renderProductCard).join("")}
                    </div>
                    <button type="button" class="carousel-arrow carousel-arrow-next" data-target="track-${shelf.id}" aria-label="Scroll ${escapeHtml(shelf.title)} right">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>
                </div>
            </section>`
        ).join("");

        updateAllCarouselArrows();
    }

    // Update all action controls + cart button + mobile cart bar + drawer
    function syncCartUI(updatedId) {
        if (updatedId) {
            document.querySelectorAll(`[data-slot-id="${updatedId}"]`).forEach((slot) => {
                slot.innerHTML = renderActionControl(updatedId);
            });
        } else {
            document.querySelectorAll("[data-slot-id]").forEach((slot) => {
                slot.innerHTML = renderActionControl(slot.dataset.slotId);
            });
        }

        const stats = getCartStats();
        const itemLabel = stats.count === 1 ? "1 item" : `${stats.count} items`;

        if (stats.count === 0) {
            cartBtn.classList.add("is-empty");
            cartBtnContent.innerHTML = `<span class="cart-btn-label">My Cart</span>`;
            mobileCartBar.hidden = true;
            document.body.classList.remove("has-cart-items");
        } else {
            cartBtn.classList.remove("is-empty");
            cartBtnContent.innerHTML = `<span class="cart-btn-count">${itemLabel}</span><span class="cart-btn-total">&#8377;${stats.subtotal}</span>`;
            mobileCartCount.textContent = itemLabel;
            mobileCartTotal.textContent = `₹${stats.subtotal}`;
            mobileCartBar.hidden = false;
            document.body.classList.add("has-cart-items");
        }

        renderCartDrawer(stats);
    }

    function renderCartDrawer(stats) {
        if (stats.count === 0) {
            cartDrawerFooter.hidden = true;
            cartDrawerBody.innerHTML = `<div class="cart-empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="9" cy="20" r="1.4" />
                    <circle cx="18" cy="20" r="1.4" />
                    <path d="M3 4h2.5l2.2 10.6a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.1L21 8H6.3" />
                </svg>
                <h3>You don't have any items in your cart</h3>
                <p>Your favourite items are just a click away</p>
                <button type="button" class="cart-empty-cta" id="startShoppingBtn">Start Shopping</button>
            </div>`;
            return;
        }

        const itemsHtml = Object.entries(cart)
            .filter(([id, qty]) => qty > 0 && PRODUCT_MAP.has(id))
            .map(([id, qty]) => {
                const p = PRODUCT_MAP.get(id);
                return `<div class="cart-item-row">
                    <img src="${p.img}" alt="${escapeHtml(p.name)}" class="cart-item-thumb">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${escapeHtml(p.name)}</div>
                        <div class="cart-item-weight">${escapeHtml(p.weight)}</div>
                        <div class="cart-item-price">&#8377;${p.price * qty}</div>
                    </div>
                    <div class="qty-stepper" role="group" aria-label="Quantity controls">
                        <button type="button" data-action="dec" data-id="${id}" aria-label="Decrease quantity">&minus;</button>
                        <span class="qty-value">${qty}</span>
                        <button type="button" data-action="inc" data-id="${id}" aria-label="Increase quantity">+</button>
                    </div>
                </div>`;
            })
            .join("");

        const itemWord = stats.count === 1 ? "item" : "items";
        const savingsHtml =
            stats.savings > 0
                ? `<div class="savings-pill">Your total savings on this order: &#8377;${stats.savings}</div>`
                : "";
        const nudgeHtml =
            stats.subtotal < FREE_DELIVERY_THRESHOLD
                ? `<div class="free-delivery-nudge">Add items worth &#8377;${
                      FREE_DELIVERY_THRESHOLD - stats.subtotal
                  } more for FREE delivery</div>`
                : "";

        cartDrawerBody.innerHTML = `<div class="cart-card">
                <div class="cart-delivery-banner">
                    <div class="cart-delivery-icon">
                        <img src="${ETA_ICON}" alt="" aria-hidden="true">
                    </div>
                    <div class="cart-delivery-meta">
                        <strong>Delivery in ${currentLocation.eta} minutes</strong>
                        <span>Shipment of ${stats.count} ${itemWord}</span>
                    </div>
                </div>
                ${itemsHtml}
            </div>
            <div class="cart-card">
                <h3 class="bill-title">Bill details</h3>
                <div class="bill-row">
                    <span>Items total</span>
                    <span>&#8377;${stats.subtotal}</span>
                </div>
                <div class="bill-row${stats.delivery === 0 ? " bill-free" : ""}">
                    <span>Delivery charge</span>
                    <span>${stats.delivery === 0 ? "FREE" : `&#8377;${stats.delivery}`}</span>
                </div>
                <div class="bill-row">
                    <span>Handling charge</span>
                    <span>&#8377;${stats.handling}</span>
                </div>
                <div class="bill-row bill-total">
                    <span>Grand total</span>
                    <span>&#8377;${stats.grandTotal}</span>
                </div>
                ${savingsHtml}
                ${nudgeHtml}
            </div>`;

        checkoutGrandTotal.textContent = `₹${stats.grandTotal}`;
        cartDrawerFooter.hidden = false;
    }

    function updateCartQty(id, delta) {
        const current = cart[id] || 0;
        const next = Math.max(0, current + delta);
        if (next === 0) {
            delete cart[id];
        } else {
            cart[id] = next;
        }
        saveCart();
        syncCartUI(id);
        if (delta > 0) {
            cartBtn.classList.remove("is-bouncing");
            void cartBtn.offsetWidth;
            cartBtn.classList.add("is-bouncing");
        }
    }

    // Carousel arrows logic
    function updateCarouselArrows(track) {
        if (!track) return;
        const wrapper = track.closest(".carousel-wrapper");
        if (!wrapper) return;
        const prevBtn = wrapper.querySelector(".carousel-arrow-prev");
        const nextBtn = wrapper.querySelector(".carousel-arrow-next");
        if (!prevBtn || !nextBtn) return;

        if (track.classList.contains("is-expanded")) {
            prevBtn.hidden = true;
            nextBtn.hidden = true;
            return;
        }

        const maxScroll = track.scrollWidth - track.clientWidth;
        prevBtn.hidden = track.scrollLeft <= 4;
        nextBtn.hidden = maxScroll <= 4 || track.scrollLeft >= maxScroll - 4;
    }

    function updateAllCarouselArrows() {
        document.querySelectorAll(".promo-track, .products-track").forEach((track) => {
            updateCarouselArrows(track);
            if (!track.dataset.scrollBound) {
                track.dataset.scrollBound = "true";
                track.addEventListener("scroll", () => updateCarouselArrows(track), { passive: true });
            }
        });
    }

    // Live Search
    function applySearch(value) {
        searchQuery = value;
        if (searchInputDesktop.value !== value) searchInputDesktop.value = value;
        if (searchInputMobile.value !== value) searchInputMobile.value = value;

        const trimmed = value.trim().toLowerCase();
        const hasValue = value.length > 0;
        searchClearDesktop.hidden = !hasValue;
        searchClearMobile.hidden = !hasValue;
        searchTickerDesktop.hidden = hasValue;
        searchTickerMobile.hidden = hasValue;
        searchMicBtn.hidden = hasValue;
        searchMicDivider.hidden = hasValue;
        if (hasValue) searchSuggestionsDesktop.hidden = true;

        if (!trimmed) {
            homeFeed.hidden = false;
            searchResultsSection.hidden = true;
            updateAllCarouselArrows();
            return;
        }

        const matches = Array.from(PRODUCT_MAP.values()).filter(
            (p) =>
                p.name.toLowerCase().includes(trimmed) ||
                p.category.toLowerCase().includes(trimmed) ||
                p.weight.toLowerCase().includes(trimmed)
        );

        homeFeed.hidden = true;
        searchResultsSection.hidden = false;
        searchResultsTitle.textContent = `Showing ${matches.length} result${matches.length === 1 ? "" : "s"} for "${value.trim()}"`;

        if (matches.length === 0) {
            searchResultsGrid.innerHTML = "";
            searchEmpty.hidden = false;
        } else {
            searchEmpty.hidden = true;
            searchResultsGrid.innerHTML = matches.map(renderProductCard).join("");
        }
    }

    function cycleTicker(tickerEl, text) {
        const span = tickerEl.querySelector(".search-ticker-text");
        if (!span) return;
        span.classList.add("is-exit");
        setTimeout(() => {
            span.textContent = text;
            span.classList.remove("is-exit");
            span.classList.add("is-enter");
            void span.offsetWidth;
            span.classList.remove("is-enter");
        }, 240);
    }

    function startPlaceholderRotation() {
        let idx = 0;
        setInterval(() => {
            if (searchQuery || document.activeElement === searchInputDesktop || document.activeElement === searchInputMobile) {
                return;
            }
            idx = (idx + 1) % SEARCH_SUGGESTIONS.length;
            cycleTicker(searchTickerDesktop, SEARCH_SUGGESTIONS[idx]);
            cycleTicker(searchTickerMobile, SEARCH_SUGGESTIONS[idx]);
        }, 2600);
    }

    // Location Modal
    function applyLocationUI() {
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        deliveryEtaEl.textContent = isMobile
            ? `${currentLocation.eta} minutes`
            : `Delivery in ${currentLocation.eta} minutes`;
        deliveryLocationEl.textContent = currentLocation.area;
        document.querySelectorAll(".eta-pill").forEach((pill) => {
            pill.innerHTML = `<img src="${ETA_ICON}" alt="" aria-hidden="true"> ${currentLocation.eta} MINS`;
        });
    }

    function renderLocationList(filter = "") {
        const q = filter.trim().toLowerCase();
        const filtered = LOCATIONS.filter(
            (loc) => loc.city.toLowerCase().includes(q) || loc.area.toLowerCase().includes(q)
        );
        if (filtered.length === 0) {
            locationList.innerHTML = `<p style="font-size:13px;color:#666;padding:8px 2px;">No matching areas found.</p>`;
            return;
        }
        locationList.innerHTML = filtered
            .map((loc) => {
                const active = loc.area === currentLocation.area ? " is-active" : "";
                return `<button type="button" class="location-option${active}" data-city="${escapeHtml(loc.city)}">
                    <span>
                        <strong>${escapeHtml(loc.city)}</strong>
                        <small>${escapeHtml(loc.area)}</small>
                    </span>
                    <span class="location-eta-chip">${loc.eta} MINS</span>
                </button>`;
            })
            .join("");
    }

    // Overlay / Modal Manager
    function closeAllOverlays() {
        cartDrawer.hidden = true;
        locationModal.hidden = true;
        loginModal.hidden = true;
        overlay.hidden = true;
        document.body.classList.remove("no-scroll");
    }

    function openPanel(panel) {
        closeAllOverlays();
        overlay.hidden = false;
        panel.hidden = false;
        document.body.classList.add("no-scroll");
    }

    // Delegated Click Handling
    document.addEventListener("click", (e) => {
        const actionBtn = e.target.closest("[data-action]");
        if (actionBtn) {
            const id = actionBtn.dataset.id;
            const action = actionBtn.dataset.action;
            if (action === "add" || action === "inc") {
                updateCartQty(id, 1);
            } else if (action === "dec") {
                updateCartQty(id, -1);
            }
            return;
        }

        const arrowBtn = e.target.closest(".carousel-arrow");
        if (arrowBtn) {
            const track = document.getElementById(arrowBtn.dataset.target);
            if (!track) return;
            const dir = arrowBtn.classList.contains("carousel-arrow-next") ? 1 : -1;
            track.scrollBy({ left: dir * Math.max(track.clientWidth * 0.78, 360), behavior: "smooth" });
            return;
        }

        const toggleBtn = e.target.closest("[data-toggle-shelf]");
        if (toggleBtn) {
            const shelfId = toggleBtn.dataset.toggleShelf;
            const track = document.getElementById(`track-${shelfId}`);
            if (!track) return;
            const expanded = track.classList.toggle("is-expanded");
            toggleBtn.textContent = expanded ? "show less" : "see all";
            updateCarouselArrows(track);
            return;
        }

        const toastLink = e.target.closest("[data-toast]");
        if (toastLink) {
            showToast(toastLink.dataset.toast);
            return;
        }

        if (e.target.closest("#startShoppingBtn")) {
            closeAllOverlays();
            return;
        }

        const locOption = e.target.closest(".location-option");
        if (locOption) {
            const selected = LOCATIONS.find((l) => l.city === locOption.dataset.city);
            if (selected) {
                currentLocation = selected;
                saveLocation();
                applyLocationUI();
                syncCartUI();
                closeAllOverlays();
                showToast(`Delivery location set to ${selected.city} (${selected.eta} mins)`);
            }
        }
    });

    // Direct bindings
    searchInputDesktop.addEventListener("input", (e) => applySearch(e.target.value));
    searchInputMobile.addEventListener("input", (e) => applySearch(e.target.value));
    searchInputDesktop.addEventListener("focus", () => {
        if (!searchQuery) searchSuggestionsDesktop.hidden = false;
    });
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-desktop")) {
            searchSuggestionsDesktop.hidden = true;
        }
    });
    searchSuggestionsDesktop.addEventListener("click", (e) => {
        const chip = e.target.closest(".search-chip");
        if (!chip) return;
        applySearch(chip.dataset.query);
        searchSuggestionsDesktop.hidden = true;
    });
    searchMicBtn.addEventListener("click", () => {
        showToast("Voice search is unavailable in this demo");
        searchInputMobile.focus();
    });
    searchClearDesktop.addEventListener("click", () => {
        applySearch("");
        searchInputDesktop.focus();
    });
    searchClearMobile.addEventListener("click", () => {
        applySearch("");
        searchInputMobile.focus();
    });
    clearSearchLink.addEventListener("click", () => applySearch(""));

    window.addEventListener(
        "scroll",
        () => {
            const scrolled = window.scrollY > 8;
            siteHeader.classList.toggle("is-scrolled", scrolled);
            mobileSearchSticky.classList.toggle("is-scrolled", window.scrollY > 56);
        },
        { passive: true }
    );

    cartBtn.addEventListener("click", () => openPanel(cartDrawer));
    mobileCartBar.addEventListener("click", () => openPanel(cartDrawer));
    closeCartBtn.addEventListener("click", closeAllOverlays);

    locationTrigger.addEventListener("click", () => {
        locationSearchInput.value = "";
        renderLocationList();
        openPanel(locationModal);
    });
    closeLocationBtn.addEventListener("click", closeAllOverlays);
    locationSearchInput.addEventListener("input", (e) => renderLocationList(e.target.value));
    detectLocationBtn.addEventListener("click", () => {
        currentLocation = LOCATIONS[0];
        saveLocation();
        applyLocationUI();
        syncCartUI();
        closeAllOverlays();
        showToast("Detected Bandra West, Mumbai (8 mins)");
    });

    loginBtn.addEventListener("click", () => {
        loginError.hidden = true;
        openPanel(loginModal);
        setTimeout(() => phoneInput.focus(), 60);
    });
    mobileProfileBtn.addEventListener("click", () => {
        loginError.hidden = true;
        openPanel(loginModal);
        setTimeout(() => phoneInput.focus(), 60);
    });
    closeLoginBtn.addEventListener("click", closeAllOverlays);
    cartCheckoutBtn.addEventListener("click", () => {
        loginError.hidden = true;
        openPanel(loginModal);
    });

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const digits = phoneInput.value.replace(/\D/g, "");
        if (digits.length !== 10) {
            loginError.textContent = "Please enter a valid 10-digit mobile number.";
            loginError.hidden = false;
            return;
        }
        loginError.hidden = true;
        phoneInput.value = "";
        closeAllOverlays();
        showToast(`OTP sent to +91 ${digits} (demo)`);
    });

    overlay.addEventListener("click", closeAllOverlays);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAllOverlays();
    });

    window.addEventListener("resize", () => {
        applyLocationUI();
        updateAllCarouselArrows();
    });

    // Boot
    renderCategories();
    renderShelves();
    applyLocationUI();
    syncCartUI();
    startPlaceholderRotation();
})();
