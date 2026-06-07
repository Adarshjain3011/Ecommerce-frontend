let toastContainer: HTMLDivElement | null = null

const ensureToastContainer = () => {
    if (toastContainer && document.body.contains(toastContainer)) {
        return
    }
    
    const existing = document.getElementById('toast-container')
    if (existing) {
        existing.remove()
    }
    
    toastContainer = document.createElement('div')
    toastContainer.id = 'toast-container'
    toastContainer.style.cssText = 'position: fixed; top: 24px; right: 24px; z-index: 99999; display: flex; flex-direction: column; gap: 12px; font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;'
    document.body.appendChild(toastContainer)
}

const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success', duration?: number, title?: string) => {
    ensureToastContainer()
    
    // Prevent duplicate messages
    const activeToasts = Array.from(toastContainer!.children) as HTMLDivElement[]
    const isDuplicate = activeToasts.some(t => {
        const msgSpan = t.querySelector('.toast-message')
        const titleSpan = t.querySelector('.toast-title')
        const sameMessage = msgSpan && msgSpan.textContent === message
        const sameTitle = (!title && !titleSpan) || (title && titleSpan && titleSpan.textContent === title)
        return sameMessage && sameTitle
    })
    
    if (isDuplicate) {
        return
    }
    
    const defaultDurations = {
        success: 3000,
        info: 3000,
        warning: 4500,
        error: 6000
    }
    
    const toastDuration = duration !== undefined ? duration : defaultDurations[type]
    
    const styles = {
        success: {
            bg: 'rgba(16, 185, 129, 0.95)',
            border: '1px solid rgba(16, 185, 129, 0.2)',
            color: '#ffffff',
            icon: '✓'
        },
        error: {
            bg: 'rgba(239, 68, 68, 0.95)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#ffffff',
            icon: '✕'
        },
        warning: {
            bg: 'rgba(245, 158, 11, 0.95)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            color: '#1e293b',
            icon: '⚠'
        },
        info: {
            bg: 'rgba(59, 130, 246, 0.95)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            color: '#ffffff',
            icon: 'ℹ'
        }
    }
    
    const currentStyle = styles[type]
    
    const toast = document.createElement('div')
    toast.style.cssText = `
        background: ${currentStyle.bg};
        color: ${currentStyle.color};
        border: ${currentStyle.border};
        backdrop-filter: blur(8px);
        padding: 16px;
        border-radius: 12px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        min-width: 320px;
        max-width: 480px;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        transform: translateX(420px);
        transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
        opacity: 0;
    `
    
    const titleHtml = title ? `<div class="toast-title" style="font-weight: 700; font-size: 14px; margin-bottom: 2px; letter-spacing: 0.025em;">${title}</div>` : ''
    
    toast.innerHTML = `
        <span style="font-size: 18px; font-weight: bold; line-height: 1; margin-top: 2px;">${currentStyle.icon}</span>
        <div style="flex: 1; display: flex; flex-direction: column;">
            ${titleHtml}
            <span class="toast-message" style="font-size: 13.5px; line-height: 1.4; opacity: 0.95;">${message}</span>
        </div>
        <button style="background: transparent; border: none; color: inherit; cursor: pointer; font-size: 20px; padding: 0 4px; line-height: 1; align-self: flex-start; margin-top: -2px; opacity: 0.7; transition: opacity 0.2s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.7" onclick="this.parentElement.style.opacity='0'; setTimeout(() => this.parentElement.remove(), 300)">×</button>
    `
    
    toastContainer!.appendChild(toast)
    
    // Trigger entry animations
    setTimeout(() => {
        toast.style.transform = 'translateX(0)'
        toast.style.opacity = '1'
    }, 50)
    
    const removeToast = () => {
        toast.style.transform = 'translateX(420px)'
        toast.style.opacity = '0'
        setTimeout(() => toast.remove(), 300)
    }
    
    const timeoutId = setTimeout(removeToast, toastDuration)
    
    // Allow clicking on toast to dismiss
    toast.addEventListener('click', (e) => {
        const target = e.target as HTMLElement
        if (target.tagName !== 'BUTTON') {
            clearTimeout(timeoutId)
            removeToast()
        }
    })
}

const toast = {
    success: (message: string, duration?: number) => showToast(message, 'success', duration),
    error: (message: string, duration?: number) => showToast(message, 'error', duration),
    warning: (message: string, duration?: number) => showToast(message, 'warning', duration),
    info: (message: string, duration?: number) => showToast(message, 'info', duration)
}

const toastr = {
    success: (message: string, title?: string, duration?: number) => showToast(message, 'success', duration, title),
    error: (message: string, title?: string, duration?: number) => showToast(message, 'error', duration, title),
    warning: (message: string, title?: string, duration?: number) => showToast(message, 'warning', duration, title),
    info: (message: string, title?: string, duration?: number) => showToast(message, 'info', duration, title)
}

export { toast, toastr }
export default toastr
