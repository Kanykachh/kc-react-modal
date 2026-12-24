# kc-react-modal

Modal dialog component for React. It replaces the jQuery plugin [jquery-modal](https://github.com/kylefox/jquery-modal) in the HRnet application of WealthHealth.

- Written with function components and hooks, no dependency other than React
- Closes with the close button, the Escape key or a click on the overlay
- Accessible: `role="dialog"`, `aria-modal`, focus kept inside the modal and given back when it closes
- Easy to style with your own classes or CSS variables

## Installation

```bash
npm install kc-react-modal
```

React 18 or newer is required (`react` and `react-dom` are peer dependencies).

## Usage

Import the component and its stylesheet once:

```jsx
import { useState } from 'react'
import { Modal } from 'kc-react-modal'
import 'kc-react-modal/style.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>
        Save
      </button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Employee Created!">
        The employee has been added to the list.
      </Modal>
    </>
  )
}
```

The parent component decides when the modal is open (`isOpen`) and what happens when it closes (`onClose`).

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `isOpen` | `boolean` | required | Shows the modal when `true`, renders nothing when `false` |
| `onClose` | `() => void` | required | Called when the user asks to close the modal (button, Escape, overlay click) |
| `children` | `ReactNode` | | Content of the modal |
| `title` | `string` | | Title displayed at the top, also used as the accessible name of the dialog |
| `ariaLabel` | `string` | | Accessible name when there is no `title` |
| `closeLabel` | `string` | `"Close"` | Label of the close button for screen readers |
| `showCloseButton` | `boolean` | `true` | Shows the round close button (×) |
| `closeOnEscape` | `boolean` | `true` | Closes the modal with the Escape key |
| `closeOnOverlayClick` | `boolean` | `true` | Closes the modal when the dark background is clicked |
| `className` | `string` | `""` | Extra class added to the modal box |
| `overlayClassName` | `string` | `""` | Extra class added to the overlay |

## Styling

The default style looks like the old jQuery modal: a white box with a round close button. There are two ways to change it.

### With CSS variables

Every value of the stylesheet uses a CSS variable. Set the ones you need on a class passed with `className` (or on `:root` for every modal):

```css
.my-modal {
  --kc-modal-background: #5a6f08;
  --kc-modal-color: #fff;
  --kc-modal-radius: 0;
}
```

```jsx
<Modal isOpen={isOpen} onClose={close} className="my-modal">...</Modal>
```

| Variable | Default |
|---|---|
| `--kc-modal-overlay-color` | `rgba(0, 0, 0, 0.75)` |
| `--kc-modal-z-index` | `1000` |
| `--kc-modal-max-width` | `500px` |
| `--kc-modal-padding` | `1.5rem 2rem` |
| `--kc-modal-font-family` | `inherit` |
| `--kc-modal-color` | `#222` |
| `--kc-modal-background` | `#fff` |
| `--kc-modal-radius` | `8px` |
| `--kc-modal-shadow` | `0 0 10px #000` |
| `--kc-modal-close-color` | `#fff` |
| `--kc-modal-close-background` | `#222` |

The overlay variables (`--kc-modal-overlay-color`, `--kc-modal-z-index`) go on the class passed with `overlayClassName`.

### With your own CSS

The elements have these classes: `kc-modal-overlay`, `kc-modal`, `kc-modal-close`, `kc-modal-title` and `kc-modal-content`. You can also skip `kc-react-modal/style.css` and write the whole style yourself.

## Accessibility

- The modal is rendered at the end of `<body>` with a React portal, above the rest of the page.
- The box has `role="dialog"` and `aria-modal="true"`. Its accessible name comes from `title` (`aria-labelledby`) or `ariaLabel`.
- When it opens, the focus moves into the modal and the Tab key stays inside it. When it closes, the focus goes back to the element that had it before (usually the button that opened the modal).
- The page behind does not scroll while the modal is open.

## Development

```bash
git clone https://github.com/Kanykachh/kc-react-modal.git
cd kc-react-modal
npm install
npm run dev     # demo page with several examples
npm run build   # builds the library in dist/
npm run lint
```

The demo page (`index.html` and `demo/`) is not part of the npm package: only `dist/` is published.

## License

MIT
