import { createPortal } from 'react-dom'
import './Modal.css'

/**
 * Fenêtre modale affichée par-dessus la page.
 * @param {Object} props
 * @param {boolean} props.isOpen - affiche la modale si vrai
 * @param {() => void} props.onClose - appelée pour fermer la modale
 * @param {import('react').ReactNode} props.children - contenu de la modale
 */
export function Modal({ isOpen, onClose, children }) {
  if (!isOpen) {
    return null
  }
  return createPortal(
    <div className="kc-modal-overlay">
      <div className="kc-modal" role="dialog" aria-modal="true">
        {children}
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>,
    document.body,
  )
}
