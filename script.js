// Navigation Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth Scroll Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Budget Range Slider
const budgetSlider = document.getElementById('budget');
const budgetValue = document.getElementById('budgetValue');

if (budgetSlider && budgetValue) {
    budgetSlider.addEventListener('input', (e) => {
        budgetValue.textContent = e.target.value;
    });
}

// Sample Product Data
const productDatabase = [
    {
        category: 'personal-care',
        name: 'Bamboo Toothbrush Set',
        description: 'Biodegradable bamboo toothbrushes with charcoal-infused bristles. Pack of 4.',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop',
        tags: ['Carbon Neutral', 'Recyclable', 'Vegan'],
        match: 96,
        priorities: ['carbon-neutral', 'recyclable', 'vegan']
    },
    {
        category: 'personal-care',
        name: 'Organic Shampoo Bar',
        description: 'Zero-waste shampoo bar made with organic ingredients. Lasts 80+ washes.',
        price: 18.50,
        image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop',
        tags: ['Organic', 'Zero Waste', 'Vegan'],
        match: 94,
        priorities: ['organic', 'recyclable', 'vegan']
    },
    {
        category: 'home-living',
        name: 'Reusable Beeswax Wraps',
        description: 'Set of 5 organic cotton wraps coated with beeswax. Replace plastic wrap.',
        price: 22.00,
        image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop',
        tags: ['Organic', 'Reusable', 'Local'],
        match: 92,
        priorities: ['organic', 'recyclable', 'local']
    },
    {
        category: 'home-living',
        name: 'Bamboo Kitchen Utensil Set',
        description: 'Complete 6-piece cooking utensil set made from sustainable bamboo.',
        price: 35.99,
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
        tags: ['Sustainable', 'Carbon Neutral', 'Fair Trade'],
        match: 90,
        priorities: ['carbon-neutral', 'fair-trade']
    },
    {
        category: 'fashion',
        name: 'Organic Cotton Tote Bag',
        description: 'Durable canvas tote made from 100% organic cotton. Perfect for shopping.',
        price: 28.00,
        image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop',
        tags: ['Organic', 'Fair Trade', 'Recyclable'],
        match: 94,
        priorities: ['organic', 'fair-trade', 'recyclable']
    },
    {
        category: 'fashion',
        name: 'Recycled Polyester Backpack',
        description: 'Stylish backpack made from 100% recycled ocean plastic. Water-resistant.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
        tags: ['Recycled', 'Ocean Plastic', 'Carbon Neutral'],
        match: 88,
        priorities: ['carbon-neutral', 'recyclable']
    },
    {
        category: 'food-beverage',
        name: 'Stainless Steel Water Bottle',
        description: 'Insulated bottle keeps drinks cold for 24h, hot for 12h. BPA-free.',
        price: 42.00,
        image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
        tags: ['Reusable', 'BPA-Free', 'Carbon Neutral'],
        match: 95,
        priorities: ['carbon-neutral', 'recyclable']
    },
    {
        category: 'food-beverage',
        name: 'Organic Coffee Beans',
        description: 'Fair trade organic coffee beans from sustainable farms. 1lb bag.',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
        tags: ['Organic', 'Fair Trade', 'Local'],
        match: 91,
        priorities: ['organic', 'fair-trade', 'local']
    },
    {
        category: 'electronics',
        name: 'Solar Power Bank',
        description: '20,000mAh solar-powered portable charger. Charges via solar or USB.',
        price: 65.00,
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
        tags: ['Solar Powered', 'Sustainable', 'Carbon Neutral'],
        match: 92,
        priorities: ['carbon-neutral']
    },
    {
        category: 'electronics',
        name: 'Eco-Friendly Phone Case',
        description: 'Biodegradable phone case made from plant-based materials. Protective & stylish.',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
        tags: ['Biodegradable', 'Plant-Based', 'Recyclable'],
        match: 89,
        priorities: ['recyclable', 'organic']
    },
    {
        category: 'outdoor',
        name: 'Recycled Yoga Mat',
        description: 'Premium yoga mat made from recycled rubber. Non-slip, eco-friendly.',
        price: 58.00,
        image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
        tags: ['Recycled', 'Non-Toxic', 'Sustainable'],
        match: 87,
        priorities: ['recyclable', 'carbon-neutral']
    },
    {
        category: 'outdoor',
        name: 'Sustainable Camping Set',
        description: 'Complete camping kit with bamboo utensils, reusable containers, and more.',
        price: 125.00,
        image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=400&fit=crop',
        tags: ['Sustainable', 'Reusable', 'Carbon Neutral'],
        match: 93,
        priorities: ['carbon-neutral', 'recyclable']
    }
];

// Form Submission Handler
const preferenceForm = document.getElementById('preferenceForm');
const resultsPanel = document.getElementById('resultsPanel');
const emptyState = document.getElementById('emptyState');
const resultsContent = document.getElementById('resultsContent');
const loadingState = document.getElementById('loadingState');
const productGrid = document.getElementById('productGrid');
const matchCount = document.getElementById('matchCount');

if (preferenceForm) {
    preferenceForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form values
        const category = document.getElementById('category').value;
        const budget = parseInt(document.getElementById('budget').value);
        const priorities = Array.from(document.querySelectorAll('.checkbox-input:checked')).map(cb => cb.value);
        const lifestyle = document.querySelector('.radio-input:checked')?.value;

        if (!category) {
            alert('Please select a product category');
            return;
        }

        // Show loading state
        emptyState.style.display = 'none';
        resultsContent.style.display = 'none';
        loadingState.style.display = 'flex';

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Filter and score products
        let filteredProducts = productDatabase.filter(product => {
            return product.category === category && product.price <= budget;
        });

        // Score products based on priorities
        filteredProducts = filteredProducts.map(product => {
            let score = product.match;

            // Boost score if product matches selected priorities
            const matchingPriorities = product.priorities.filter(p => priorities.includes(p));
            score += matchingPriorities.length * 2;

            // Lifestyle adjustments
            if (lifestyle === 'minimalist' && product.price < budget * 0.7) score += 3;
            if (lifestyle === 'active' && product.category === 'outdoor') score += 5;
            if (lifestyle === 'family' && product.tags.includes('Non-Toxic')) score += 4;
            if (lifestyle === 'professional' && product.price > budget * 0.6) score += 2;

            return { ...product, match: Math.min(score, 99) };
        });

        // Sort by match score
        filteredProducts.sort((a, b) => b.match - a.match);

        // Take top 6 results
        filteredProducts = filteredProducts.slice(0, 6);

        // Display results
        displayResults(filteredProducts);
    });
}

function displayResults(products) {
    // Hide loading, show results
    loadingState.style.display = 'none';
    resultsContent.style.display = 'block';

    // Update match count
    matchCount.textContent = products.length;

    // Clear previous results
    productGrid.innerHTML = '';

    if (products.length === 0) {
        productGrid.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-secondary);">
                <p>No products found matching your criteria. Try adjusting your preferences.</p>
            </div>
        `;
        return;
    }

    // Create product cards
    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/80x80/10b981/ffffff?text=Eco'">
            <div class="product-info">
                <div class="product-header">
                    <h4 class="product-name">${product.name}</h4>
                    <div class="product-match">${product.match}% Match</div>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-tags">
                    ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
                </div>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="product-action" onclick="viewProduct('${product.name}')">View Details</button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);

        // Animate card entrance
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function viewProduct(productName) {
    alert(`Viewing details for: ${productName}\n\nIn a real application, this would open a detailed product page with more information, reviews, and purchase options.`);
}

// Add SVG gradient for progress ring
const svg = document.querySelector('.progress-ring');
if (svg) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'progress-gradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#10b981');

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#059669');

    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.insertBefore(defs, svg.firstChild);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card, .analytics-card, .process-step').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const valueElement = entry.target.querySelector('.stat-value, .value-number, .metric-value');
            if (valueElement) {
                const text = valueElement.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number) {
                    valueElement.textContent = '0';
                    setTimeout(() => {
                        animateCounter(valueElement, number, 1500);
                        // Add back any suffix
                        setTimeout(() => {
                            valueElement.textContent = text;
                        }, 1500);
                    }, 200);
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item, .impact-value, .analytics-card').forEach(stat => {
    statsObserver.observe(stat);
});

// Chart Bar Animation
const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.chart-bar');
            bars.forEach((bar, index) => {
                setTimeout(() => {
                    bar.style.transition = 'height 0.8s ease';
                    const height = bar.style.height;
                    bar.style.height = '0';
                    setTimeout(() => {
                        bar.style.height = height;
                    }, 50);
                }, index * 100);
            });
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.mini-chart').forEach(chart => {
    chartObserver.observe(chart);
});

// Progress Ring Animation
const progressRing = document.querySelector('.progress-ring-fill');
if (progressRing) {
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    progressRing.style.strokeDashoffset = '133.5'; // 75% of 534
                }, 200);
            }
        });
    }, { threshold: 0.5 });

    progressObserver.observe(progressRing);
}

// Parallax Effect for Hero Background
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const orbs = document.querySelectorAll('.gradient-orb');

    orbs.forEach((orb, index) => {
        const speed = 0.5 + (index * 0.2);
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// BUTTON FUNCTIONALITY & USER INTERACTIONS
// ============================================

// Sign In Button Handler
document.querySelectorAll('.btn-secondary').forEach(btn => {
    if (btn.textContent.trim() === 'Sign In') {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Sign In', 'Sign in functionality would connect to your authentication system. For demo purposes, this would open a login modal.', 'info');
        });
    }
});

// Get Started Buttons Handler
document.querySelectorAll('.btn-primary').forEach(btn => {
    const text = btn.textContent.trim();
    if (text.includes('Get Started') || text.includes('Start Discovering')) {
        btn.addEventListener('click', (e) => {
            if (!btn.closest('form')) { // Don't interfere with form submit buttons
                e.preventDefault();
                scrollToSection('dashboard');
                // Highlight the form
                const inputPanel = document.querySelector('.input-panel');
                if (inputPanel) {
                    inputPanel.style.animation = 'pulse-highlight 1s ease';
                    setTimeout(() => {
                        inputPanel.style.animation = '';
                    }, 1000);
                }
            }
        });
    }
});

// Watch Demo Button Handler
document.querySelectorAll('.btn-outline').forEach(btn => {
    if (btn.textContent.includes('Watch Demo')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showVideoModal();
        });
    }
});

// View Details Buttons (handled in displayResults function)
window.viewProduct = function (productName) {
    const product = productDatabase.find(p => p.name === productName);
    if (product) {
        showProductModal(product);
    }
};

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(title, message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification-toast');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification-toast notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                ${getNotificationIcon(type)}
            </div>
            <div class="notification-text">
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 5L15 15M5 15L15 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M8 12L11 15L16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        error: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8V12M12 16V16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        warning: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 20H22L12 2Z" stroke="currentColor" stroke-width="2"/><path d="M12 10V14M12 18V18.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        info: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16V12M12 8V8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    };
    return icons[type] || icons.info;
}

// ============================================
// MODAL SYSTEM
// ============================================

function showVideoModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-container">
            <div class="modal-header">
                <h3 class="modal-title">EcoMatch Demo Video</h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                <div class="video-placeholder">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                        <circle cx="40" cy="40" r="38" stroke="currentColor" stroke-width="2"/>
                        <path d="M32 26L56 40L32 54V26Z" fill="currentColor"/>
                    </svg>
                    <p style="margin-top: 1.5rem; color: var(--text-secondary);">
                        Demo video would be embedded here.<br/>
                        This could be a YouTube video, Vimeo, or custom video player.
                    </p>
                    <button class="btn-primary" style="margin-top: 1.5rem;" onclick="this.closest('.modal-overlay').remove(); scrollToSection('dashboard');">
                        Try It Yourself
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    });
}

function showProductModal(product) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-container modal-large">
            <div class="modal-header">
                <h3 class="modal-title">${product.name}</h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                <div class="product-detail-grid">
                    <div class="product-detail-image">
                        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x400/10b981/ffffff?text=Eco+Product'">
                    </div>
                    <div class="product-detail-info">
                        <div class="product-match-badge">${product.match}% Match</div>
                        <h4 style="font-size: 1.5rem; margin: 1rem 0;">$${product.price.toFixed(2)}</h4>
                        <p style="color: var(--text-secondary); line-height: 1.7; margin-bottom: 1.5rem;">
                            ${product.description}
                        </p>
                        <div class="product-tags" style="margin-bottom: 1.5rem;">
                            ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
                        </div>
                        <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--border-radius-md); margin-bottom: 1.5rem;">
                            <h5 style="font-weight: 600; margin-bottom: 0.75rem;">Sustainability Features:</h5>
                            <ul style="list-style: none; padding: 0; margin: 0;">
                                ${product.priorities.map(p => `
                                    <li style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <circle cx="10" cy="10" r="9" fill="var(--primary-green)" opacity="0.2"/>
                                            <path d="M6 10L9 13L14 7" stroke="var(--primary-green)" stroke-width="2" stroke-linecap="round"/>
                                        </svg>
                                        <span style="text-transform: capitalize;">${p.replace('-', ' ')}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        <div class="modal-actions">
                            <button class="btn-primary btn-large" onclick="addToCart('${product.name}')">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M3 3H5L7 13H17L19 5H7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <circle cx="8" cy="17" r="1" fill="currentColor"/>
                                    <circle cx="16" cy="17" r="1" fill="currentColor"/>
                                </svg>
                                <span>Add to Cart</span>
                            </button>
                            <button class="btn-outline btn-large" onclick="shareProduct('${product.name}')">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M15 7C16.1046 7 17 6.10457 17 5C17 3.89543 16.1046 3 15 3C13.8954 3 13 3.89543 13 5C13 6.10457 13.8954 7 15 7Z" stroke="currentColor" stroke-width="2"/>
                                    <path d="M5 12C6.10457 12 7 11.1046 7 10C7 8.89543 6.10457 8 5 8C3.89543 8 3 8.89543 3 10C3 11.1046 3.89543 12 5 12Z" stroke="currentColor" stroke-width="2"/>
                                    <path d="M15 17C16.1046 17 17 16.1046 17 15C17 13.8954 16.1046 13 15 13C13.8954 13 13 13.8954 13 15C13 16.1046 13.8954 17 15 17Z" stroke="currentColor" stroke-width="2"/>
                                    <path d="M7 11L13 14M7 9L13 6" stroke="currentColor" stroke-width="2"/>
                                </svg>
                                <span>Share</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    });
}

function addToCart(productName) {
    showNotification('Added to Cart', `${productName} has been added to your cart!`, 'success');
    document.querySelector('.modal-overlay')?.remove();
}

function shareProduct(productName) {
    if (navigator.share) {
        navigator.share({
            title: productName,
            text: `Check out this eco-friendly product: ${productName}`,
            url: window.location.href
        }).catch(() => { });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        showNotification('Link Copied', 'Product link copied to clipboard!', 'success');
    }
}

// ============================================
// FORM VALIDATION & ENHANCEMENT
// ============================================

// Add real-time validation feedback
const categorySelect = document.getElementById('category');
if (categorySelect) {
    categorySelect.addEventListener('change', function () {
        if (this.value) {
            this.style.borderColor = 'var(--primary-green)';
        } else {
            this.style.borderColor = '';
        }
    });
}

// Add tooltip functionality for info icons
document.querySelectorAll('.label-icon').forEach(icon => {
    icon.addEventListener('click', function (e) {
        e.preventDefault();
        const tooltips = {
            'Product Category': 'Select the type of products you\'re interested in. This helps us narrow down recommendations to your specific needs.',
            'Budget Range': 'Set your maximum budget. We\'ll only show products within your price range.',
            'Sustainability Priorities': 'Choose what matters most to you. Products matching more of your priorities will rank higher.',
            'Lifestyle Type': 'Tell us about your lifestyle so we can recommend products that fit your daily routine.'
        };

        const label = this.previousElementSibling.textContent;
        const message = tooltips[label] || 'This helps us provide better recommendations.';

        showNotification(label, message, 'info');
    });
});

// Console Welcome Message
console.log('%c🌿 EcoMatch - Sustainable Product Recommendations', 'color: #10b981; font-size: 20px; font-weight: bold;');
console.log('%cMaking sustainable living accessible through AI-powered recommendations.', 'color: #6b7280; font-size: 14px;');
console.log('%c\nDeveloped with ❤️ for a greener future', 'color: #10b981; font-size: 12px;');
