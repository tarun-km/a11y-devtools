// DRAFT: not yet tried with NVDA, TalkBack or VoiceOver users.
//
// The problem: if the visible messages are a live region, a reply that streams in word by
// word may be read in fragments. Here the visible text is not live. One hidden status
// announces when a reply starts, then reads the finished reply once.
import { useState } from 'react';

const visuallyHidden = {
  position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap',
};

// messages: [{ id, from: 'user' | 'assistant', text, lang, done }]
// text: the interface strings, so they can be translated.
export function AccessibleChat({ messages, onSend, text }) {
  const [draft, setDraft] = useState('');
  const last = messages[messages.length - 1];
  const reply = last && last.from === 'assistant' ? last : null;

  function submit(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    onSend(draft);
    setDraft(''); // focus stays in the text box, ready for the next message
  }

  return (
    <section aria-label={text.title}>
      <ol>
        {messages.map((message) => (
          <li key={message.id}>
            <strong>{message.from === 'user' ? text.you : text.assistant}</strong>
            <p lang={message.lang}>{message.text}</p>
          </li>
        ))}
      </ol>
      <p role="status" style={visuallyHidden} lang={reply && reply.done ? reply.lang : undefined}>
        {reply && (reply.done ? reply.text : text.writing)}
      </p>
      <form onSubmit={submit}>
        <label>
          {text.message}
          <input value={draft} onChange={(event) => setDraft(event.target.value)} />
        </label>
        <button type="submit">{text.send}</button>
      </form>
    </section>
  );
}
