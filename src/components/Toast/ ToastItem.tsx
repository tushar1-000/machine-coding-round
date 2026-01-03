import { useEffect, useState } from 'react'
import type { ToastItemProps, ToastType } from './toast.types'

type ToastStyles = Record<
  ToastType,
  { container: string; icon: string }
>

const toastStyles: ToastStyles = {
  success: {
    container: 'bg-green-500',
    icon: '✓',
  },
  info: {
    container: 'bg-blue-500',
    icon: 'ℹ',
  },
  warning: {
    container: 'bg-amber-500',
    icon: '⚠',
  },
  error: {
    container: 'bg-red-500',
    icon: '✕',
  },
}

export default function ToastItem({ toast, onClose }: ToastItemProps) {
  const [visible, setVisible] = useState(false)
  const [exiting, setExiting] = useState(false)

  function startExit() {
    setExiting(true)
    setTimeout(() => onClose(toast.id), 300)
  }

  // enter animation
  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  // auto dismiss
  useEffect(() => {
    const timer = setTimeout(startExit, 4000)
    return () => clearTimeout(timer)
  }, [])

  const style = toastStyles[toast.type]

  return (
    <div
      className={`
        flex items-center gap-4
        w-[320px] max-w-[90vw]
        px-4 py-3
        rounded-lg shadow-lg
        text-white
        transition-all duration-300 ease-out
        ${style.container}

        ${
          exiting
            ? 'translate-x-full opacity-0'
            : visible
            ? 'translate-x-0 opacity-100'
            : 'translate-x-full opacity-0'
        }
      `}
    >
      {/* Icon */}
      <span className="text-lg font-bold leading-none">
        {style.icon}
      </span>

      {/* Title */}
      <span className="flex-1 text-sm font-medium">
        {toast.title}
      </span>

      {/* Close */}
      <button
        onClick={startExit}
        className="text-white/80 hover:text-white transition"
        aria-label="Close toast"
      >
        ✕
      </button>
    </div>
  )
}
