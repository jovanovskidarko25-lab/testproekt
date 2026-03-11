export const AuthManager = {
    user: null,
    
    async login(email, password) {
        try {
            // API call simulation
            const response = await this.mockLogin({ email, password });
            
            this.user = response.user;
            localStorage.setItem('ai_saas_user', JSON.stringify(response.user));
            localStorage.setItem('ai_saas_token', response.token);
            
            return { success: true, user: response.user };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
    
    async register(userData) {
        // Registration logic
    },
    
    logout() {
        this.user = null;
        localStorage.removeItem('ai_saas_user');
        localStorage.removeItem('ai_saas_token');
        
        // Redirect to login
        window.location.href = '../html/auth/login.html';
    },
    
    isAuthenticated() {
        return !!this.getUser();
    },
    
    getUser() {
        if (!this.user) {
            const stored = localStorage.getItem('ai_saas_user');
            this.user = stored ? JSON.parse(stored) : null;
        }
        return this.user;
    },
    
    async mockLogin(credentials) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    user: {
                        id: 'user_123',
                        name: credentials.email.split('@')[0],
                        email: credentials.email,
                        plan: 'pro',
                        credits: 1000
                    },
                    token: 'mock_jwt_token_' + Date.now()
                });
            }, 500);
        });
    }
};

// Protect authenticated routes
export const requireAuth = (to, from, next) => {
    if (!AuthManager.isAuthenticated()) {
        window.location.href = '../html/auth/login.html';
        return;
    }
    next();
};