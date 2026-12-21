// Accessible, valid ARIA. The preset must stay silent here.
export function SaveBar({ busy, onSave }) {
  return (
    <nav aria-label="Document actions">
      <button type="button" aria-busy={busy} onClick={onSave}>
        Save
      </button>
      <div role="status" aria-live="polite">
        {busy ? 'Saving' : 'Saved'}
      </div>
      <input type="checkbox" aria-describedby="hint" />
      <ul>
        <li>
          <a href="/help">Help</a>
        </li>
      </ul>
    </nav>
  );
}
