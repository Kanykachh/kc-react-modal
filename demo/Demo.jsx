import { useState } from 'react'
import { Modal } from '../src'
import './demo.css'

// Page de démonstration, utilisée en développement (non publiée sur npm)
function Demo() {
  const [openModal, setOpenModal] = useState(null)
  const close = () => setOpenModal(null)

  return (
    <main style={{ fontFamily: 'Arial, sans-serif', padding: '2rem' }}>
      <h1>kc-react-modal</h1>
      <p>
        <button type="button" onClick={() => setOpenModal('simple')}>
          Simple modal
        </button>{' '}
        <button type="button" onClick={() => setOpenModal('title')}>
          Modal with a title
        </button>{' '}
        <button type="button" onClick={() => setOpenModal('locked')}>
          No Escape, no overlay click
        </button>{' '}
        <button type="button" onClick={() => setOpenModal('custom')}>
          Custom style
        </button>
      </p>
      {/* Contenu long pour vérifier que la page ne défile pas derrière la modale */}
      <div style={{ height: '150vh' }} />

      <Modal isOpen={openModal === 'simple'} onClose={close} ariaLabel="Confirmation">
        Employee Created!
      </Modal>

      <Modal isOpen={openModal === 'title'} onClose={close} title="Employee Created!">
        <p>The employee has been added to the list.</p>
      </Modal>

      <Modal
        isOpen={openModal === 'locked'}
        onClose={close}
        title="Read this first"
        closeOnEscape={false}
        closeOnOverlayClick={false}
      >
        <p>This modal only closes with its button.</p>
        <button type="button" onClick={close}>
          I understand
        </button>
      </Modal>

      <Modal
        isOpen={openModal === 'custom'}
        onClose={close}
        title="Custom style"
        className="demo-custom-modal"
        overlayClassName="demo-custom-overlay"
      >
        <p>Colors and radius changed with CSS variables.</p>
      </Modal>
    </main>
  )
}

export default Demo
