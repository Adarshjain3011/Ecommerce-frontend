// Toast utility functions
let toastContainer: HTMLDivElement | null = null;

const ensureToastContainer = () => {
    if (toastContainer && document.body.contains(toastContainer)) {
        return;
    }
    
    const existing = document.getElementById('toast-container');
    if (existing) {
        existing.remove();
    }
    
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.cssText = 'position: fixed; top: 20px; right: 16px; z-index: 9999; display: flex; flex-direction: column; gap: 8px;';
    document.body.appendChild(toastContainer);
};

const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success', duration = 3000) => {
    ensureToastContainer();
    
    const colors = {
        success: 'background: #10b981; color: white;',
        error: 'background: #ef4444; color: white;',
        warning: 'background: #f59e0b; color: black;',
        info: 'background: #3b82f6; color: white;'
    };
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    const toast = document.createElement('div');
    toast.style.cssText = `
        ${colors[type]}
        padding: 16px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        min-width: 300px;
        max-width: 500px;
        display: flex;
        align-items: center;
        gap: 12px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    toast.innerHTML = `
        <span style="font-size: 18px; font-weight: bold;">${icons[type]}</span>
        <span style="flex: 1;">${message}</span>
        <button style="background: transparent; border: none; color: inherit; cursor: pointer; font-size: 20px; padding: 0 4px;" onclick="this.parentElement.remove()">×</button>
    `;
    
    toastContainer!.appendChild(toast);
    
    // Slide in
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 10);
    
    // Slide out and remove
    setTimeout(() => {
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => toast.remove(), 300);
    }, duration);
};

const toast = {
    success: (message: string, duration?: number) => showToast(message, 'success', duration),
    error: (message: string, duration?: number) => showToast(message, 'error', duration),
    warning: (message: string, duration?: number) => showToast(message, 'warning', duration),
    info: (message: string, duration?: number) => showToast(message, 'info', duration)
};

export { toast };
export default toast;
