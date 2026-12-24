import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { trapFocus, useBodyScrollLock, useEscapeKey, useFocusReturn } from './hooks'
import './Modal.css'

/**
 * Fenêtre modale accessible, affichée par-dessus la page.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - affiche la modale si vrai
 * @param {() => void} props.onClose - appelée pour fermer la modale (bouton, Échap, clic sur le fond)
 * @param {import('react').ReactNode} [props.children] - contenu de la modale
 * @param {string} [props.title] - titre affiché en haut, lu par les lecteurs d'écran
 * @param {string} [props.ariaLabel] - nom de la modale pour les lecteurs d'écran, quand il n'y a pas de titre
 * @param {string} [props.closeLabel="Close"] - texte du bouton de fermeture pour les lecteurs d'écran
 * @param {boolean} [props.showCloseButton=true] - affiche le bouton de fermeture (×)
 * @param {boolean} [props.closeOnEscape=true] - ferme la modale avec la touche Échap
 * @param {boolean} [props.closeOnOverlayClick=true] - ferme la modale au clic sur le fond
 * @param {string} [props.className] - classe ajoutée à la boîte de la modale, pour changer son style
 * @param {string} [props.overlayClassName] - classe ajoutée au fond, pour changer son style
 */
export function Modal({
  isOpen,
  onClose,
  children,
  title,
  ariaLabel,
  closeLabel = 'Close',
  showCloseButton = true,
  closeOnEscape = true,
  closeOnOverlayClick = true,
  className = '',
  overlayClassName = '',
}) {
  const titleId = useId()
  const dialogRef = useRef(null)
  // Les hooks sont appelés avant le "return null" : React exige toujours le même ordre
  useEscapeKey(isOpen && closeOnEscape, onClose)
  useBodyScrollLock(isOpen)
  useFocusReturn(isOpen, dialogRef)

  if (!isOpen) {
    return null
  }

  // Seul un clic sur le fond lui-même ferme la modale, pas un clic dans la boîte
  function handleOverlayClick(event) {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose()
    }
  }

  // Le portail place la modale à la fin de <body>, au-dessus du reste de la page
  return createPortal(
    <div className={`kc-modal-overlay ${overlayClassName}`.trim()} onClick={handleOverlayClick}>
      <div
        ref={dialogRef}
        className={`kc-modal ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : ariaLabel}
        // tabIndex -1 : la boîte peut recevoir le focus par le code, sans être dans l'ordre de Tab
        tabIndex={-1}
        onKeyDown={(event) => trapFocus(event, dialogRef.current)}
      >
        {showCloseButton && (
          <button
            type="button"
            className="kc-modal-close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
        {title && (
          <h2 id={titleId} className="kc-modal-title">
            {title}
          </h2>
        )}
        <div className="kc-modal-content">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
