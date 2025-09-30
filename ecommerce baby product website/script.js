// Global variables
let currentPage = 'home';
let cart = [];
let wishlist = [];
let orders = [];
let currentProduct = null;
let currentOrder = null;
let isLoggedIn = false;
let currentUser = null;

// Comprehensive product data for all categories
const productData = {
    'baby-fashion': [
        { id: 1, name: "Striped Baby Boys Blue Onesie Long Sleeve Cotton Bodysuit", price:177 , originalPrice: 224.99, rating: 4.5, image: "IMG/18000904a.jpg", category: "baby-fashion", brand: "Carter's", ageGroup: "0-6M" },
        { id: 2, name: "Full Sleeve Girls Cotton Dress Pink Floral 3M-6M Long Sleeve", price: 224.99, originalPrice: 132.99, rating: 4.8, image: "IMG/17405724a.jpg", category: "baby-fashion", brand: "Gerber", ageGroup: "3-6M" },
        { id: 3, name: "Simple Spring Contrast Color Long Sleeve Cardigan For Toddler Girls 2-3Y", price: 322.99, originalPrice: 128.99, rating: 4.3, image: "IMG/17822982a.jpg", category: "baby-fashion", brand: "H&M Baby", ageGroup: "18-24M" },
        { id: 4, name: "Multicolor Organic Cotton Baby Girl Fashion Romper Blue & Pink Design", price: 415.99, originalPrice: 200.99, rating: 4.6, image: "IMG/20789445a.jpg", category: "baby-fashion", brand: "Baby Gap", ageGroup: "0-3M" },
        { id: 5, name: "Cotton Women Full Sleeves Floral Print Jumpsuit for Toddler Girls", price: 228.99, originalPrice: 135.99, rating: 4.7, image: "IMG/20789438a.jpg", category: "baby-fashion", brand: "Target", ageGroup: "12-18M" },
        { id: 6, name: "Casual Soft Full Sleeves Cotton Romper Baby Girl 0-6 Months Pink Color", price: 217.99, originalPrice: 122.99, rating: 4.4, image: "IMG/20789438a.jpg", category: "baby-fashion", brand: "Carter's", ageGroup: "0-6M" },
        { id: 7, name: "Cotton Cool Full Sleeves Floral Pattern Jumper Soft White Baby Girl Dress", price: 300.99, originalPrice: 129.99, rating: 4.5, image: "IMG/20624070a.jpg", category: "baby-fashion", brand: "Gerber", ageGroup: "6-12M" },
        { id: 8, name: "Organic Cotton Cut Girl Jumpsuit Maroon Dark & Light Pink Floral Design", price: 221.99, originalPrice: 226.99, rating: 4.2, image: "IMG/20593588a.jpg", category: "baby-fashion", brand: "H&M Baby", ageGroup: "9-12M" },
        { id: 9, name: "Sleeveless Striped Knit Floral Sleeves Jumper Dress with Soft Orange Color", price:125.99, originalPrice: 231.99, rating: 4.6, image: "IMG/20913784a.webp", category: "baby-fashion", brand: "Baby Gap", ageGroup: "12-18M" }
    ],
    'toys': [
        { id: 101, name: "Wooden Baby Train Baby Toy 0-3 Months Fun Stackable Learning Toys", price: 235.99, originalPrice: 145.99, rating: 4.8, image: "IMG/15779201a.jpg", category: "toys", brand: "Fisher-Price", ageGroup: "0-6M" },
        { id: 102, name: "Toddler Magnetic Building Blocks Puzzle Pattern 56 pcs Set Educational", price: 226.99, originalPrice: 232.99, rating: 4.7, image: "IMG/16194508a.jpg", category: "toys", brand: "Melissa & Doug", ageGroup: "1-2Y" },
        { id: 103, name: "Premium Baby Soft Cell Phone Kid Learning Toys for 6-12 Months", price: 314.99, originalPrice: 218.99, rating: 4.5, image: "IMG/18535503a.jpg", category: "toys", brand: "VTech", ageGroup: "6-12M" },
        { id: 104, name: "Musical Keyboard Baby Piano Baby Toy 12-18 Months Learning Development", price: 222.99, originalPrice: 228.99, rating: 4.6, image: "IMG/19064869a.jpg", category: "toys", brand: "LeapFrog", ageGroup: "12-18M" },
        { id: 105, name: "Colorful Stack From Baby Pop-up Surprise Educational Toy 9-12 Months", price: 319.99, originalPrice: 424.99, rating: 4.4, image: "IMG/15779201a.jpg", category: "toys", brand: "Fisher-Price", ageGroup: "9-12M" },
        { id: 106, name: "Baby Nester Teapot Set Colorful Silicone Teething Toy BPA Free", price: 217.99, originalPrice: 421.99, rating: 4.3, image: "IMG/16194508a.jpg", category: "toys", brand: "Little Tikes", ageGroup: "6-12M" },
        { id: 107, name: "Organic Sensory Set Fun Games Kid Toys With Musical Activity Entertainment", price: 331.99, originalPrice: 139.99, rating: 4.7, image: "IMG/18535503a.jpg", category: "toys", brand: "VTech", ageGroup: "1-2Y" },
        { id: 108, name: "Baby Face Soft Squishy Ball Interactive Learning Toy 6-9 Months", price: 313.99, originalPrice: 416.99, rating: 4.2, image: "IMG/18535510a.jpg", category: "toys", brand: "Melissa & Doug", ageGroup: "6-9M" },
        { id: 109, name: "Toddler Magnetic Board Game With Pen Animal Letters Numbers Educational", price: 224.99, originalPrice:429.99, rating: 4.8, image: "IMG/15355269a.jpg", category: "toys", brand: "LeapFrog", ageGroup: "2-3Y" }
    ],
    'footwear': [
        { id: 201, name: "Little soft decorative Styling Socks 2-Pack Baby Girl 0-6 Months", price: 229.99, originalPrice: 412.99, rating: 4.5, image: "IMG/20682525a.webp", category: "footwear", brand: "Nike", ageGroup: "0-6M" },
        { id: 202, name: "Cute baby soft Walking Shoes/Oxford Navy Organic Leather 6-12 Months", price: 327.99, originalPrice: 434.99, rating: 4.7, image: "IMG/screen3.png", category: "footwear", brand: "Stride Rite", ageGroup: "6-12M" },
        { id: 203, name: "Swimming Bag with Vivid Print Baby Waterproof Beach Bag 12-24 Months", price: 214.99, originalPrice: 518.99, rating: 4.3, image: "https://images.unsplash.com/photo-1707289439849-ff50d272e322?crop=entropy&cs=tinysrgbfit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhiYWJ5JTIwcHJvZHVjdHMlMjBzdG9yZXxlbnwxfHx8fDE3NTg4Njk0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "footwear", brand: "Robeez", ageGroup: "12-24M" },
        { id: 205, name: "Waterproof Boys Dinosaur Printed Kids Ultra - Ghost - Safari", price: 211.99, originalPrice: 526.99, rating: 4.4, image: "IMG/screen3.png", category: "footwear", brand: "See Kai Run", ageGroup: "18-24M" },
        
    ],
    'furniture': [
        { id: 301, name: "Organic Baby Sleep Bed Baby Quilted Sheet Set & Blanket in Pink", price:1045.99, originalPrice: 1159.99, rating: 4.7, image: "IMG/14636994a.jpg", category: "furniture", brand: "IKEA", ageGroup: "0-12M" },
        { id: 302, name: "Purple Soft Storage Basket & Organizer for Baby Nursery Storage Solution", price: 1124.99, originalPrice: 2232.99, rating: 4.5, image: "IMG/20225329a.jpg", category: "furniture", brand: "Delta Children", ageGroup: "0-24M" },
        { id: 303, name: "Fun Warm Soft Musical Baby Boy Sleeping Bag for 6-12 Months", price: 932.99, originalPrice: 1039.99, rating: 4.8, image: "IMG/rec4.png", category: "furniture", brand: "Babyletto", ageGroup: "6-12M" },
        { id: 304, name: "Large & Lovely Multi-functional 2 in 1 Baby High Chair & Rocker", price: 1089.99, originalPrice: 4119.99, rating: 4.6, image: "IMG/rec7.png", category: "furniture", brand: "Graco", ageGroup: "6-24M" },
        { id: 305, name: "Beginner Learning Chair Booster Seat & Roxy Food Tray Table", price: 2154.99, originalPrice: 369.99, rating: 4.4, image: "IMG/rec2.png", category: "furniture", brand: "IKEA", ageGroup: "12-24M" },
        { id: 306, name: "Non-Slip Love Changing Table Stable Baby Wooden Nursery Furniture", price: 10149.99, originalPrice: 2189.99, rating: 4.9, image: "IMG/IMG_20250824_195343_553.jpg", category: "furniture", brand: "Delta Children", ageGroup: "0-24M" },
        { id: 307, name: "Premium Bedding Safety Cots 4 in 1 Baby Crib 0-3 Years", price: 999.99, originalPrice: 2249.99, rating: 4.8, image: "IMG/IMG_20250824_195307_666.jpg", category: "furniture", brand: "Babyletto", ageGroup: "0-36M" },
        { id: 308, name: "Shiny Craft 2 in 1 Organic Cots Baby Rocking Chair for 6-18 Months", price: 1179.99, originalPrice: 2299.99, rating: 4.5, image: "IMG/19241971a.jpg", category: "furniture", brand: "Graco", ageGroup: "6-18M" },
        { id: 309, name: "Baby Nursing Chair for Toddler Rest Gentle Color Blue Gift", price: 1129.99, originalPrice: 2159.99, rating: 4.3, image: "IMG/15414041a.jpg", category: "furniture", brand: "IKEA", ageGroup: "12-36M" }
    ],
    'strollers': [
        { id: 401, name: "Lux 3 in 1 Comfort Stroller Baby 0-3 Years, 4 Week Holiday 30 KG", price: 2299.99, originalPrice: 4399.99, rating: 4.8, image: "IMG/20238721a.webp", category: "strollers", brand: "UPPAbaby", ageGroup: "0-36M" },
        { id: 402, name: "Pro-Car Blue Car Seat Certified Safe 5-Point Harness 0-4 Years", price: 2159.99, originalPrice: 3199.99, rating: 4.7, image: "IMG/1318917a.jpg", category: "strollers", brand: "Britax", ageGroup: "0-48M" },
        { id: 403, name: "Boarding Air Lift Baby Strong 360° Rotation Safe Car Seat 0-2 Years", price: 1229.99, originalPrice: 2279.99, rating: 4.9, image: "IMG/700003a.webp", category: "strollers", brand: "Chicco", ageGroup: "0-24M" },
        { id: 404, name: "Lucky Safari Set Car Seat Safe & Stroller Baby Joy", price: 189.99, originalPrice: 229.99, rating: 4.6, image: "IMG/15437600a.webp", category: "strollers", brand: "Graco", ageGroup: "0-36M" },
        { id: 405, name: "Comfort Baby Blue Travel Umbrella Stroller Ultra Light Weight", price: 979.99, originalPrice: 1199.99, rating: 4.4, image: "IMG/20351709a.webp", category: "strollers", brand: "Baby Jogger", ageGroup: "6-36M" },
        { id: 406, name: "Baby Care 360° Baby Baby Lite Travel System with Base", price: 1349.99, originalPrice: 2429.99, rating: 4.8, image: "IMG/14530273a.webp", category: "strollers", brand: "UPPAbaby", ageGroup: "0-48M" },
        { id: 407, name: "Pro Cart Baby Stroller Pink Girls Babies Essential Nursery Set", price: 2199.99, originalPrice: 3259.99, rating: 4.5, image: "IMG/IMG_20250824_194922_497.jpg", category: "strollers", brand: "Chicco", ageGroup: "0-36M" },
        { id: 408, name: "Helpful Smart Dairy Premium Baby Stroller with 2 Way Push/Pull", price: 1269.99, originalPrice: 2329.99, rating: 4.7, image: "IMG/1318917a.jpg", category: "strollers", brand: "Baby Jogger", ageGroup: "0-48M" }
    ],
    'feeding': [
        { id: 501, name: "Anti-Colic Baby Bottles 4-Pack BPA Free Natural Flow 0-6 Months", price: 1124.99, originalPrice: 2132.99, rating: 4.6, image: "IMG/11204224a.jpg", category: "feeding", brand: "Dr. Brown's", ageGroup: "0-6M" },
        { id: 502, name: "Silicone Baby Spoons Soft Tip Self Feeding Training Set 6-12 Months", price: 1112.99, originalPrice: 2216.99, rating: 4.4, image: "IMG/19112161a.webp", category: "feeding", brand: "Munchkin", ageGroup: "6-12M" },
        { id: 503, name: "Sippy Cup with Handles Leak Proof Transition Cup 12-18 Months", price: 1918.99, originalPrice: 2223.99, rating: 4.7, image: "IMG/15542144a.jpg", category: "feeding", brand: "Tommee Tippee", ageGroup: "12-18M" },
        { id: 504, name: "Baby High Chair with Removable Tray Easy Clean 6-36 Months", price: 2189.99, originalPrice: 3119.99, rating: 4.8, image: "IMG/11918372a.webp", category: "feeding", brand: "Philips Avent", ageGroup: "6-36M" },
        { id: 505, name: "Waterproof Baby Bibs Silicone Easy Wipe Food Catcher 6-24 Months", price: 1115.99, originalPrice:2119.99, rating: 4.5, image: "IMG/19863753a.webp", category: "feeding", brand: "Dr. Brown's", ageGroup: "6-24M" },
        { id: 506, name: "Baby Food Maker Steam Blend Puree All in One BPA Free", price: 1145.99, originalPrice: 2159.99, rating: 4.3, image: "IMG/screnn 1.png", category: "feeding", brand: "Munchkin", ageGroup: "6-36M" }
    ],
    'new-arrivals': [
        { id: 601, name: "New Comfort Ride Baby Stroller 2024 Model", price: 1249.99, originalPrice: 2299.99, rating: 4.5, image: "IMG/20238721a.webp", category: "strollers", brand: "UPPAbaby", ageGroup: "0-36M" },
        { id: 602, name: "Latest Safety First Car Seat Advanced Protection", price: 1159.99, originalPrice: 2189.99, rating: 4.7, image: "IMG/20225329a.jpg", category: "strollers", brand: "Britax", ageGroup: "0-48M" },
        { id: 603, name: "Premium Colorful Learning Toys Set Educational", price:1135.99, originalPrice: 2145.99, rating: 4.6, image: "IMG/360_F_485565845_pgWrbZK7yr6hf9lRrtOv7YbFBCLAiQmn.jpg", category: "toys", brand: "Fisher-Price", ageGroup: "1-3Y" },
        { id: 604, name: "Organic Cotton Baby Onesie Collection New Design", price: 1221.99, originalPrice: 2127.99, rating: 4.8, image: "IMG/20624070a.jpg", category: "baby-fashion", brand: "Carter's", ageGroup: "0-12M" }
    ],
    'top-selling': [
        { id: 701, name: "Elite Travel System Best Seller", price: 3199.99, rating: 4.8, image: "IMG/13293989a.webp", category: "strollers", brand: "UPPAbaby", ageGroup: "0-48M" },
        { id: 702, name: "All-in-One Car Seat Top Rated", price: 1279.99, rating: 4.9, image: "IMG/15778562a.webp", category: "strollers", brand: "Chicco", ageGroup: "0-48M" },
        { id: 703, name: "Educational Play Set Customer Favorite", price: 1165.99, rating: 4.7, image: "IMG/15414041a.jpg", category: "toys", brand: "Fisher-Price", ageGroup: "1-3Y" },
        { id: 704, name: "Smart Baby Monitor With App", price: 3129.99, rating: 4.6, image: "IMG/18535503a.jpg", category: "furniture", brand: "IKEA", ageGroup: "0-36M" }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDataFromStorage();
    updateCartCount();
    setupScrollToTop();
});

function initializeApp() {
    setupNavigation();
    renderProducts();
    setupEventListeners();
    setupSearch();
    loadCartFromStorage();
    loadWishlistFromStorage();
}

// Navigation functionality
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding page
            showPage(page);
        });
    });
}

function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    currentPage = pageName;
    
    // Map navigation to actual page IDs
    let pageId;
    switch(pageName) {
        case 'home':
            pageId = 'home-page';
            break;
        case 'about':
            pageId = 'about-page';
            break;
        case 'contact':
            pageId = 'contact-page';
            break;
        case 'baby-fashion':
            pageId = 'baby-fashion-page';
            break;
        case 'toys':
            pageId = 'toys-page';
            break;
        case 'footwear':
            pageId = 'footwear-page';
            break;
        case 'furniture':
            pageId = 'furniture-page';
            break;
        case 'strollers':
            pageId = 'strollers-page';
            break;
        case 'feeding':
            pageId = 'feeding-page';
            break;
        case 'account':
            pageId = 'account-page';
            break;
        case 'checkout':
            pageId = 'checkout-page';
            break;
        case 'order-confirmation':
            pageId = 'order-confirmation-page';
            break;
        case 'product-detail':
            pageId = 'product-detail-page';
            break;
        default:
            pageId = 'home-page';
    }
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update navigation active state
    updateNavigation(pageName);
}

function updateNavigation(activePage) {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        if (btn.getAttribute('data-page') === activePage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Product rendering functions
function renderProducts() {
    renderProductGrid('new-arrivals-grid', productData['new-arrivals']);
    renderProductGrid('top-selling-grid', productData['top-selling']);
    renderProductGrid('baby-fashion-grid', productData['baby-fashion']);
    renderProductGrid('toys-grid', productData['toys']);
    renderProductGrid('footwear-grid', productData['footwear']);
    renderProductGrid('furniture-grid', productData['furniture']);
    renderProductGrid('strollers-grid', productData['strollers']);
    renderProductGrid('feeding-grid', productData['feeding']);
}

function renderProductGrid(gridId, products) {
    const grid = document.getElementById(gridId);
    if (!grid || !products) return;
    
    grid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const hasDiscount = product.originalPrice && product.price < product.originalPrice;
    const hasRating = product.rating !== undefined;
    const discountPercent = hasDiscount ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    // Generate star rating HTML
    let starsHTML = '';
    if (hasRating) {
        const fullStars = Math.floor(product.rating);
        const halfStar = product.rating % 1 >= 0.5;
        const emptyStars = 5 - Math.ceil(product.rating);
        
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<span class="star">★</span>';
        }
        if (halfStar) {
            starsHTML += '<span class="star">☆</span>';
        }
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<span class="star empty">☆</span>';
        }
    }
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Product+Image'">
            ${hasDiscount ? `<div class="discount-badge">${discountPercent}% OFF</div>` : ''}
        </div>
        <div class="product-name">${product.name}</div>
        ${hasRating ? `
        <div class="product-rating">
            <div class="stars">${starsHTML}</div>
            <span class="rating-text">(${product.rating})</span>
        </div>` : ''}
        <div class="product-price">
            <span class="current-price">₹${product.price}</span>
            ${hasDiscount ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
        </div>
        <button class="add-to-cart" onclick="addToCart(${product.id}); event.stopPropagation();">
            <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
    `;
    
    // Add click event to view product details
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('add-to-cart') && !e.target.closest('.add-to-cart')) {
            viewProductDetail(product.id);
        }
    });
    
    return card;
}

// Product detail functions
function viewProductDetail(productId) {
    // Find product in all categories
    let product = null;
    for (const category in productData) {
        product = productData[category].find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) return;
    
    currentProduct = product;
    
    // Update breadcrumb
    const categoryName = product.category.replace('-', ' ');
    document.getElementById('product-category').textContent = categoryName;
    document.getElementById('product-category').onclick = () => showPage(product.category);
    document.getElementById('product-name-breadcrumb').textContent = product.name;
    
    // Update main product image
    document.getElementById('main-product-image').src = product.image;
    document.getElementById('main-product-image').alt = product.name;
    
    // Update product info
    document.getElementById('product-detail-name').textContent = product.name;
    document.getElementById('product-detail-price').textContent = `₹${product.price}`;
    
    if (product.originalPrice && product.originalPrice > product.price) {
        document.getElementById('product-detail-original-price').textContent = `₹${product.originalPrice}`;
        document.getElementById('product-detail-original-price').style.display = 'inline';
        
        const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        const discountBadge = document.getElementById('discount-badge');
        if (discountBadge) {
            discountBadge.textContent = `${discountPercent}% OFF`;
            discountBadge.style.display = 'inline';
        }
    } else {
        document.getElementById('product-detail-original-price').style.display = 'none';
        const discountBadge = document.getElementById('discount-badge');
        if (discountBadge) discountBadge.style.display = 'none';
    }
    
    // Update rating
    if (product.rating) {
        const starsContainer = document.getElementById('product-detail-stars');
        const ratingText = document.getElementById('product-detail-rating');
        
        let starsHTML = '';
        const fullStars = Math.floor(product.rating);
        const halfStar = product.rating % 1 >= 0.5;
        const emptyStars = 5 - Math.ceil(product.rating);
        
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<span class="star">★</span>';
        }
        if (halfStar) {
            starsHTML += '<span class="star">☆</span>';
        }
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<span class="star empty">☆</span>';
        }
        
        starsContainer.innerHTML = starsHTML;
        ratingText.textContent = `(${product.rating})`;
    }
    
    // Generate thumbnail images
    generateThumbnails(product);
    
    // Update product description
    updateProductDescription(product);
    
    // Show/hide relevant options
    showRelevantOptions(product);
    
    // Load related products
    loadRelatedProducts(product);
    
    // Show product detail page
    showPage('product-detail');
}

function generateThumbnails(product) {
    const thumbnailContainer = document.getElementById('thumbnail-images');
    thumbnailContainer.innerHTML = '';
    
    // For demo, create 4 thumbnail images (same image with different variations)
    for (let i = 0; i < 4; i++) {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'thumbnail-image';
        if (i === 0) thumbnail.classList.add('active');
        
        thumbnail.innerHTML = `<img src="${product.image}" alt="${product.name}">`;
        
        thumbnail.addEventListener('click', function() {
            document.querySelectorAll('.thumbnail-image').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('main-product-image').src = product.image;
        });
        
        thumbnailContainer.appendChild(thumbnail);
    }
}

function updateProductDescription(product) {
    const descriptions = {
        'baby-fashion': `This adorable ${product.name.toLowerCase()} is made from 100% organic cotton, ensuring comfort and safety for your little one. Features include soft fabric, easy-to-use snaps, and machine washable material. Perfect for everyday wear and special occasions.`,
        'toys': `The ${product.name.toLowerCase()} is designed to stimulate your baby's development through play. Made from safe, non-toxic materials and tested to meet all safety standards. Encourages learning, creativity, and motor skill development.`,
        'footwear': `These comfortable ${product.name.toLowerCase()} are designed with your baby's delicate feet in mind. Features soft, breathable materials and flexible soles for natural movement. Perfect for first steps and growing feet.`,
        'furniture': `The ${product.name.toLowerCase()} combines safety, functionality, and style. Crafted from premium materials with rounded edges and non-toxic finishes. Easy to assemble and designed to grow with your child.`,
        'strollers': `This premium ${product.name.toLowerCase()} offers superior comfort and safety for your baby. Features include 5-point safety harness, shock-absorbing wheels, one-hand fold mechanism, and spacious storage basket.`,
        'feeding': `The ${product.name.toLowerCase()} makes feeding time easier and more enjoyable. Made from food-grade, BPA-free materials that are safe for your baby. Easy to clean and designed for comfortable use.`
    };
    
    const description = descriptions[product.category] || `High-quality ${product.name.toLowerCase()} designed with your baby's comfort and safety in mind. Made from premium materials and tested to meet the highest safety standards.`;
    
    document.getElementById('product-description').textContent = description;
    
    // Update specifications
    const specificationsContainer = document.getElementById('product-specifications');
    const specs = getProductSpecifications(product);
    
    let specsHTML = '';
    specs.forEach(spec => {
        specsHTML += `
            <div class="spec-item">
                <span class="spec-label">${spec.name}</span>
                <span class="spec-value">${spec.value}</span>
            </div>
        `;
    });
    
    specificationsContainer.innerHTML = specsHTML;
    
    // Update product highlights
    const highlightsList = document.getElementById('product-highlights-list');
    const highlights = getProductHighlights(product);
    
    let highlightsHTML = '';
    highlights.forEach(highlight => {
        highlightsHTML += `<li>✓ ${highlight}</li>`;
    });
    
    highlightsList.innerHTML = highlightsHTML;
}

function getProductSpecifications(product) {
    const baseSpecs = [
        { name: 'Brand', value: product.brand || 'BabyKing' },
        { name: 'Age Range', value: product.ageGroup || '0-24 months' },
        { name: 'Safety Standard', value: 'CE Certified' },
        { name: 'Warranty', value: '1 Year' },
        { name: 'Material', value: 'Premium Quality' }
    ];
    
    if (product.category === 'baby-fashion') {
        return [
            ...baseSpecs,
            { name: 'Fabric', value: '100% Organic Cotton' },
            { name: 'Care Instructions', value: 'Machine Washable' },
            { name: 'Fit', value: 'True to Size' }
        ];
    } else if (product.category === 'furniture') {
        return [
            ...baseSpecs,
            { name: 'Dimensions', value: '30" x 20" x 35"' },
            { name: 'Weight Capacity', value: '50 lbs' },
            { name: 'Assembly', value: 'Required' }
        ];
    } else if (product.category === 'strollers') {
        return [
            ...baseSpecs,
            { name: 'Weight Limit', value: '50 lbs' },
            { name: 'Folded Size', value: '25" x 18" x 8"' },
            { name: 'Wheel Type', value: 'All-Terrain' }
        ];
    }
    
    return baseSpecs;
}

function getProductHighlights(product) {
    const highlights = {
        'baby-fashion': [
            '100% Organic Cotton',
            'Hypoallergenic & Gentle',
            'Machine Washable',
            'Durable Construction',
            'Safety Tested'
        ],
        'toys': [
            'Educational & Fun',
            'Safe Materials',
            'Age Appropriate Design',
            'Develops Motor Skills',
            'Easy to Clean'
        ],
        'footwear': [
            'Soft & Comfortable',
            'Breathable Materials',
            'Flexible Sole',
            'Easy to Put On',
            'Non-Slip Grip'
        ],
        'furniture': [
            'Premium Wood Construction',
            'Non-Toxic Finish',
            'Safety Standards Compliant',
            'Easy Assembly',
            'Grows with Child'
        ],
        'strollers': [
            '5-Point Safety Harness',
            'One-Hand Fold',
            'All-Terrain Wheels',
            'Large Storage Basket',
            'Adjustable Handlebar'
        ],
        'feeding': [
            'BPA-Free Materials',
            'Easy to Clean',
            'Ergonomic Design',
            'Anti-Colic Features',
            'Dishwasher Safe'
        ]
    };
    
    return highlights[product.category] || [
        'Premium Quality',
        'Safety Tested',
        'Durable Design',
        'Easy to Use',
        'Baby-Safe Materials'
    ];
}

function showRelevantOptions(product) {
    const sizeOptions = document.getElementById('size-options');
    const colorOptions = document.getElementById('color-options');
    
    if (product.category === 'baby-fashion' || product.category === 'footwear') {
        sizeOptions.style.display = 'block';
        colorOptions.style.display = 'block';
    } else {
        sizeOptions.style.display = 'none';
        colorOptions.style.display = 'none';
    }
}

function loadRelatedProducts(product) {
    const relatedGrid = document.getElementById('related-products-grid');
    if (!relatedGrid) return;
    
    // Get products from the same category
    const categoryProducts = productData[product.category] || [];
    const relatedProducts = categoryProducts.filter(p => p.id !== product.id).slice(0, 4);
    
    relatedGrid.innerHTML = '';
    relatedProducts.forEach(relatedProduct => {
        const card = createProductCard(relatedProduct);
        card.classList.add('related-product-card');
        relatedGrid.appendChild(card);
    });
}

// Cart functionality
function addToCart(productId) {
    // Find product in all categories
    let product = null;
    for (const category in productData) {
        product = productData[category].find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) return;
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCartToStorage();
    showNotification(`${product.name} added to cart!`, 'success');
}

function addToCartFromDetail() {
    if (!currentProduct) return;
    
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === currentProduct.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...currentProduct,
            quantity: quantity
        });
    }
    
    updateCartCount();
    saveCartToStorage();
    showNotification(`${currentProduct.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
    saveCartToStorage();
}

function updateCartItemQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartCount();
            renderCartItems();
            saveCartToStorage();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    const isOpen = cartSidebar.classList.contains('open');
    
    if (isOpen) {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
    } else {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        renderCartItems();
    }
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    const cartShippingElement = document.getElementById('cart-shipping');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <button onclick="toggleCart()" class="hero-btn">Continue Shopping</button>
            </div>
        `;
        cartSubtotalElement.textContent = '0.00';
        cartShippingElement.textContent = 'Free';
        cartTotalElement.textContent = '0.00';
        return;
    }
    
    let cartHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-quantity">
                        <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    
    const shipping = subtotal >= 50 ? 0 : 9.99;
    const total = subtotal + shipping;
    
    cartSubtotalElement.textContent = subtotal.toFixed(2);
    cartShippingElement.textContent = shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`;
    cartTotalElement.textContent = total.toFixed(2);
}

function saveCartToStorage() {
    localStorage.setItem('babyking-cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('babyking-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveWishlistToStorage() {
    localStorage.setItem('babyking-wishlist', JSON.stringify(wishlist));
}

function loadWishlistFromStorage() {
    const savedWishlist = localStorage.getItem('babyking-wishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
    }
}

function loadDataFromStorage() {
    loadCartFromStorage();
    loadWishlistFromStorage();
    loadOrdersFromStorage();
    
    // Load user data
    const savedUser = localStorage.getItem('babyking-user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
    }
}

function loadOrdersFromStorage() {
    const savedOrders = localStorage.getItem('babyking-orders');
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
}

function saveOrdersToStorage() {
    localStorage.setItem('babyking-orders', JSON.stringify(orders));
}

// Wishlist functionality
function addToWishlist() {
    if (!currentProduct) return;
    
    const existingItem = wishlist.find(item => item.id === currentProduct.id);
    
    if (!existingItem) {
        wishlist.push(currentProduct);
        saveWishlistToStorage();
        showNotification(`${currentProduct.name} added to wishlist!`, 'success');
        
        // Update wishlist button appearance
        const wishlistBtn = document.querySelector('.wishlist-btn');
        if (wishlistBtn) {
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
            wishlistBtn.style.color = '#ec4899';
        }
    } else {
        showNotification(`${currentProduct.name} is already in your wishlist!`, 'info');
    }
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('main-search');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function performSearch(query) {
    const searchInput = document.getElementById('main-search');
    const searchQuery = query || searchInput.value.trim().toLowerCase();
    
    if (!searchQuery) return;
    
    // Search through all products
    let searchResults = [];
    for (const category in productData) {
        const categoryProducts = productData[category].filter(product => 
            product.name.toLowerCase().includes(searchQuery) ||
            product.brand.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery)
        );
        searchResults = [...searchResults, ...categoryProducts];
    }
    
    if (searchResults.length > 0) {
        // Show search results (for now, show the first category that has results)
        const firstResult = searchResults[0];
        showPage(firstResult.category);
        showNotification(`Found ${searchResults.length} results for "${searchQuery}"`, 'success');
    } else {
        showNotification(`No results found for "${searchQuery}"`, 'info');
    }
}

// Utility functions
function changeQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value) || 1;
    const newValue = Math.max(1, Math.min(10, currentValue + delta));
    quantityInput.value = newValue;
}

function buyNow() {
    if (!currentProduct) return;
    
    addToCartFromDetail();
    showNotification('Redirecting to checkout...', 'success');
    
    // Simulate checkout redirect
    setTimeout(() => {
        showNotification('Checkout functionality would be implemented here.', 'info');
    }, 2000);
}

function checkStock() {
    const pincodeInput = document.getElementById('pincode-input');
    const deliveryEstimate = document.getElementById('delivery-estimate');
    const pincode = pincodeInput.value.trim();
    
    if (!pincode) {
        showNotification('Please enter a valid pincode', 'error');
        return;
    }
    
    // Simulate stock check
    setTimeout(() => {
        deliveryEstimate.innerHTML = `
            <div style="color: #16a34a; font-weight: 600;">✓ Available in your area</div>
            <div style="font-size: 12px; color: #6b7280;">Estimated delivery: 2-3 business days</div>
        `;
        showNotification('Stock available in your area!', 'success');
    }, 1000);
}

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
}

function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification-toast');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    
    const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
    
    notification.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

function setupEventListeners() {
    // Size and color option buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('size-btn')) {
            document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        }
        
        if (e.target.classList.contains('color-btn')) {
            document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        }
    });
}

// FAQ functionality
function toggleFAQ(element) {
    const faqItem = element.parentNode;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Contact form functionality
function submitContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    event.target.reset();
}

// Account functionality
function showAccountTab(tabName) {
    // Hide all account tabs
    document.querySelectorAll('.account-tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    
    document.querySelectorAll('.account-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    document.querySelector(`[onclick="showAccountTab('${tabName}')"]`).classList.add('active');
    
    // Load orders if orders tab is selected
    if (tabName === 'orders') {
        renderOrdersHistory();
    }
}

function renderOrdersHistory() {
    const ordersList = document.getElementById('orders-list');
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="no-orders">
                <i class="fas fa-shopping-bag" style="font-size: 48px; color: #d1d5db; margin-bottom: 20px;"></i>
                <p>You haven't placed any orders yet.</p>
                <button onclick="showPage('home')" class="hero-btn">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    let ordersHTML = '';
    
    orders.forEach(order => {
        const statusClass = order.status.toLowerCase().replace(' ', '-');
        
        ordersHTML += `
            <div class="order-item">
                <div class="order-header">
                    <div class="order-number">Order #${order.orderNumber}</div>
                    <div class="order-date">${order.orderDate}</div>
                    <div class="order-status ${statusClass}">${order.status}</div>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item-detail">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="item-info">
                                <div class="item-name">${item.name}</div>
                                <div class="item-price">₹${item.price} x ${item.quantity}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="order-total">Total: ₹${order.total.toFixed(2)}</div>
            </div>
        `;
    });
    
    ordersList.innerHTML = ordersHTML;
}

function showLoginForm() {
    document.querySelector('.login-form').style.display = 'block';
    document.querySelector('.register-form').style.display = 'none';
}

function showRegisterForm() {
    document.querySelector('.login-form').style.display = 'none';
    document.querySelector('.register-form').style.display = 'block';
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate login
    if (email && password) {
        isLoggedIn = true;
        currentUser = { email, name: 'John Doe' };
        localStorage.setItem('babyking-user', JSON.stringify(currentUser));
        
        showNotification('Login successful!', 'success');
        showAccountTab('orders');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('regFirstName').value;
    const lastName = document.getElementById('regLastName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Simulate registration
    if (firstName && lastName && email && password) {
        isLoggedIn = true;
        currentUser = { email, name: `${firstName} ${lastName}` };
        localStorage.setItem('babyking-user', JSON.stringify(currentUser));
        
        showNotification('Registration successful!', 'success');
        showAccountTab('orders');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function updateProfile(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const profileData = Object.fromEntries(formData);
    
    // Update current user
    currentUser = { ...currentUser, ...profileData };
    localStorage.setItem('babyking-user', JSON.stringify(currentUser));
    
    showNotification('Profile updated successfully!', 'success');
}

// Cart actions
function viewFullCart() {
    toggleCart();
    // In a real application, this would navigate to a full cart page
    showNotification('Full cart page would be implemented here', 'info');
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    toggleCart();
    showCheckoutPage();
}

function showCheckoutPage() {
    showPage('checkout');
    renderCheckoutItems();
    updateCheckoutTotals();
    
    // Pre-fill form if user is logged in
    if (currentUser && isLoggedIn) {
        const emailField = document.getElementById('checkout-email');
        if (emailField && currentUser.email) {
            emailField.value = currentUser.email;
        }
    }
}

function renderCheckoutItems() {
    const checkoutItemsContainer = document.getElementById('checkout-items');
    
    if (cart.length === 0) {
        checkoutItemsContainer.innerHTML = '<p>No items in cart</p>';
        return;
    }
    
    let itemsHTML = '';
    
    cart.forEach(item => {
        itemsHTML += `
            <div class="checkout-item">
                <div class="checkout-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="checkout-item-info">
                    <div class="checkout-item-name">${item.name}</div>
                    <div class="checkout-item-details">
                        <span>Qty: ${item.quantity}</span>
                        <span class="checkout-item-price">₹${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    checkoutItemsContainer.innerHTML = itemsHTML;
}

function updateCheckoutTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Get selected delivery method
    const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked');
    let shippingCost = 0;
    
    if (deliveryMethod) {
        switch (deliveryMethod.value) {
            case 'express':
                shippingCost = 9.99;
                break;
            case 'overnight':
                shippingCost = 19.99;
                break;
            default:
                shippingCost = subtotal >= 50 ? 0 : 9.99;
        }
    }
    
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shippingCost + tax;
    
    document.getElementById('checkout-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('checkout-shipping').textContent = shippingCost === 0 ? 'Free' : `₹${shippingCost.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `₹${total.toFixed(2)}`;
}

function updateShipping() {
    updateCheckoutTotals();
}

function processOrder(event) {
    event.preventDefault();
    
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(event.target);
    const orderData = Object.fromEntries(formData);
    
    // Validate required fields
    const requiredFields = ['email', 'firstName', 'lastName', 'address', 'city', 'state', 'zip'];
    for (const field of requiredFields) {
        if (!orderData[field]) {
            showNotification(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field`, 'error');
            return;
        }
    }
    
    // Validate payment method
    if (orderData.paymentMethod === 'card') {
        const cardFields = ['cardNumber', 'expiry', 'cvv', 'cardName'];
        for (const field of cardFields) {
            if (!orderData[field]) {
                showNotification(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field`, 'error');
                return;
            }
        }
    }
    
    // Show processing message
    const submitBtn = event.target.querySelector('.place-order-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate order processing
    setTimeout(() => {
        completeOrder(orderData);
    }, 2000);
}

function completeOrder(orderData) {
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let shippingCost = 0;
    
    switch (orderData.deliveryMethod) {
        case 'express':
            shippingCost = 9.99;
            break;
        case 'overnight':
            shippingCost = 19.99;
            break;
        default:
            shippingCost = subtotal >= 50 ? 0 : 9.99;
    }
    
    const tax = subtotal * 0.08;
    const total = subtotal + shippingCost + tax;
    
    // Generate order number
    const orderNumber = 'BK' + Date.now().toString().slice(-8);
    
    // Create order object
    const order = {
        orderNumber: orderNumber,
        orderDate: new Date().toLocaleDateString(),
        email: orderData.email,
        customer: {
            firstName: orderData.firstName,
            lastName: orderData.lastName,
            email: orderData.email,
            phone: orderData.phone || ''
        },
        shippingAddress: {
            address: orderData.address,
            apartment: orderData.apartment || '',
            city: orderData.city,
            state: orderData.state,
            zip: orderData.zip
        },
        paymentMethod: orderData.paymentMethod,
        deliveryMethod: orderData.deliveryMethod,
        items: [...cart],
        subtotal: subtotal,
        shipping: shippingCost,
        tax: tax,
        total: total,
        status: 'Processing',
        timestamp: Date.now()
    };
    
    // Save order to localStorage
    orders.unshift(order); // Add to beginning of array
    saveOrdersToStorage();
    
    // Set current order for confirmation page
    currentOrder = order;
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
    
    // Show confirmation page
    showOrderConfirmation();
    
    // Show success notification
    showNotification('Order placed successfully!', 'success');
}

function showOrderConfirmation() {
    if (!currentOrder) return;
    
    showPage('order-confirmation');
    
    // Populate confirmation details
    document.getElementById('confirmation-order-number').textContent = currentOrder.orderNumber;
    document.getElementById('confirmation-order-date').textContent = currentOrder.orderDate;
    document.getElementById('confirmation-email').textContent = currentOrder.email;
    document.getElementById('confirmation-total').textContent = `₹${currentOrder.total.toFixed(2)}`;
    
    // Populate items
    const confirmationItems = document.getElementById('confirmation-items');
    let itemsHTML = '';
    
    currentOrder.items.forEach(item => {
        itemsHTML += `
            <div class="confirmed-item">
                <div>
                    <div class="confirmed-item-name">${item.name}</div>
                    <div class="confirmed-item-qty">Quantity: ${item.quantity}</div>
                </div>
                <div class="confirmed-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `;
    });
    
    confirmationItems.innerHTML = itemsHTML;
    
    // Populate shipping address
    const shippingAddress = document.getElementById('confirmation-shipping-address');
    shippingAddress.innerHTML = `
        <div><strong>Shipping Address:</strong></div>
        <div>${currentOrder.customer.firstName} ${currentOrder.customer.lastName}</div>
        <div>${currentOrder.shippingAddress.address}</div>
        ${currentOrder.shippingAddress.apartment ? `<div>${currentOrder.shippingAddress.apartment}</div>` : ''}
        <div>${currentOrder.shippingAddress.city}, ${currentOrder.shippingAddress.state} ${currentOrder.shippingAddress.zip}</div>
    `;
    
    // Populate delivery method
    const deliveryMethod = document.getElementById('confirmation-delivery-method');
    let deliveryText = '';
    switch (currentOrder.deliveryMethod) {
        case 'express':
            deliveryText = 'Express Delivery (1-2 business days)';
            break;
        case 'overnight':
            deliveryText = 'Overnight Delivery (Next business day)';
            break;
        default:
            deliveryText = 'Standard Delivery (3-7 business days)';
    }
    
    deliveryMethod.innerHTML = `
        <div><strong>Delivery Method:</strong></div>
        <div>${deliveryText}</div>
    `;
}

// Filter and sort functionality
function applyFilters(category) {
    // Get all checked filters
    const categoryPage = document.getElementById(`${category}-page`);
    const checkedFilters = categoryPage.querySelectorAll('.filter-options input[type="checkbox"]:checked');
    
    console.log(`Applied ${checkedFilters.length} filters for ${category}`);
    showNotification(`Filters applied for ${category}`, 'info');
    
    // In a real application, you would filter the products here
}

function applySorting(sortBy, category) {
    console.log(`Sorting ${category} by ${sortBy}`);
    showNotification(`Sorted by ${sortBy}`, 'info');
    
    // In a real application, you would sort the products here
}

// Scroll to top functionality
function setupScrollToTop() {
    const scrollBtn = document.getElementById('scroll-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Review functionality
function openReviewModal() {
    showNotification('Review modal would open here', 'info');
}

// Global functions for HTML onclick events
window.showPage = showPage;
window.addToCart = addToCart;
window.addToCartFromDetail = addToCartFromDetail;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.toggleCart = toggleCart;
window.performSearch = performSearch;
window.changeQuantity = changeQuantity;
window.buyNow = buyNow;
window.checkStock = checkStock;
window.showTab = showTab;
window.viewProductDetail = viewProductDetail;
window.applyFilters = applyFilters;
window.applySorting = applySorting;
window.toggleFAQ = toggleFAQ;
window.submitContactForm = submitContactForm;
window.showAccountTab = showAccountTab;
window.showLoginForm = showLoginForm;
window.showRegisterForm = showRegisterForm;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.updateProfile = updateProfile;
window.viewFullCart = viewFullCart;
window.proceedToCheckout = proceedToCheckout;
window.scrollToTop = scrollToTop;
window.addToWishlist = addToWishlist;
window.openReviewModal = openReviewModal;
window.showCheckoutPage = showCheckoutPage;
window.updateShipping = updateShipping;
window.processOrder = processOrder;