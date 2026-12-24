import { useEffect } from 'react'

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
