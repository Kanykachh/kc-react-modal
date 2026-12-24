import { useState } from 'react'
import { Modal } from '../src'

// Page de démonstration, utilisée en développement (non publiée sur npm)
function Demo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h1>kc-react-modal</h1>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open modal
      </button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        Employee Created!
      </Modal>
    </main>
  )
}

export default Demo
