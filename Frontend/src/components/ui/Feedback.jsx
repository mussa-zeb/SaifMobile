import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react'

/**
 * Toasts + confirmation dialogs. They replace window.alert / window.confirm
 * throughout the admin panel while keeping the same call-site simplicity:
 *   const toast = useToast();  toast.error('...')
 *   const confirm = useConfirm();  if (await confirm({ ... })) { ... }
 */
const ToastCtx = createContext(null)
const ConfirmCtx = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(ToastCtx)
  if (!ctx) throw new Error('useToast must be used inside <FeedbackProvider>')
  return ctx
}
// eslint-disable-next-line react-refresh/only-export-components
export function useConfirm() {
  const ctx = useContext(ConfirmCtx)
  if (!ctx) throw new Error('useConfirm must be used inside <FeedbackProvider>')
  return ctx
}

const ICONS = { success: CheckCircle2, error: AlertTriangle, info: Info }

export function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const push = useCallback((type, message, ms) => {
    const id = ++idRef.current
    setToasts((t) => [...t.slice(-3), { id, type, message }])
    setTimeout(() => dismiss(id), ms ?? (type === 'error' ? 7000 : 4000))
    return id
  }, [dismiss])

  const toast = useMemo(() => ({
    success: (m, ms) => push('success', m, ms),
    error: (m, ms) => push('error', m, ms),
    info: (m, ms) => push('info', m, ms),
    dismiss,
  }), [push, dismiss])

  const [dialog, setDialog] = useState(null)
  const confirm = useCallback((opts) => new Promise((resolve) => setDialog({ ...opts, resolve })), [])
  const close = (result) => { dialog?.resolve(result); setDialog(null) }

  return (
    <ToastCtx.Provider value={toast}>
      <ConfirmCtx.Provider value={confirm}>
        {children}

        <div className="toast-region" role="region" aria-label="Notifications">
          <AnimatePresence initial={false}>
            {toasts.map((t) => {
              const Icon = ICONS[t.type]
              return (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.22 }}
                  className={`toast toast--${t.type}`}
                  role={t.type === 'error' ? 'alert' : 'status'}
                >
                  <Icon className="toast__icon" aria-hidden="true" />
                  <p className="toast__msg">{t.message}</p>
                  <button type="button" className="toast__close" aria-label="Dismiss notification" onClick={() => dismiss(t.id)}>
                    <X className="h-4 w-4" />
                  </button>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {dialog && <ConfirmDialog {...dialog} onClose={close} />}
      </ConfirmCtx.Provider>
    </ToastCtx.Provider>
  )
}

function ConfirmDialog({ title = 'Are you sure?', message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', tone = 'default', onClose }) {
  const cancelRef = useRef(null)
  const dialogRef = useRef(null)
  const closeRef = useRef(onClose)
  useEffect(() => { closeRef.current = onClose })

  useEffect(() => {
    const previous = document.activeElement
    cancelRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); closeRef.current(false) }
      if (e.key === 'Tab') {
        const f = dialogRef.current?.querySelectorAll('button')
        if (!f?.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => { document.removeEventListener('keydown', onKey, true); previous?.focus?.() }
  }, [])

  return (
    <div className="modal-overlay" style={{ zIndex: 200 }} onMouseDown={(e) => e.target === e.currentTarget && onClose(false)}>
      <div ref={dialogRef} className="modal-container max-w-md" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-msg">
        <h3 id="confirm-title" className="text-lg font-bold text-text-primary">{title}</h3>
        {message && <p id="confirm-msg" className="mt-2 text-sm text-text-secondary whitespace-pre-line">{message}</p>}
        <div className="mt-6 flex justify-end gap-3">
          <button ref={cancelRef} type="button" className="btn-secondary !px-4 !py-2" onClick={() => onClose(false)}>{cancelLabel}</button>
          <button type="button" className={tone === 'danger' ? 'btn-danger !px-4 !py-2' : 'btn-primary !px-4 !py-2'} onClick={() => onClose(true)}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
