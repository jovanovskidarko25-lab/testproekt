export const ThemeManager = {
    init() {
        this.loadTheme();
        this.setupListeners();
    },
    
    loadTheme() {
        const savedTheme = localStorage.getItem('ai_saas_theme') || 
                          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(savedTheme);
        
        // Update store
        if (window.Alpine && Alpine.store('app')) {
            Alpine.store('app').theme = savedTheme;
        }
    },
    
    toggleTheme() {
        const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.classList.remove(currentTheme);
        document.documentElement.classList.add(newTheme);
        localStorage.setItem('ai_saas_theme', newTheme);
        
        // Update store
        if (window.Alpine && Alpine.store('app')) {
            Alpine.store('app').theme = newTheme;
        }
        
        // Dispatch event
        document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: newTheme } }));
    },
    
    setupListeners() {
        // Theme toggle button
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-theme-toggle]')) {
                e.preventDefault();
                this.toggleTheme();
            }
        });
        
        // System theme change
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('ai_saas_theme')) {
                this.loadTheme();
            }
        });
    }
};

// Initialize automatically
document.addEventListener('DOMContentLoaded', () => ThemeManager.init());