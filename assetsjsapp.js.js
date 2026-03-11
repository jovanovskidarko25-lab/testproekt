// Main app initialization
import Alpine from './vendor/alpine.js';
import * as Theme from './modules/theme.js';
import * as Navigation from './modules/navigation.js';
import * as Auth from './modules/auth.js';
import * as Utils from './modules/utils.js';

// Initialize Alpine.js with plugins
document.addEventListener('alpine:init', () => {
    // Register data components
    Alpine.data('app', () => ({
        // Core app state
        init() {
            this.loadTheme();
            this.loadUser();
            this.initComponents();
        },
        
        // Component initialization
        async initComponents() {
            // Lazy load components based on page
            const page = document.body.dataset.page;
            
            switch(page) {
                case 'dashboard':
                    await import('./modules/dashboard.js');
                    break;
                case 'chat':
                    await import('./modules/chat.js');
                    break;
                case 'settings':
                    await import('./modules/settings.js');
                    break;
            }
        },
        
        // Utility methods
        showNotification(message, type = 'info') {
            Utils.showToast(message, type);
        },
        
        formatCurrency(amount) {
            return Utils.formatCurrency(amount);
        },
        
        formatDate(date) {
            return Utils.formatDate(date);
        }
    }));
    
    // Register store
    Alpine.store('app', {
        theme: 'dark',
        user: null,
        notifications: [],
        isLoading: false
    });
});

// Start Alpine when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Alpine.start());
} else {
    Alpine.start();
}

// Export for ES modules
export { Alpine, Theme, Navigation, Auth, Utils };