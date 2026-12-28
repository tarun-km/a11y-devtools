'use strict';

// Seeded demo data. Invented components, written to look like common AI-generated code.

module.exports = [
  {
    id: 'chat',
    label: 'AI chat window',
    pageLang: 'en',
    code: `import { Send, X } from 'lucide-react';

export function ChatWindow({ messages, onSend, onClose }) {
  return (
    <section aria-labell="Chat with support">
      <div role="button" onClick={onClose}>
        <X size={16} />
      </div>
      <div className="messages">
        {messages.map((message) => (
          <p key={message.id}>{message.text}</p>
        ))}
      </div>
      <input placeholder="Type a message" aria-invalid="no" />
      <button role="button" onClick={onSend}>
        <Send size={16} />
      </button>
    </section>
  );
}
`,
  },
  {
    id: 'hindi-form',
    label: 'Hindi application form',
    pageLang: 'en',
    code: `export function ApplicationForm({ agreed, onAgree }) {
  return (
    <form>
      <h1 role="heading">आवेदन पत्र</h1>
      <p style={{ textAlign: 'justify' }}>
        कृपया सभी जानकारी ध्यान से भरें।
      </p>
      <p style={{ fontFamily: 'Kruti Dev 010' }}>uke</p>
      <input placeholder="अपना नाम लिखें" />
      <div role="checkbox" onClick={onAgree}>
        मैं सहमत हूँ
      </div>
      <button type="submit">जमा करें</button>
    </form>
  );
}
`,
  },
  {
    id: 'landing',
    label: 'Landing page banner',
    pageLang: 'en',
    code: `export function Banner({ openMenu }) {
  return (
    <header>
      <div onClick={openMenu} aria-expanded="closed">
        Menu
      </div>
      <video autoPlay loop muted src="intro.mp4" />
      <marquee>Admissions open now</marquee>
      <button aria-hidden="true">Skip video</button>
      <a href="/cart"><img src="cart.svg" alt="" /></a>
    </header>
  );
}
`,
  },
  {
    id: 'clean',
    label: 'Accessible chat window',
    pageLang: 'en',
    code: `import { Send, X } from 'lucide-react';

export function ChatWindow({ messages, onSend, onClose }) {
  return (
    <section aria-label="Chat with support">
      <button type="button" aria-label="Close chat" onClick={onClose}>
        <X size={16} aria-hidden="true" />
      </button>
      <div role="log">
        {messages.map((message) => (
          <p key={message.id} lang={message.lang}>{message.text}</p>
        ))}
      </div>
      <label>
        Message <input />
      </label>
      <button type="button" aria-label="Send" onClick={onSend}>
        <Send size={16} aria-hidden="true" />
      </button>
    </section>
  );
}
`,
  },
];
