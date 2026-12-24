import { useEffect } from 'react'

// Éléments qu'on peut atteindre avec la touche Tab
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

/**
 * Appelle onEscape quand on appuie sur la touche Échap, tant que isActive est vrai.
 * @param {boolean} isActive
 * @param {() => void} onEscape
 */
export function useEscapeKey(isActive, onEscape) {
  useEffect(() => {
    if (!isActive) {
      return
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onEscape()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    // Nettoyage : on retire l'écouteur quand la modale se ferme
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isActive, onEscape])
}

/**
 * Empêche la page derrière la modale de défiler, puis remet la valeur d'avant.
 * @param {boolean} isActive
 */
export function useBodyScrollLock(isActive) {
  useEffect(() => {
    if (!isActive) {
      return
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isActive])
}

/**
 * À l'ouverture, place le focus dans la modale. À la fermeture, le rend à
 * l'élément qui l'avait avant (souvent le bouton qui a ouvert la modale).
 * @param {boolean} isActive
 * @param {import('react').RefObject<HTMLElement>} containerRef - la boîte de la modale
 */
export function useFocusReturn(isActive, containerRef) {
  useEffect(() => {
    if (!isActive) {
      return
    }
    const previouslyFocused = document.activeElement
    containerRef.current?.focus()
    return () => {
      previouslyFocused?.focus?.()
    }
  }, [isActive, containerRef])
}

/**
 * Garde la touche Tab à l'intérieur de la modale : après le dernier élément,
 * on revient au premier (et l'inverse avec Maj + Tab).
 * @param {KeyboardEvent} event
 * @param {HTMLElement} container
 */
export function trapFocus(event, container) {
  if (event.key !== 'Tab') {
    return
  }
  const elements = [...container.querySelectorAll(FOCUSABLE_SELECTOR)]
  if (elements.length === 0) {
    event.preventDefault()
    return
  }
  const first = elements[0]
  const last = elements[elements.length - 1]
  const active = document.activeElement

  if (event.shiftKey && (active === first || active === container)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}
