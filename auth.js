// ============================================
// AUTHENTICATION API CLIENT
// ============================================

const API_URL = 'http://localhost:3000/api';

class AuthAPI {
    constructor() {
        this.token = localStorage.getItem('ecomatch_token');
        this.user = JSON.parse(localStorage.getItem('ecomatch_user') || 'null');
    }

    // Register new user
    async register(email, password, name) {
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password, name })
            });

            const data = await response.json();

            if (data.success) {
                this.token = data.token;
                this.user = data.user;
                localStorage.setItem('ecomatch_token', data.token);
                localStorage.setItem('ecomatch_user', JSON.stringify(data.user));
            }

            return data;
        } catch (error) {
            console.error('Register error:', error);
            return { success: false, message: 'Network error. Please check if the server is running.' };
        }
    }

    // Login user
    async login(email, password) {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                this.token = data.token;
                this.user = data.user;
                localStorage.setItem('ecomatch_token', data.token);
                localStorage.setItem('ecomatch_user', JSON.stringify(data.user));
            }

            return data;
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Network error. Please check if the server is running.' };
        }
    }

    // Logout user
    logout() {
        this.token = null;
        this.user = null;
        localStorage.removeItem('ecomatch_token');
        localStorage.removeItem('ecomatch_user');
        window.location.reload();
    }

    // Check if user is logged in
    isAuthenticated() {
        return !!this.token;
    }

    // Get current user
    getUser() {
        return this.user;
    }

    // Get auth headers
    getAuthHeaders() {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.token}`
        };
    }

    // Get user profile
    async getProfile() {
        try {
            const response = await fetch(`${API_URL}/auth/me`, {
                headers: this.getAuthHeaders()
            });

            const data = await response.json();
            if (data.success) {
                this.user = data.user;
                localStorage.setItem('ecomatch_user', JSON.stringify(data.user));
            }
            return data;
        } catch (error) {
            console.error('Get profile error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Save user preferences
    async savePreferences(preferences) {
        try {
            const response = await fetch(`${API_URL}/preferences`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(preferences)
            });

            return await response.json();
        } catch (error) {
            console.error('Save preferences error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Get user preferences
    async getPreferences() {
        try {
            const response = await fetch(`${API_URL}/preferences`, {
                headers: this.getAuthHeaders()
            });

            return await response.json();
        } catch (error) {
            console.error('Get preferences error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Save search to history
    async saveSearch(searchData) {
        try {
            const response = await fetch(`${API_URL}/history`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify(searchData)
            });

            return await response.json();
        } catch (error) {
            console.error('Save search error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Get search history
    async getHistory() {
        try {
            const response = await fetch(`${API_URL}/history`, {
                headers: this.getAuthHeaders()
            });

            return await response.json();
        } catch (error) {
            console.error('Get history error:', error);
            return { success: false, message: 'Network error' };
        }
    }
}

// Initialize auth API
const authAPI = new AuthAPI();

// ============================================
// AUTHENTICATION UI FUNCTIONS
// ============================================

function showAuthModal(mode = 'login') {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay auth-modal';
    modal.innerHTML = `
        <div class="modal-container">
            <div class="modal-header">
                <h3 class="modal-title" id="authModalTitle">${mode === 'login' ? 'Sign In' : 'Create Account'}</h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                <form id="authForm" class="auth-form">
                    <div class="form-group" id="nameGroup" style="display: ${mode === 'register' ? 'flex' : 'none'}">
                        <label class="form-label">
                            <span>Full Name</span>
                        </label>
                        <input type="text" id="authName" class="form-input" placeholder="Enter your name" ${mode === 'register' ? 'required' : ''}>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">
                            <span>Email Address</span>
                        </label>
                        <input type="email" id="authEmail" class="form-input" placeholder="Enter your email" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">
                            <span>Password</span>
                        </label>
                        <input type="password" id="authPassword" class="form-input" placeholder="Enter your password" required>
                        <small class="form-hint" style="display: ${mode === 'register' ? 'block' : 'none'}">Minimum 6 characters</small>
                    </div>

                    <div id="authError" class="auth-error" style="display: none;"></div>
                    
                    <button type="submit" class="btn-primary btn-large btn-full" id="authSubmitBtn">
                        <span id="authSubmitText">${mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                    </button>
                </form>

                <div class="auth-divider">
                    <span>or</span>
                </div>

                <div class="auth-switch">
                    <p id="authSwitchText">
                        ${mode === 'login' ? "Don't have an account?" : "Already have an account?"}
                        <a href="#" id="authSwitchLink">${mode === 'login' ? 'Create one' : 'Sign in'}</a>
                    </p>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    // Form submission handler
    const form = document.getElementById('authForm');
    const submitBtn = document.getElementById('authSubmitBtn');
    const submitText = document.getElementById('authSubmitText');
    const errorDiv = document.getElementById('authError');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('authEmail').value;
        const password = document.getElementById('authPassword').value;
        const name = document.getElementById('authName').value;

        // Disable button and show loading
        submitBtn.disabled = true;
        submitText.textContent = mode === 'login' ? 'Signing in...' : 'Creating account...';
        errorDiv.style.display = 'none';

        let result;
        if (mode === 'login') {
            result = await authAPI.login(email, password);
        } else {
            result = await authAPI.register(email, password, name);
        }

        if (result.success) {
            showNotification('Success', result.message, 'success');
            modal.remove();
            updateUIForAuthState();

            // Load user preferences if available
            if (mode === 'login') {
                await loadUserPreferences();
            }
        } else {
            errorDiv.textContent = result.message;
            errorDiv.style.display = 'block';
            submitBtn.disabled = false;
            submitText.textContent = mode === 'login' ? 'Sign In' : 'Create Account';
        }
    });

    // Switch between login and register
    document.getElementById('authSwitchLink').addEventListener('click', (e) => {
        e.preventDefault();
        modal.remove();
        showAuthModal(mode === 'login' ? 'register' : 'login');
    });

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    });
}

// Update UI based on authentication state
function updateUIForAuthState() {
    const signInBtn = document.querySelector('.btn-secondary');
    const navActions = document.querySelector('.nav-actions');

    if (authAPI.isAuthenticated()) {
        const user = authAPI.getUser();

        // Replace sign in button with user menu
        if (signInBtn && navActions) {
            const userMenu = document.createElement('div');
            userMenu.className = 'user-menu';
            userMenu.innerHTML = `
                <button class="user-menu-btn">
                    <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
                    <span class="user-name">${user.name}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
                <div class="user-dropdown">
                    <div class="user-info">
                        <div class="user-info-name">${user.name}</div>
                        <div class="user-info-email">${user.email}</div>
                    </div>
                    <div class="dropdown-divider"></div>
                    <a href="#" class="dropdown-item" onclick="event.preventDefault(); loadUserPreferences();">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M10 2L12 6L16 7L13 10L14 14L10 12L6 14L7 10L4 7L8 6L10 2Z" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        <span>My Preferences</span>
                    </a>
                    <a href="#" class="dropdown-item" onclick="event.preventDefault(); showSearchHistory();">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <circle cx="10" cy="10" r="7" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M10 6V10L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        <span>Search History</span>
                    </a>
                    <div class="dropdown-divider"></div>
                    <a href="#" class="dropdown-item" onclick="event.preventDefault(); authAPI.logout();">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M7 17H4C3.44772 17 3 16.5523 3 16V4C3 3.44772 3.44772 3 4 3H7M13 13L17 10M17 10L13 7M17 10H7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        <span>Sign Out</span>
                    </a>
                </div>
            `;

            signInBtn.replaceWith(userMenu);

            // Toggle dropdown
            const menuBtn = userMenu.querySelector('.user-menu-btn');
            const dropdown = userMenu.querySelector('.user-dropdown');

            menuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                dropdown.classList.remove('show');
            });
        }
    }
}

// Load user preferences and populate form
async function loadUserPreferences() {
    const result = await authAPI.getPreferences();

    if (result.success && result.preferences) {
        const prefs = result.preferences;

        // Populate form
        if (prefs.category) document.getElementById('category').value = prefs.category;
        if (prefs.budget) {
            document.getElementById('budget').value = prefs.budget;
            document.getElementById('budgetValue').textContent = prefs.budget;
        }

        // Set checkboxes
        if (prefs.priorities && Array.isArray(prefs.priorities)) {
            document.querySelectorAll('.checkbox-input').forEach(cb => {
                cb.checked = prefs.priorities.includes(cb.value);
            });
        }

        // Set lifestyle
        if (prefs.lifestyle) {
            const radio = document.querySelector(`input[name="lifestyle"][value="${prefs.lifestyle}"]`);
            if (radio) radio.checked = true;
        }

        showNotification('Preferences Loaded', 'Your saved preferences have been loaded!', 'success');
        scrollToSection('dashboard');
    }
}

// Show search history
async function showSearchHistory() {
    const result = await authAPI.getHistory();

    if (result.success) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-container modal-large">
                <div class="modal-header">
                    <h3 class="modal-title">Search History</h3>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
                <div class="modal-body">
                    ${result.history.length === 0 ? `
                        <div class="empty-state">
                            <p>No search history yet. Start exploring eco-friendly products!</p>
                        </div>
                    ` : `
                        <div class="history-list">
                            ${result.history.map(item => `
                                <div class="history-item">
                                    <div class="history-info">
                                        <div class="history-category">${item.category || 'All Categories'}</div>
                                        <div class="history-details">
                                            Budget: $${item.budget} • ${item.results_count} results
                                        </div>
                                        <div class="history-date">${new Date(item.created_at).toLocaleDateString()}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 10);
    }
}

// Update form submission to save preferences and history
const originalFormSubmit = preferenceForm.onsubmit;
preferenceForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const category = document.getElementById('category').value;
    const budget = parseInt(document.getElementById('budget').value);
    const priorities = Array.from(document.querySelectorAll('.checkbox-input:checked')).map(cb => cb.value);
    const lifestyle = document.querySelector('.radio-input:checked')?.value;

    if (!category) {
        showNotification('Error', 'Please select a product category', 'error');
        return;
    }

    // Save preferences if logged in
    if (authAPI.isAuthenticated()) {
        await authAPI.savePreferences({ category, budget, priorities, lifestyle });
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

    filteredProducts = filteredProducts.map(product => {
        let score = product.match;
        const matchingPriorities = product.priorities.filter(p => priorities.includes(p));
        score += matchingPriorities.length * 2;

        if (lifestyle === 'minimalist' && product.price < budget * 0.7) score += 3;
        if (lifestyle === 'active' && product.category === 'outdoor') score += 5;
        if (lifestyle === 'family' && product.tags.includes('Non-Toxic')) score += 4;
        if (lifestyle === 'professional' && product.price > budget * 0.6) score += 2;

        return { ...product, match: Math.min(score, 99) };
    });

    filteredProducts.sort((a, b) => b.match - a.match);
    filteredProducts = filteredProducts.slice(0, 6);

    // Save search history if logged in
    if (authAPI.isAuthenticated()) {
        await authAPI.saveSearch({
            category,
            budget,
            priorities,
            lifestyle,
            results_count: filteredProducts.length
        });
    }

    // Display results
    displayResults(filteredProducts);
});

// Initialize auth state on page load
document.addEventListener('DOMContentLoaded', () => {
    updateUIForAuthState();

    // Update Sign In button handler
    document.querySelectorAll('.btn-secondary').forEach(btn => {
        if (btn.textContent.trim() === 'Sign In') {
            btn.onclick = (e) => {
                e.preventDefault();
                showAuthModal('login');
            };
        }
    });
});
