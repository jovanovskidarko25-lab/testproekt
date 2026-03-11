export class Modal {
    constructor(config = {}) {
        this.id = config.id || 'modal-' + Date.now();
        this.title = config.title || '';
        this.content = config.content || '';
        this.size = config.size || 'md'; // sm, md, lg, xl
        this.onClose = config.onClose || null;
        this.onConfirm = config.onConfirm || null;
        
        this.init();
    }
    
    init() {
        this.createModal();
        this.bindEvents();
    }
    
    createModal() {
        const modalHTML = `
            <div id="${this.id}" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" 
                 x-cloak x-show="showModal" @click.outside="closeModal" 
                 @keydown.escape.window="closeModal">
                <div class="glass-panel rounded-2xl p-8 max-w-${this.size === 'sm' ? 'sm' : this.size === 'lg' ? '3xl' : '2xl'} w-full relative">
                    ${this.createHeader()}
                    ${this.createBody()}
                    ${this.createFooter()}
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
    
    // More component methods...
}