/* ==========================================
   LUMIERE LANE | LUXURY PORTAL SCRIPT
   ========================================== */

// ------------------------------------------
// 1. DATABASE & INITIAL STATE
// ------------------------------------------

const PRODUCTS = [
    {
        id: 1,
        name: "Aurelia Noir",
        category: "women",
        family: "Oriental",
        price: 145,
        rating: 4.8,
        reviewsCount: 24,
        image: "assets/aurelia_noir.png",
        description: "A rich, mysterious floral oriental scent that develops beautifully. Capturing the essence of night jasmine, warm vanilla pods, and dark cedarwood. Formulated for the bold who embrace the night.",
        topNotes: ["Pear", "Pink Pepper", "Orange Blossom"],
        topDesc: "The initial sparkling impression. Lasts 15-30 minutes.",
        heartNotes: ["Coffee", "Jasmine", "Bitter Almond"],
        heartDesc: "The rich, signature core of the perfume. Lasts 2-4 hours.",
        baseNotes: ["Vanilla", "Patchouli", "Cedarwood"],
        baseDesc: "The deep, heavy base notes that cling to the skin. Lasts 12+ hours."
    },
    {
        id: 2,
        name: "L'Homme Celeste",
        category: "men",
        family: "Woody",
        price: 160,
        rating: 4.9,
        reviewsCount: 18,
        image: "assets/homme_celeste.png",
        description: "A sophisticated, fresh woody trail. The contrast of crisp Calabrian bergamot and dry vetiver, anchored by warm, deep ambroxan. Clean, masculine, and highly enduring.",
        topNotes: ["Calabrian Bergamot", "Sichuan Pepper"],
        topDesc: "Bright citrus and sharp spices. Lasts 15-30 minutes.",
        heartNotes: ["Lavender", "Vetiver", "Patchouli"],
        heartDesc: "Earthy, herbaceous, and aromatic. Lasts 2-4 hours.",
        baseNotes: ["Ambroxan", "Cedarwood", "Labdanum"],
        baseDesc: "Warm wood resins and metallic warmth. Lasts 12+ hours."
    },
    {
        id: 3,
        name: "Ambre Mystique",
        category: "unisex",
        family: "Oriental",
        price: 185,
        rating: 4.7,
        reviewsCount: 32,
        image: "assets/ambre_mystique.png",
        description: "An opulent, warm amber spicy blend. A tribute to ancient incense trails, layered with wild honey and high-grade agarwood (oud). Indulgently unisex, sweet, smoky, and comforting.",
        topNotes: ["Incense", "Wild Honey", "Saffron"],
        topDesc: "Rich smokiness and sweet nectar. Lasts 15-30 minutes.",
        heartNotes: ["Damascan Rose", "Sandalwood", "Oud"],
        heartDesc: "Deep, floral and intense woods. Lasts 2-4 hours.",
        baseNotes: ["Warm Amber", "Madagascar Vanilla", "Soft Leather"],
        baseDesc: "Sensual amber warmth and leathery musk. Lasts 12+ hours."
    },
    {
        id: 4,
        name: "Verde Essence",
        category: "unisex",
        family: "Citrus",
        price: 130,
        rating: 4.6,
        reviewsCount: 15,
        image: "assets/verde_essence.png",
        description: "A bright, clean citrus aromatic escape. The zesty tang of key limes and Sicilian mandarin, rounded by fresh basil and wild thyme. Pure botanical crispness.",
        topNotes: ["Lime Zest", "Sicilian Mandarin", "Fresh Basil"],
        topDesc: "Crisp botanical citrus. Lasts 15-30 minutes.",
        heartNotes: ["White Lilac", "Iris", "Thyme"],
        heartDesc: "Delicate spring blooms and herbal notes. Lasts 2-4 hours.",
        baseNotes: ["Vetiver", "Patchouli", "Oakmoss"],
        baseDesc: "Damp earth, forest floor, and dry grasses. Lasts 12+ hours."
    }
];

// Initial reviews database (saved to local storage)
const DEFAULT_REVIEWS = [
    {
        productId: 1,
        author: "Eleanor V.",
        rating: 5,
        title: "Absolute masterpiece!",
        body: "The coffee and vanilla combination in Aurelia Noir is intoxicating. I get compliments every single time I wear it. The longevity is incredible, easily lasts all day and into the night.",
        date: "May 12, 2026"
    },
    {
        productId: 1,
        author: "Sophia R.",
        rating: 4,
        title: "Sensual and mysterious",
        body: "Very nice sillage. It starts quite sweet with the pear but dries down into a beautiful dark woody patchouli scent. Love the luxury bottle design too.",
        date: "May 08, 2026"
    },
    {
        productId: 2,
        author: "Marcus K.",
        rating: 5,
        title: "Perfect daily signature",
        body: "L'Homme Celeste is fresh yet masculine. The amber and vetiver drydown is superb. Perfect for the office or evening events. It has a beautiful projecting sillage.",
        date: "May 20, 2026"
    },
    {
        productId: 3,
        author: "Liam H.",
        rating: 5,
        title: "Oud and Honey perfection",
        body: "I am a collector, and Ambre Mystique holds its ground with niche perfumes costing double. The saffron and honey top note is breathtaking. Completely unisex.",
        date: "May 18, 2026"
    },
    {
        productId: 4,
        author: "Clara M.",
        rating: 4,
        title: "So clean and refreshing!",
        body: "Verde Essence is my go-to summer scent. It smells like a luxury greenhouse in the morning. Citrusy but grounded nicely by the oakmoss.",
        date: "April 29, 2026"
    }
];

// App state variables
let state = {
    cart: [],
    wishlist: [],
    reviews: [],
    currentUser: null,
    currentView: "home",
    selectedProductId: null,
    selectedSize: "100ml", // default size selection
    quizAnswers: {},
    currentQuizSlide: 0
};

// ------------------------------------------
// 2. STATE MANAGER & PERSISTENCE
// ------------------------------------------

function initApp() {
    // Load local storage
    const storedCart = localStorage.getItem("lumiere_cart");
    const storedWishlist = localStorage.getItem("lumiere_wishlist");
    const storedReviews = localStorage.getItem("lumiere_reviews");
    const storedUser = localStorage.getItem("lumiere_user");

    if (storedCart) state.cart = JSON.parse(storedCart);
    if (storedWishlist) state.wishlist = JSON.parse(storedWishlist);
    
    if (storedReviews) {
        state.reviews = JSON.parse(storedReviews);
    } else {
        state.reviews = DEFAULT_REVIEWS;
        localStorage.setItem("lumiere_reviews", JSON.stringify(DEFAULT_REVIEWS));
    }

    if (storedUser) {
        state.currentUser = JSON.parse(storedUser);
        updateUserUI();
    }

    // Initial render
    renderFeaturedProducts();
    renderCatalog();
    updateCartCount();
    updateWishlistCount();

    // Check URL parameters (if any, like shop or detail)
    const hash = window.location.hash.replace("#", "");
    if (hash) {
        const parts = hash.split("-");
        if (parts[0] === "detail" && parts[1]) {
            viewProductDetail(parseInt(parts[1]));
        } else if (["home", "shop", "quiz", "account"].includes(hash)) {
            navigateTo(hash);
        }
    }

    setupEventListeners();
}

function saveState(key) {
    if (key === "cart") localStorage.setItem("lumiere_cart", JSON.stringify(state.cart));
    if (key === "wishlist") localStorage.setItem("lumiere_wishlist", JSON.stringify(state.wishlist));
    if (key === "user") localStorage.setItem("lumiere_user", JSON.stringify(state.currentUser));
    if (key === "reviews") localStorage.setItem("lumiere_reviews", JSON.stringify(state.reviews));
}

// ------------------------------------------
// 3. NAVIGATION & LIGHTWEIGHT ROUTING
// ------------------------------------------

function navigateTo(viewId) {
    state.currentView = viewId;
    
    // Toggle active classes on sections
    document.querySelectorAll(".page-section").forEach(sec => {
        sec.classList.remove("active");
    });
    
    const targetSection = document.getElementById(`${viewId}-section`);
    if (targetSection) {
        targetSection.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Toggle active state on header navigation links
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("data-target") === viewId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Update URL hash
    window.location.hash = viewId;

    // Specially handle account view updates
    if (viewId === "account") {
        updateUserUI();
    }
}

// ------------------------------------------
// 4. TEMPLATE RENDERING (CATALOG & HOMEPAGE)
// ------------------------------------------

function renderFeaturedProducts() {
    const grid = document.getElementById("featured-products-grid");
    if (!grid) return;
    
    // Show 3 products as featured
    const featuredList = PRODUCTS.slice(0, 3);
    
    grid.innerHTML = featuredList.map(prod => getProductCardHtml(prod)).join("");
}

function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    // Get filter inputs
    const searchVal = document.getElementById("sidebar-search-input").value.toLowerCase();
    
    const categoryCheckboxes = document.querySelectorAll("input[name='category']:checked");
    const activeCategories = Array.from(categoryCheckboxes).map(cb => cb.value);

    const familyCheckboxes = document.querySelectorAll("input[name='family']:checked");
    const activeFamilies = Array.from(familyCheckboxes).map(cb => cb.value);

    const maxPrice = parseInt(document.getElementById("price-range").value);

    // Apply filtering
    let filtered = PRODUCTS.filter(prod => {
        const matchesSearch = prod.name.toLowerCase().includes(searchVal) || 
                              prod.description.toLowerCase().includes(searchVal) ||
                              prod.family.toLowerCase().includes(searchVal);
        
        const matchesCategory = activeCategories.length === 0 || activeCategories.includes(prod.category);
        const matchesFamily = activeFamilies.length === 0 || activeFamilies.includes(prod.family);
        const matchesPrice = prod.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesFamily && matchesPrice;
    });

    // Apply sorting
    const sortVal = document.getElementById("sort-select").value;
    if (sortVal === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // Display count
    document.getElementById("results-count").textContent = `Showing ${filtered.length} creations`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 50px 0; color: var(--text-secondary);">
                <i class="fa-solid fa-cloud-rain" style="font-size: 2.5rem; color: var(--accent-gold); margin-bottom: 15px; display: block;"></i>
                <p>No olfactory signatures match your current filters.</p>
            </div>
        `;
    } else {
        grid.innerHTML = filtered.map(prod => getProductCardHtml(prod)).join("");
    }
}

function getProductCardHtml(prod) {
    const isWishlisted = state.wishlist.includes(prod.id);
    const wishlistClass = isWishlisted ? "card-wishlist-btn active" : "card-wishlist-btn";
    const wishlistIcon = isWishlisted ? "fa-solid fa-heart" : "fa-regular fa-heart";
    
    // Average ratings calculated dynamically based on updated reviews
    const avgRating = getAverageRating(prod.id);
    const reviewsCount = state.reviews.filter(r => r.productId === prod.id).length;

    return `
        <div class="product-card" data-id="${prod.id}">
            <div class="card-img-wrapper" onclick="viewProductDetail(${prod.id})">
                <img src="${prod.image}" alt="${prod.name}" loading="lazy">
                <span class="card-badge">${prod.category}</span>
            </div>
            <button class="${wishlistClass}" data-id="${prod.id}" aria-label="Add to Wishlist" onclick="toggleWishlist(${prod.id})">
                <i class="${wishlistIcon}"></i>
            </button>
            <div class="card-content">
                <span class="card-family">${prod.family} Family</span>
                <h3 class="card-title" onclick="viewProductDetail(${prod.id})">${prod.name}</h3>
                <div class="card-rating">
                    <div class="stars">
                        ${getStarsHtml(avgRating)}
                    </div>
                    <span class="rating-avg">${avgRating.toFixed(1)}</span>
                    <span class="rating-count">(${reviewsCount})</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">$${prod.price}</span>
                    <button class="card-btn" onclick="quickAddToCart(${prod.id})" aria-label="Add to Cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getStarsHtml(rating) {
    let stars = "";
    const floor = Math.floor(rating);
    const half = rating - floor >= 0.4;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= floor) {
            stars += `<i class="fa-solid fa-star"></i>`;
        } else if (i === floor + 1 && half) {
            stars += `<i class="fa-solid fa-star-half-stroke"></i>`;
        } else {
            stars += `<i class="fa-regular fa-star"></i>`;
        }
    }
    return stars;
}

// ------------------------------------------
// 5. PRODUCT DETAIL VIEW & ACCORDION NOTES
// ------------------------------------------

function viewProductDetail(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    state.selectedProductId = productId;
    state.selectedSize = "100ml"; // reset size select
    
    const layout = document.getElementById("product-detail-layout");
    if (!layout) return;

    const isWishlisted = state.wishlist.includes(prod.id);
    const wishlistClass = isWishlisted ? "detail-wishlist-btn active" : "detail-wishlist-btn";
    const wishlistIcon = isWishlisted ? "fa-solid fa-heart" : "fa-regular fa-heart";

    // Set prices for options
    const price50 = prod.price - 30;
    const price100 = prod.price;
    const price200 = prod.price + 60;

    layout.innerHTML = `
        <!-- Main Product Image -->
        <div class="detail-gallery">
            <div class="detail-img-main">
                <img src="${prod.image}" alt="${prod.name}" id="detail-main-img-element">
            </div>
        </div>

        <!-- Info Details Panel -->
        <div class="detail-info">
            <span class="detail-category">${prod.category} collection</span>
            <h1 class="detail-title">${prod.name}</h1>
            
            <div class="detail-meta-row">
                <span class="family-label">${prod.family} Olfactory Profile</span>
                <div class="stars">
                    ${getStarsHtml(getAverageRating(prod.id))}
                </div>
                <span class="rating-avg" style="font-weight: 600;">${getAverageRating(prod.id).toFixed(1)}</span>
            </div>

            <p class="detail-description">${prod.description}</p>

            <!-- Size Selector -->
            <div class="detail-size-selector">
                <span class="selector-label">Size Selection</span>
                <div class="size-options">
                    <button class="size-opt" data-size="50ml" data-price="${price50}" onclick="selectProductSize('50ml', ${price50})">50 ml</button>
                    <button class="size-opt active" data-size="100ml" data-price="${price100}" onclick="selectProductSize('100ml', ${price100})">100 ml</button>
                    <button class="size-opt" data-size="200ml" data-price="${price200}" onclick="selectProductSize('200ml', ${price200})">200 ml</button>
                </div>
            </div>

            <!-- Price and Cart Add button -->
            <div class="detail-action-row">
                <span class="detail-price" id="detail-price-display">$${price100}</span>
                <button class="btn btn-primary btn-add" onclick="detailAddToCart(${prod.id})">Add to Wardrobe</button>
                <button class="${wishlistClass}" onclick="toggleWishlist(${prod.id}); updateDetailWishlistBtn(this)" aria-label="Wishlist toggle">
                    <i class="${wishlistIcon}"></i>
                </button>
            </div>

            <!-- Visual Scent Accordion / Pyramid -->
            <div class="notes-pyramid-container">
                <h3>Olfactory Breakdown</h3>
                <div class="pyramid-structure">
                    <!-- Top Layer -->
                    <div class="pyramid-layer layer-top">
                        <div class="layer-indicator">
                            <span class="layer-name">Top Notes</span>
                            <span class="layer-time">First 15m</span>
                        </div>
                        <div class="layer-content">
                            <div class="layer-notes-tags">
                                ${prod.topNotes.map(n => `<span class="note-tag">${n}</span>`).join("")}
                            </div>
                            <p class="layer-description">${prod.topDesc}</p>
                        </div>
                    </div>

                    <!-- Heart Layer -->
                    <div class="pyramid-layer layer-heart">
                        <div class="layer-indicator">
                            <span class="layer-name">Heart Notes</span>
                            <span class="layer-time">2 - 4 Hours</span>
                        </div>
                        <div class="layer-content">
                            <div class="layer-notes-tags">
                                ${prod.heartNotes.map(n => `<span class="note-tag">${n}</span>`).join("")}
                            </div>
                            <p class="layer-description">${prod.heartDesc}</p>
                        </div>
                    </div>

                    <!-- Base Layer -->
                    <div class="pyramid-layer layer-base">
                        <div class="layer-indicator">
                            <span class="layer-name">Base Notes</span>
                            <span class="layer-time">Up to 24h</span>
                        </div>
                        <div class="layer-content">
                            <div class="layer-notes-tags">
                                ${prod.baseNotes.map(n => `<span class="note-tag">${n}</span>`).join("")}
                            </div>
                            <p class="layer-description">${prod.baseDesc}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    renderReviews(productId);
    navigateTo("detail");
    
    // Update hash with product id
    window.location.hash = `detail-${productId}`;
}

function selectProductSize(size, price) {
    state.selectedSize = size;
    document.getElementById("detail-price-display").textContent = `$${price}`;
    
    // Toggle active size button styling
    document.querySelectorAll(".size-opt").forEach(btn => {
        if (btn.getAttribute("data-size") === size) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

function updateDetailWishlistBtn(btn) {
    const isWishlisted = state.wishlist.includes(state.selectedProductId);
    if (isWishlisted) {
        btn.classList.add("active");
        btn.querySelector("i").className = "fa-solid fa-heart";
    } else {
        btn.classList.remove("active");
        btn.querySelector("i").className = "fa-regular fa-heart";
    }
}

// ------------------------------------------
// 6. CUSTOMER REVIEWS & RATINGS LOGIC
// ------------------------------------------

function getAverageRating(productId) {
    const prodReviews = state.reviews.filter(r => r.productId === productId);
    if (prodReviews.length === 0) return 5; // default default
    
    const sum = prodReviews.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / prodReviews.length;
}

function renderReviews(productId) {
    const prodReviews = state.reviews.filter(r => r.productId === productId);
    const avgRating = getAverageRating(productId);

    // Render Aggregate Info
    document.getElementById("detail-rating-number").textContent = avgRating.toFixed(1);
    document.getElementById("detail-aggregate-stars").innerHTML = getStarsHtml(avgRating);
    document.getElementById("detail-rating-count").textContent = `(${prodReviews.length} Appraisals)`;

    // Render Ratings distribution bars
    const breakdown = {5: 0, 4: 0, 3: 0, 2: 0, 1: 0};
    prodReviews.forEach(r => {
        if (breakdown[r.rating] !== undefined) {
            breakdown[r.rating]++;
        }
    });

    const barsGrid = document.getElementById("rating-bars-breakdown");
    barsGrid.innerHTML = Object.keys(breakdown).reverse().map(starNum => {
        const count = breakdown[starNum];
        const percentage = prodReviews.length > 0 ? (count / prodReviews.length) * 100 : 0;
        return `
            <div class="bar-row">
                <span class="label-stars">${starNum} <i class="fa-solid fa-star" style="font-size: 0.75rem; color: var(--accent-gold);"></i></span>
                <div class="bar-outer">
                    <div class="bar-inner" style="width: ${percentage}%;"></div>
                </div>
                <span class="bar-val">${count}</span>
            </div>
        `;
    }).join("");

    // Render Reviews List
    const listElement = document.getElementById("reviews-list");
    if (prodReviews.length === 0) {
        listElement.innerHTML = `
            <div class="empty-reviews" style="text-align: center; color: var(--text-secondary); padding: 40px 0;">
                <p>No appraisals yet. Be the first to share your thoughts on this scent!</p>
            </div>
        `;
    } else {
        // Show newest first
        const sortedReviews = [...prodReviews].reverse();
        listElement.innerHTML = sortedReviews.map(r => `
            <div class="review-item">
                <div class="review-top-row">
                    <span class="review-author">${r.author} <i class="fa-solid fa-circle-check" style="color: var(--accent-gold); font-size: 0.8rem;" title="Verified Purchase"></i></span>
                    <span class="review-date">${r.date}</span>
                </div>
                <div class="review-rating">
                    <div class="stars">
                        ${getStarsHtml(r.rating)}
                    </div>
                </div>
                <h4 class="review-headline">${r.title}</h4>
                <p class="review-content">${r.body}</p>
            </div>
        `).join("");
    }
}

// ------------------------------------------
// 7. SHOPPING CART & DRAWER ACTIONS
// ------------------------------------------

function openCart() {
    document.getElementById("cart-drawer").classList.add("active");
    renderCartDrawer();
}

function closeCart() {
    document.getElementById("cart-drawer").classList.remove("active");
    // Also reset checkout panel on close if successful
    resetCheckoutFlow();
}

function quickAddToCart(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;
    addToCart(prod, "100ml", prod.price);
}

function detailAddToCart(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;
    
    // Size check
    let price = prod.price;
    if (state.selectedSize === "50ml") price = prod.price - 30;
    if (state.selectedSize === "200ml") price = prod.price + 60;

    addToCart(prod, state.selectedSize, price);
}

function addToCart(product, size, price) {
    // Check if duplicate item and size
    const existingIndex = state.cart.findIndex(item => item.id === product.id && item.size === size);

    if (existingIndex > -1) {
        state.cart[existingIndex].quantity += 1;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            image: product.image,
            price: price,
            size: size,
            quantity: 1
        });
    }

    saveState("cart");
    updateCartCount();
    openCart();
}

function updateCartCount() {
    const count = state.cart.reduce((acc, curr) => acc + curr.quantity, 0);
    const badge = document.getElementById("cart-count");
    if (badge) {
        badge.textContent = count;
        if (count > 0) {
            badge.style.display = "flex";
        } else {
            badge.style.display = "none";
        }
    }
}

function changeCartQty(index, offset) {
    const item = state.cart[index];
    if (!item) return;

    item.quantity += offset;
    
    if (item.quantity <= 0) {
        state.cart.splice(index, 1);
    }

    saveState("cart");
    updateCartCount();
    renderCartDrawer();
}

function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveState("cart");
    updateCartCount();
    renderCartDrawer();
}

function renderCartDrawer() {
    const container = document.getElementById("cart-items-container");
    const emptyState = document.getElementById("cart-empty-state");
    const footer = document.getElementById("cart-drawer-footer");
    const checkoutFlow = document.getElementById("checkout-flow-container");

    // Hide checkout details panel by default if cart is refreshed
    if (checkoutFlow.classList.contains("hidden")) {
        // Just standard cart view
        container.classList.remove("hidden");
    }

    if (state.cart.length === 0) {
        container.classList.add("hidden");
        emptyState.classList.remove("hidden");
        footer.classList.add("hidden");
        checkoutFlow.classList.add("hidden");
        return;
    }

    emptyState.classList.add("hidden");
    footer.classList.remove("hidden");

    // Calculate subtotal
    const subtotal = state.cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
    document.getElementById("cart-subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("cart-total").textContent = `$${subtotal.toFixed(2)}`;

    // Render item layouts
    container.innerHTML = state.cart.map((item, idx) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title-row">
                    <h4>${item.name}</h4>
                    <button class="btn-remove" aria-label="Remove item" onclick="removeCartItem(${idx})"><i class="fa-solid fa-trash-can"></i></button>
                </div>
                <span class="cart-item-size">${item.size}</span>
                <div class="cart-item-bottom">
                    <div class="quantity-controls">
                        <button class="qty-btn" aria-label="Reduce" onclick="changeCartQty(${idx}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" aria-label="Increase" onclick="changeCartQty(${idx}, 1)">+</button>
                    </div>
                    <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join("");
}

// ------------------------------------------
// 8. SECURE CHECKOUT FLOW CONTROLLER
// ------------------------------------------

function startCheckoutFlow() {
    // If not logged in, prompt to log in first by redirecting to account tab
    if (!state.currentUser) {
        closeCart();
        navigateTo("account");
        alert("Please log in or register a guest profile to proceed with checkout.");
        return;
    }

    // Toggle drawer panels
    document.getElementById("cart-items-container").classList.add("hidden");
    document.getElementById("cart-drawer-footer").classList.add("hidden");
    document.getElementById("checkout-flow-container").classList.remove("hidden");
    
    // Preset profile shipping defaults if available
    document.getElementById("ship-name").value = state.currentUser.name || "";
}

function resetCheckoutFlow() {
    document.getElementById("checkout-flow-container").classList.add("hidden");
    document.getElementById("cart-items-container").classList.remove("hidden");
    document.getElementById("cart-drawer-footer").classList.remove("hidden");
    
    // Reset step visibility
    document.getElementById("checkout-shipping-form").classList.add("active");
    document.getElementById("checkout-payment-form").classList.remove("active");
    document.getElementById("checkout-success-screen").classList.remove("hidden");
    document.getElementById("checkout-success-screen").style.display = "none";
    
    document.getElementById("step-nav-1").classList.add("active");
    document.getElementById("step-nav-2").classList.remove("active");
}

function processShippingForm(e) {
    e.preventDefault();
    // Transition to payment step
    document.getElementById("checkout-shipping-form").classList.remove("active");
    document.getElementById("checkout-payment-form").classList.add("active");
    
    document.getElementById("step-nav-1").classList.remove("active");
    document.getElementById("step-nav-2").classList.add("active");
}

function processPaymentForm(e) {
    e.preventDefault();

    // Verify card formatting briefly
    const cardNum = document.getElementById("pay-card").value.replace(/\s+/g, '');
    const expiry = document.getElementById("pay-expiry").value;
    const cvv = document.getElementById("pay-cvv").value;

    if (cardNum.length < 16) {
        alert("Please enter a valid credit card number.");
        return;
    }

    // Simulate SSL transaction processing delay
    const payBtn = document.getElementById("place-order-btn");
    const originalText = payBtn.textContent;
    payBtn.disabled = true;
    payBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Securely...`;

    setTimeout(() => {
        payBtn.disabled = false;
        payBtn.textContent = originalText;

        // Generate Order Object
        const orderId = `LL-${Math.floor(100000 + Math.random() * 900000)}-US`;
        const orderTotal = state.cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
        const orderItems = state.cart.map(i => `${i.name} (${i.size}) x${i.quantity}`);
        const dateObj = new Date();
        const dateString = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

        const newOrder = {
            id: orderId,
            date: dateString,
            total: orderTotal,
            items: orderItems,
            status: "Processing"
        };

        // Save order to User Profile
        if (!state.currentUser.orders) state.currentUser.orders = [];
        state.currentUser.orders.push(newOrder);
        saveState("user");

        // Clear cart
        state.cart = [];
        saveState("cart");
        updateCartCount();

        // Reveal Success
        document.getElementById("checkout-payment-form").classList.remove("active");
        
        const successPanel = document.getElementById("checkout-success-screen");
        successPanel.style.display = "flex";
        document.getElementById("success-order-id").textContent = orderId;
        
        // Render empty state behind it
        renderCartDrawer();
    }, 1500);
}

// ------------------------------------------
// 9. WISHLIST MANAGEMENT
// ------------------------------------------

function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    if (index > -1) {
        state.wishlist.splice(index, 1);
    } else {
        state.wishlist.push(productId);
    }
    saveState("wishlist");
    updateWishlistCount();

    // Re-render card overlays to show correct heart filled state
    renderFeaturedProducts();
    renderCatalog();
    renderWishlistTab();
}

function updateWishlistCount() {
    const badge = document.getElementById("wishlist-count");
    if (badge) {
        badge.textContent = state.wishlist.length;
        badge.style.display = state.wishlist.length > 0 ? "flex" : "none";
    }
}

function renderWishlistTab() {
    const grid = document.getElementById("wishlist-grid");
    if (!grid) return;

    if (state.wishlist.length === 0) {
        grid.innerHTML = `
            <div class="empty-wishlist" style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 30px 0;">
                <i class="fa-regular fa-heart" style="font-size: 2.5rem; margin-bottom: 15px; color: var(--text-muted); display: block;"></i>
                <p>No olfactory signatures saved. Visit the shop catalog to collect favorites.</p>
            </div>
        `;
        return;
    }

    const wishlistedProds = PRODUCTS.filter(p => state.wishlist.includes(p.id));
    grid.innerHTML = wishlistedProds.map(prod => getProductCardHtml(prod)).join("");
}

// ------------------------------------------
// 10. AUTHENTICATION & GUEST PROFILES
// ------------------------------------------

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const name = email.split("@")[0]; // extract name for display
    
    state.currentUser = {
        email: email,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        orders: [
            {
                id: "LL-987163-US",
                date: "March 15, 2026",
                total: 160.00,
                items: ["L'Homme Celeste (100ml) x1"],
                status: "Delivered"
            }
        ]
    };
    saveState("user");
    updateUserUI();
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;

    state.currentUser = {
        name: name,
        email: email,
        orders: []
    };
    saveState("user");
    updateUserUI();
}

function handleLogout() {
    state.currentUser = null;
    localStorage.removeItem("lumiere_user");
    
    // Clear forms
    document.getElementById("login-form").reset();
    document.getElementById("register-form").reset();
    
    updateUserUI();
}

function updateUserUI() {
    const authWrapper = document.getElementById("auth-wrapper");
    const dashboardWrapper = document.getElementById("dashboard-wrapper");

    if (state.currentUser) {
        authWrapper.classList.add("hidden");
        dashboardWrapper.classList.remove("hidden");
        
        // Display Details
        document.getElementById("user-display-name").textContent = state.currentUser.name;
        document.getElementById("user-display-email").textContent = state.currentUser.email;

        // Render sections inside dashboard panels
        renderDashboardOrders();
        renderWishlistTab();
    } else {
        authWrapper.classList.remove("hidden");
        dashboardWrapper.classList.add("hidden");
    }
}

function renderDashboardOrders() {
    const container = document.getElementById("orders-list-table");
    if (!container) return;

    const orders = state.currentUser.orders || [];

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="no-orders-message">
                <i class="fa-solid fa-box-open"></i>
                <p>No historical purchase records found in your vault.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = orders.map(ord => `
        <div class="order-row-item">
            <div class="order-row-top">
                <span class="order-ref">${ord.id}</span>
                <span class="order-date">${ord.date}</span>
                <span class="order-status">${ord.status}</span>
            </div>
            <div class="order-items-detail">
                ${ord.items.map(it => `
                    <div class="order-item-desc">
                        <span>${it.split(" x")[0]}</span>
                        <span>Qty: ${it.split(" x")[1] || 1}</span>
                    </div>
                `).join("")}
            </div>
            <div class="order-total-price-row">
                <span>Complimentary Tracked Delivery</span>
                <span>Total: $${ord.total.toFixed(2)}</span>
            </div>
        </div>
    `).join("");
}

// ------------------------------------------
// 11. SCENT FINDER CONSULTATION QUIZ
// ------------------------------------------

function startQuiz() {
    state.quizAnswers = {};
    state.currentQuizSlide = 1;
    showQuizSlide(1);
}

function showQuizSlide(slideIndex) {
    document.querySelectorAll(".quiz-slide").forEach((slide, idx) => {
        slide.classList.remove("active");
    });
    
    let targetSlide;
    if (slideIndex === 0) {
        targetSlide = document.getElementById("quiz-slide-welcome");
    } else if (slideIndex === 5) {
        targetSlide = document.getElementById("quiz-slide-result");
        calculateQuizMatch();
    } else {
        targetSlide = document.getElementById(`quiz-slide-${slideIndex}`);
    }

    if (targetSlide) {
        targetSlide.classList.add("active");
    }
}

function selectQuizOption(key, val) {
    state.quizAnswers[key] = val;
    
    // Advance to next step
    state.currentQuizSlide += 1;
    showQuizSlide(state.currentQuizSlide);
}

function calculateQuizMatch() {
    const card = document.getElementById("quiz-result-product-card");
    if (!card) return;

    const ans = state.quizAnswers;
    let matchId = 3; // default fallback: Ambre Mystique

    // Olfactory signature quiz matching tree
    if (ans.vibe === "floral") {
        matchId = 1; // Aurelia Noir
    } else if (ans.vibe === "woody") {
        matchId = 2; // L'Homme Celeste
    } else if (ans.vibe === "fresh" || (ans.vibe === "citrus")) {
        matchId = 4; // Verde Essence
    } else if (ans.vibe === "oriental") {
        matchId = 3; // Ambre Mystique
    } else {
        // Fallback adjustments on gender preferences
        if (ans.gender === "women") matchId = 1;
        else if (ans.gender === "men") matchId = 2;
        else matchId = 3;
    }

    const matchedProd = PRODUCTS.find(p => p.id === matchId);
    state.matchedQuizProductId = matchId; // save ID

    card.innerHTML = `
        <img src="${matchedProd.image}" alt="${matchedProd.name}" class="quiz-result-img">
        <div class="quiz-result-info">
            <h4>${matchedProd.name}</h4>
            <span class="card-family" style="display: block; margin-bottom: 5px;">${matchedProd.family} Profile</span>
            <p>${matchedProd.description.substring(0, 100)}...</p>
        </div>
    `;
}

// ------------------------------------------
// 12. LISTENERS & GLOBAL ATTACHMENTS
// ------------------------------------------

function setupEventListeners() {
    // Tab switching routing click handlers
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = link.getAttribute("data-target");
            navigateTo(target);
            
            // Close mobile menu if active
            document.querySelector(".nav-menu").classList.remove("active");
        });
    });

    // Logo navigation click handler
    const logoEl = document.getElementById("nav-logo");
    if (logoEl) {
        logoEl.addEventListener("click", (e) => {
            e.preventDefault();
            navigateTo("home");
        });
    }

    // Toggle mobile menu drawer
    const mobMenuTrig = document.getElementById("mobile-menu-trigger");
    if (mobMenuTrig) {
        mobMenuTrig.addEventListener("click", () => {
            document.querySelector(".nav-menu").classList.toggle("active");
        });
    }

    // Search overlays triggers
    const searchOverlay = document.getElementById("search-overlay");
    document.getElementById("search-trigger").addEventListener("click", () => {
        searchOverlay.classList.add("active");
        document.getElementById("search-input").focus();
    });
    
    document.getElementById("close-search").addEventListener("click", () => {
        searchOverlay.classList.remove("active");
    });

    // Keyboard bindings for search input
    document.getElementById("search-input").addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
            const query = e.target.value;
            searchOverlay.classList.remove("active");
            
            // Navigate to catalog
            navigateTo("shop");
            
            // Set values inside sidebar filters
            document.getElementById("sidebar-search-input").value = query;
            renderCatalog();
        }
    });

    // Catalog filters event triggers
    document.getElementById("sidebar-search-input").addEventListener("input", renderCatalog);
    document.getElementById("price-range").addEventListener("input", (e) => {
        document.getElementById("price-limit").textContent = `$${e.target.value}`;
        renderCatalog();
    });

    // Checkboxes change listeners
    document.querySelectorAll(".filters-sidebar input[type='checkbox']").forEach(cb => {
        cb.addEventListener("change", renderCatalog);
    });

    // Select sort drop-down change
    document.getElementById("sort-select").addEventListener("change", renderCatalog);

    // Clear filters button
    document.getElementById("clear-filters").addEventListener("click", () => {
        document.getElementById("sidebar-search-input").value = "";
        document.getElementById("price-range").value = 250;
        document.getElementById("price-limit").textContent = "$250";
        document.getElementById("sort-select").value = "default";
        
        document.querySelectorAll(".filters-sidebar input[type='checkbox']").forEach(cb => {
            cb.checked = false;
        });

        renderCatalog();
    });

    // Mobile filter overlay toggler
    const sidebar = document.getElementById("filters-sidebar");
    const mobFilterTrig = document.getElementById("mobile-filter-trigger");
    if (mobFilterTrig) {
        mobFilterTrig.addEventListener("click", () => {
            sidebar.classList.toggle("active");
        });
    }

    // Cart toggler overlay click
    document.getElementById("cart-trigger").addEventListener("click", openCart);
    document.getElementById("close-cart").addEventListener("click", closeCart);
    document.getElementById("cart-drawer-overlay").addEventListener("click", closeCart);

    // Wishlist navigation trigger
    document.getElementById("wishlist-trigger").addEventListener("click", () => {
        navigateTo("account");
        // Open wishlist panel inside dashboard
        setTimeout(() => {
            const wishlistNavBtn = document.querySelector(".dash-nav-btn[data-tab='wishlist']");
            if (wishlistNavBtn) wishlistNavBtn.click();
        }, 100);
    });

    // Check out flow triggers
    document.getElementById("checkout-btn").addEventListener("click", startCheckoutFlow);
    document.getElementById("checkout-shipping-form").addEventListener("submit", processShippingForm);
    document.getElementById("checkout-payment-form").addEventListener("submit", processPaymentForm);
    
    document.getElementById("back-to-shipping-btn").addEventListener("click", () => {
        document.getElementById("checkout-payment-form").classList.remove("active");
        document.getElementById("checkout-shipping-form").classList.add("active");
        
        document.getElementById("step-nav-2").classList.remove("active");
        document.getElementById("step-nav-1").classList.add("active");
    });

    document.getElementById("success-done-btn").addEventListener("click", () => {
        closeCart();
        navigateTo("account");
    });

    // Card number spacing input formatter
    document.getElementById("pay-card").addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, '');
        let formatted = val.replace(/(.{4})/g, '$1 ').trim();
        e.target.value = formatted;
    });

    // Card expiry slash formatter
    document.getElementById("pay-expiry").addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length >= 2) {
            e.target.value = val.substring(0, 2) + '/' + val.substring(2, 4);
        } else {
            e.target.value = val;
        }
    });

    // Account view sub-tabs navigation
    document.querySelectorAll(".dash-nav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            if (btn.id === "logout-btn") return; // skip logout
            
            document.querySelectorAll(".dash-nav-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const tabKey = btn.getAttribute("data-tab");
            document.querySelectorAll(".dashboard-tab-panel").forEach(p => p.classList.remove("active"));
            
            const targetPanel = document.getElementById(`dash-panel-${tabKey}`);
            if (targetPanel) targetPanel.classList.add("active");
        });
    });

    // Preferences update profile tag selector click toggles
    document.querySelectorAll(".tag-selector .tag").forEach(tag => {
        tag.addEventListener("click", () => {
            tag.classList.toggle("active");
        });
    });

    document.getElementById("save-preferences-btn").addEventListener("click", () => {
        alert("Your scent preferences have been safely updated inside the Maison vault.");
    });

    // Login and Register Forms handles
    document.getElementById("login-form").addEventListener("submit", handleLogin);
    document.getElementById("register-form").addEventListener("submit", handleRegister);
    document.getElementById("logout-btn").addEventListener("click", handleLogout);

    // Toggle registration tab links
    document.getElementById("toggle-login-tab").addEventListener("click", (e) => {
        document.getElementById("toggle-register-tab").classList.remove("active");
        e.target.classList.add("active");

        document.getElementById("register-form").classList.remove("active");
        document.getElementById("login-form").classList.add("active");
    });

    document.getElementById("toggle-register-tab").addEventListener("click", (e) => {
        document.getElementById("toggle-login-tab").classList.remove("active");
        e.target.classList.add("active");

        document.getElementById("login-form").classList.remove("active");
        document.getElementById("register-form").classList.add("active");
    });

    // Scent Quiz button connections
    document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
    document.getElementById("restart-quiz-btn").addEventListener("click", startQuiz);
    
    document.querySelectorAll(".quiz-opt").forEach(opt => {
        opt.addEventListener("click", (e) => {
            // Find closest button parent in case icon clicked
            const btn = e.target.closest(".quiz-opt");
            const key = btn.getAttribute("data-key");
            const val = btn.getAttribute("data-val");
            selectQuizOption(key, val);
        });
    });

    document.getElementById("view-quiz-match-btn").addEventListener("click", () => {
        if (state.matchedQuizProductId) {
            viewProductDetail(state.matchedQuizProductId);
        }
    });

    // Review submit form handle
    document.getElementById("review-form").addEventListener("submit", (e) => {
        e.preventDefault();

        const activeRatingInput = document.querySelector("input[name='stars']:checked");
        if (!activeRatingInput) {
            alert("Please pick a rating.");
            return;
        }

        const ratingVal = parseInt(activeRatingInput.value);
        const titleVal = document.getElementById("review-title").value;
        const bodyVal = document.getElementById("review-body").value;
        const dateObj = new Date();
        const dateString = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

        const authorName = state.currentUser ? state.currentUser.name : "Guest Critic";

        const newReview = {
            productId: state.selectedProductId,
            author: authorName,
            rating: ratingVal,
            title: titleVal,
            body: bodyVal,
            date: dateString
        };

        state.reviews.push(newReview);
        saveState("reviews");

        // Reset form
        document.getElementById("review-form").reset();
        
        // Re-render
        renderReviews(state.selectedProductId);
        renderCatalog(); // updates product card ratings too
        
        alert("Your appraisal has been successfully submitted to the review registry.");
    });

    // Sticky nav bar scroll handle
    window.addEventListener("scroll", () => {
        const header = document.querySelector(".main-header");
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Newsletter submit email simulation
    document.getElementById("newsletter-form").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for joining the Club d'Olfaction. A welcome invitation is on its way to your inbox.");
        e.target.reset();
    });
}

// ------------------------------------------
// 13. BOOTSTRAP INITIALIZATION
// ------------------------------------------
document.addEventListener("DOMContentLoaded", initApp);
