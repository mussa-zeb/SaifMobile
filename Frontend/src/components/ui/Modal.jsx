import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

/** Accessible modal: Escape to close, focus trap, focus restore, scroll lock. */
export default function Modal({ title, onClose, children, size = 'max-w-lg' }) {
  const ref = useRef(null)
  // Keep the latest onClose without re-running the focus/scroll-lock effect on every render.
  const closeRef = useRef(onClose)
  useEffect(() => { closeRef.current = onClose })

  useEffect(() => {
    const previous = document.activeElement
    const root = ref.current
    const focusables = () => root?.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])') || []
    ;(focusables()[0] || root)?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') { closeRef.current?.(); return }
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previous?.focus?.()
    }
  }, [])

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} data-lenis-prevent className={`modal-container ${size}`}>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-text-primary">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-lg p-1.5 text-text-muted hover:bg-black/5 hover:text-text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
