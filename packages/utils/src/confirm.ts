import Swal from 'sweetalert2'

export interface ConfirmActionOptions {
  title: string
  text: string
  icon?: 'warning' | 'error' | 'success' | 'info' | 'question'
  confirmButtonText?: string
  cancelButtonText?: string
}

export const confirmAction = async (options: ConfirmActionOptions) => {
  return Swal.fire({
    title: options.title,
    text: options.text,
    icon: options.icon || 'warning',
    showCancelButton: true,
    confirmButtonText: options.confirmButtonText || 'Confirm',
    cancelButtonText: options.cancelButtonText || 'Cancel',
    confirmButtonColor: '#2563eb', // Tailwind primary-600 (blue)
    cancelButtonColor: '#64748b',  // Tailwind slate-500 (slate)
    buttonsStyling: true,
    customClass: {
      popup: 'rounded-2xl shadow-xl border border-gray-150',
      title: 'text-xl font-bold text-gray-900 font-sans',
      htmlContainer: 'text-sm text-gray-600 font-sans',
      confirmButton: 'px-5 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:outline-none',
      cancelButton: 'px-5 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 focus:outline-none'
    }
  })
}
