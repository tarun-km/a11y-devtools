// Run "npm run lint" and it fails on the close button. Add aria-label="Close menu" to pass.
export function Menu({ open, onClose }) {
  return (
    <nav aria-label="Main" hidden={!open}>
      <button type="button" onClick={onClose}>×</button>
      <a href="/">Home</a>
    </nav>
  );
}
