// Invalid or redundant ARIA as it often appears in AI-generated components.
// The preset must report errors here: 5 in total.
export function Toolbar({ open }) {
  return (
    <div>
      {/* 1: typo in an ARIA attribute, suggests aria-label */}
      <button aria-labell="Close">X</button>

      {/* 2: abstract role, authors may not use it */}
      <div role="widget">Panel</div>

      {/* 3: redundant role on a native button */}
      <button role="button">Save</button>

      {/* 4: redundant role on a native link */}
      <a href="/help" role="link">Help</a>

      {/* 5: unknown ARIA attribute */}
      <div aria-expandd={open}>More</div>
    </div>
  );
}
