import React from 'react';

/** Chat bubbles with a typing indicator. The timeline is CSS (WhatsAppHero.css):
 *  give the parent a new `key` to play it again.
 *  messages: [['biz' | 'you', text, button | [buttons]]] */
const ChatRows = ({ messages, spoken = false }) => messages.map(([from, text, buttons], i) => (
  <div className={`wh-row wh-row--${from} wh-t${i}`} key={text}>
    {from === 'biz' && <span className="wh-typing" aria-hidden="true"><i /><i /><i /></span>}
    <div className="wh-bubble">
      {spoken && <span className="sr-only">{from === 'you' ? 'Customer: ' : 'Business: '}</span>}
      {text}
      {[].concat(buttons || []).map((b, n) => <span className={`wh-btn${n === 0 ? ' wh-btn--tap' : ''}`} key={b}>{b}</span>)}
    </div>
  </div>
));

export default ChatRows;
