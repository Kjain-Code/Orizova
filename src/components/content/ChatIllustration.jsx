import React from 'react';
import { SectionHead } from './ContentBlocks';
import Inline from './Inline';
import './WhatsApp.css';

/* One WhatsApp thread that runs through a customer's whole journey. Each stage
   says what triggered the message and which Meta category it is billed under.
   Always captioned "Illustration": the shop and the customer are made up.
   stages: [{ when, what, category, messages: [['biz'|'you', text, button?]] }] */
const ChatIllustration = ({ tag, h2, intro, business, stages }) => (
  <div className="loc-block">
    <SectionHead tag={tag} h2={h2} />
    {intro && <p className="loc-text cb-intro"><Inline text={intro} /></p>}
    <figure className="wa-thread">
      <figcaption><strong>Illustration.</strong> A sample chat with {business}, not a real customer.</figcaption>
      <ol>
        {stages.map((s) => (
          <li key={s.when}>
            <div className="wa-stage">
              <h3>{s.when}</h3>
              <p>{s.what}</p>
              <p className="wa-cat">Billed by Meta as <strong>{s.category}</strong></p>
            </div>
            <div className="wa-chat">
              {s.messages.map(([from, text, button]) => (
                <div key={text} className={`wa-msg wa-msg--${from}`}>
                  <span className="sr-only">{from === 'you' ? 'Customer: ' : 'Business: '}</span>
                  <p>{text}</p>
                  {button && <span className="wa-msg-btn">{button}</span>}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  </div>
);

export default ChatIllustration;
