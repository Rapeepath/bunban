import { useEffect, useRef, type ReactNode } from 'react'

/**
 * A native <dialog> opened as a modal: the browser traps focus, makes the page behind it inert and
 * handles Escape. `onCancel` decides whether Escape may close it (the age check may not).
 */
export function Modal({
  open,
  labelledBy,
  describedBy,
  onCancel,
  className,
  children,
}: {
  open: boolean
  labelledBy: string
  describedBy?: string
  onCancel?: () => void
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal()
      else d.setAttribute('open', '')
    } else if (!open && d.open) {
      if (typeof d.close === 'function') d.close()
      else d.removeAttribute('open')
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      className={['modal', className].filter(Boolean).join(' ')}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onCancel={(e) => {
        e.preventDefault()
        onCancel?.()
      }}
    >
      {open ? children : null}
    </dialog>
  )
}
