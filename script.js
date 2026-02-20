// Vendor Data
const vendors = [
    {
        id: 1,
        name: "Green Valley Farms",
        category: "produce",
        rating: 4.8,
        location: "2.5 miles away",
        image: "https://picsum.photos/seed/farm1/400/300.jpg",
        description: "Family-owned farm providing fresh, organic produce since 1985. We specialize in seasonal vegetables and fruits grown with sustainable practices.",
        products: ["Tomatoes", "Lettuce", "Carrots", "Apples", "Berries"],
        contact: {
            phone: "+1 (555) 123-4567",
            email: "info@greenvalleyfarms.com",
            address: "123 Farm Road, Countryside"
        }
    },
    {
        id: 2,
        name: "Artisan Crafts Co.",
        category: "handmade",
        rating: 4.9,
        location: "1.2 miles away",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiHw55SWLlsuRU_MdM73Oc73XVHXBkd61gbQ&s",
        description: "Local artisans creating unique handmade crafts, pottery, and custom artwork. Each piece is carefully crafted with love and attention to detail.",
        products: ["Pottery", "Jewelry", "Paintings", "Wood Crafts", "Textiles"],
        contact: {
            phone: "+1 (555) 234-5678",
            email: "hello@artisancrafts.com",
            address: "456 Art Street, Downtown"
        }
    },
    {
        id: 3,
        name: "Urban Style Boutique",
        category: "clothing",
        rating: 4.6,
        location: "0.8 miles away",
        image: "https://picsum.photos/seed/clothing1/400/300.jpg",
        description: "Trendy local clothing boutique featuring sustainable fashion from local designers. We offer unique styles that you won't find in big box stores.",
        products: ["Dresses", "Shirts", "Accessories", "Shoes", "Bags"],
        contact: {
            phone: "+1 (555) 345-6789",
            email: "info@urbanstyle.com",
            address: "789 Fashion Ave, City Center"
        }
    },
    {
        id: 4,
        name: "Street Food Paradise",
        category: "food",
        rating: 4.7,
        location: "1.5 miles away",
        image: "https://picsum.photos/seed/food1/400/300.jpg",
        description: "Authentic street food vendor serving delicious meals made with fresh, locally-sourced ingredients. From tacos to gourmet burgers, we have it all!",
        products: ["Tacos", "Burgers", "Sandwiches", "Salads", "Desserts"],
        contact: {
            phone: "+1 (555) 456-7890",
            email: "taste@streetfood.com",
            address: "321 Food Court, Market District"
        }
    },
    {
        id: 5,
        name: "Tech Haven",
        category: "electronics",
        rating: 4.5,
        location: "3.2 miles away",
        image: "https://picsum.photos/seed/tech1/400/300.jpg",
        description: "Local electronics store offering the latest gadgets, accessories, and repair services. We provide personalized service and expert advice.",
        products: ["Smartphones", "Laptops", "Accessories", "Gaming", "Repair Service"],
        contact: {
            phone: "+1 (555) 567-8901",
            email: "support@techhaven.com",
            address: "654 Tech Plaza, Innovation Park"
        }
    },
    {
        id: 6,
        name: "Home Services Pro",
        category: "services",
        rating: 4.9,
        location: "2.1 miles away",
        image: "https://picsum.photos/seed/service1/400/300.jpg",
        description: "Professional home services including plumbing, electrical work, and general maintenance. Licensed, insured, and trusted by the community.",
        products: ["Plumbing", "Electrical", "Carpentry", "Cleaning", "Landscaping"],
        contact: {
            phone: "+1 (555) 678-9012",
            email: "service@homeservices.com",
            address: "987 Service Road, Residential Area"
        }
    },
    {
        id: 7,
        name: "Fresh Harvest Market",
        category: "produce",
        rating: 4.7,
        location: "1.8 miles away",
        image: "https://picsum.photos/seed/farm2/400/300.jpg",
        description: "Local farmers' market featuring the freshest produce from regional farms. Open daily with seasonal specials and farm events.",
        products: ["Vegetables", "Fruits", "Honey", "Eggs", "Dairy"],
        contact: {
            phone: "+1 (555) 789-0123",
            email: "info@freshharvest.com",
            address: "147 Market Street, Town Square"
        }
    },
    {
        id: 8,
        name: "Crafty Hands Studio",
        category: "handmade",
        rating: 4.8,
        location: "0.5 miles away",
        image: "https://picsum.photos/seed/craft2/400/300.jpg",
        description: "Creative studio offering handmade candles, soaps, and home decor items. All products are natural, eco-friendly, and beautifully crafted.",
        products: ["Candles", "Soaps", "Home Decor", "Gift Sets", "Custom Orders"],
        contact: {
            phone: "+1 (555) 890-1234",
            email: "create@craftyhands.com",
            address: "258 Craft Lane, Art District"
        }
    }
];

// Global Variables
let currentVendors = [...vendors];
let selectedCategory = 'all';

// DOM Elements
const loadingOverlay = document.getElementById('loadingOverlay');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');
const vendorsGrid = document.getElementById('vendorsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const modal = document.getElementById('vendorModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    setTimeout(() => {
        loadingOverlay.classList.add('hidden');
    }, 1000);

    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Render vendors
    renderVendors(currentVendors);

    // Setup event listeners
    setupEventListeners();

    // Setup scroll reveal
    setupScrollReveal();
});

// Theme Toggle
themeToggle.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// Mobile Menu Toggle
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Setup Event Listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterVendors(searchTerm, selectedCategory);
    });

    // Category filter
    categoryFilter.addEventListener('change', function() {
        selectedCategory = this.value;
        const searchTerm = searchInput.value.toLowerCase();
        filterVendors(searchTerm, selectedCategory);
    });

    // Sort functionality
    sortFilter.addEventListener('change', function() {
        sortVendors(this.value);
    });

    // Category cards click
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            selectedCategory = category;
            categoryFilter.value = category;
            filterVendors('', category);
            scrollToSection('vendors');
        });
    });

    // Modal close events
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Contact form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactForm();
    });

    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Render Vendors
function renderVendors(vendorsToRender) {
    vendorsGrid.innerHTML = '';
    
    vendorsToRender.forEach((vendor, index) => {
        const vendorCard = createVendorCard(vendor);
        vendorCard.style.animationDelay = `${index * 0.1}s`;
        vendorsGrid.appendChild(vendorCard);
    });
}

// Create Vendor Card
function createVendorCard(vendor) {
    const card = document.createElement('div');
    card.className = 'vendor-card glass-card reveal';
    card.innerHTML = `
        <img src="${vendor.image}" alt="${vendor.name}" class="vendor-image">
        <div class="vendor-info">
            <div class="vendor-header">
                <h3 class="vendor-name">${vendor.name}</h3>
                <span class="vendor-category">${getCategoryLabel(vendor.category)}</span>
            </div>
            <div class="vendor-rating">${getStars(vendor.rating)} ${vendor.rating}</div>
            <div class="vendor-location">
                <span>📍</span>
                <span>${vendor.location}</span>
            </div>
            <button class="vendor-details-btn" onclick="openVendorModal(${vendor.id})">
                View Details
            </button>
        </div>
    `;
    return card;
}

// Get Category Label
function getCategoryLabel(category) {
    const labels = {
        produce: 'Fresh Produce',
        handmade: 'Handmade Crafts',
        clothing: 'Clothing',
        food: 'Street Food',
        electronics: 'Electronics',
        services: 'Services'
    };
    return labels[category] || category;
}

// Get Star Rating
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) stars += '★';
    if (halfStar) stars += '☆';
    for (let i = 0; i < emptyStars; i++) stars += '☆';
    
    return stars;
}

// Filter Vendors
function filterVendors(searchTerm, category) {
    let filtered = vendors;
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(vendor => vendor.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(vendor => 
            vendor.name.toLowerCase().includes(searchTerm) ||
            vendor.description.toLowerCase().includes(searchTerm) ||
            getCategoryLabel(vendor.category).toLowerCase().includes(searchTerm)
        );
    }
    
    currentVendors = filtered;
    renderVendors(currentVendors);
    
    // Re-trigger scroll reveal
    setTimeout(() => {
        setupScrollReveal();
    }, 100);
}

// Sort Vendors
function sortVendors(sortBy) {
    let sorted = [...currentVendors];
    
    switch(sortBy) {
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'location':
            sorted.sort((a, b) => {
                const distA = parseFloat(a.location);
                const distB = parseFloat(b.location);
                return distA - distB;
            });
            break;
    }
    
    renderVendors(sorted);
}

// Open Vendor Modal
function openVendorModal(vendorId) {
    const vendor = vendors.find(v => v.id === vendorId);
    if (!vendor) return;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${vendor.image}" alt="${vendor.name}" class="modal-vendor-image">
            <h2 class="modal-vendor-name">${vendor.name}</h2>
            <span class="modal-vendor-category">${getCategoryLabel(vendor.category)}</span>
            <div class="modal-vendor-rating">${getStars(vendor.rating)} ${vendor.rating}</div>
        </div>
        
        <div class="modal-section">
            <h3>About</h3>
            <p>${vendor.description}</p>
        </div>
        
        <div class="modal-section">
            <h3>Products & Services</h3>
            <div class="products-grid">
                ${vendor.products.map(product => `
                    <div class="product-item">
                        <div class="product-icon">${getProductIcon(product)}</div>
                        <div class="product-name">${product}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h3>Contact Information</h3>
            <p><strong>📍 Address:</strong> ${vendor.contact.address}</p>
            <p><strong>📞 Phone:</strong> ${vendor.contact.phone}</p>
            <p><strong>📧 Email:</strong> ${vendor.contact.email}</p>
        </div>
        
        <div class="modal-section">
            <h3>Get in Touch</h3>
            <div class="contact-buttons">
                <a href="https://wa.me/15551234567?text=Hi%20${encodeURIComponent(vendor.name)}!%20I'm%20interested%20in%20your%20products." 
                   class="contact-btn whatsapp-btn" target="_blank">
                    <span>💬</span>
                    <span>WhatsApp</span>
                </a>
                <a href="https://maps.google.com/?q=${encodeURIComponent(vendor.contact.address)}" 
                   class="contact-btn maps-btn" target="_blank">
                    <span>🗺️</span>
                    <span>Get Directions</span>
                </a>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Get Product Icon
function getProductIcon(product) {
    const icons = {
        'Tomatoes': '🍅',
        'Lettuce': '🥬',
        'Carrots': '🥕',
        'Apples': '🍎',
        'Berries': '🫐',
        'Pottery': '🏺',
        'Jewelry': '💍',
        'Paintings': '🎨',
        'Wood Crafts': '🪵',
        'Textiles': '🧵',
        'Dresses': '👗',
        'Shirts': '👔',
        'Accessories': '👜',
        'Shoes': '👟',
        'Bags': '🎒',
        'Tacos': '🌮',
        'Burgers': '🍔',
        'Sandwiches': '🥪',
        'Salads': '🥗',
        'Desserts': '🍰',
        'Smartphones': '📱',
        'Laptops': '💻',
        'Accessories': '🎧',
        'Gaming': '🎮',
        'Repair Service': '🔧',
        'Plumbing': '🔧',
        'Electrical': '⚡',
        'Carpentry': '🔨',
        'Cleaning': '🧹',
        'Landscaping': '🌳',
        'Vegetables': '🥬',
        'Fruits': '🍓',
        'Honey': '🍯',
        'Eggs': '🥚',
        'Dairy': '🥛',
        'Candles': '🕯️',
        'Soaps': '🧼',
        'Home Decor': '🏠',
        'Gift Sets': '🎁',
        'Custom Orders': '✨'
    };
    return icons[product] || '📦';
}

// Handle Contact Form
function handleContactForm() {
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <div class="glass-card" style="padding: 1.5rem; margin-top: 1rem; text-align: center;">
                <h3 style="color: var(--accent); margin-bottom: 0.5rem;">✅ Message Sent Successfully!</h3>
                <p>Thank you for contacting us. We'll get back to you soon.</p>
            </div>
        `;
        
        contactForm.appendChild(successMessage);
        contactForm.reset();
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }, 1500);
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Setup Scroll Reveal
function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };
    
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add ripple effect to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('cta-button') || 
        e.target.classList.contains('vendor-details-btn') || 
        e.target.classList.contains('submit-btn')) {
        
        const button = e.target;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .cta-button,
    .vendor-details-btn,
    .submit-btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

