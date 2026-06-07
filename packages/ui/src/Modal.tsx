import React from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  let sizeClass = 'max-w-md'
  switch (size) {
    case 'sm':
      sizeClass = 'max-w-sm'
      break
    case 'lg':
      sizeClass = 'max-w-lg'
      break
    case 'xl':
      sizeClass = 'max-w-xl'
      break
    case '2xl':
      sizeClass = 'max-w-2xl'
      break
    case '3xl':
      sizeClass = 'max-w-3xl'
      break
    case '4xl':
      sizeClass = 'max-w-4xl'
      break
    default:
      sizeClass = 'max-w-md'
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />
      
      {/* Centering Wrapper */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className={`relative bg-white rounded-lg shadow-xl w-full ${sizeClass} mx-auto p-6 z-10 text-left`}>
          {title && (
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">{title}</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                &times;
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
