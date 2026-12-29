// WhatsApp Business API guides, part 2 (29 Dec 2026). One question each:
//   whatsapp-business-api-pricing-india  "What will Meta charge me in a month?"
//   whatsapp-business-app-vs-api         "Do I need the API yet, and can I keep the app?"
// Same rules as data/services/whatsappPages.js. Meta facts were read on Meta's own
// pages on 29 Dec 2026. The older guide whatsapp-marketing-for-business-india stays
// the broad overview; these two go deeper and link back to it.
import { META_PRICING_URL } from '../site/whatsappApi';

const DOCS = 'https://developers.facebook.com/documentation/business-messaging/whatsapp';
const COEX = `${DOCS}/embedded-signup/onboarding-business-app-users`;

const postsL = [
  {
    slug: 'whatsapp-business-api-pricing-india',
    title: 'WhatsApp Business API Pricing in India: Meta’s Rates and Sample Bills',
    category: 'Marketing',
    date: '2026-12-29',
    readMins: 7,
    chips: ['WhatsApp', '7 min read', 'Pricing', 'India'],
    excerpt: 'What Meta charges for each WhatsApp message in India, which replies are free, three sample monthly bills for online stores and the mistakes that quietly raise the cost.',
    intro: [
      'Ask what the WhatsApp Business API costs and you often get one number. There are two. Meta charges for messages, and whoever gives you the inbox and automation charges for the platform.',
      'This guide is about the first part, because it is the one that moves with your sales. It shows Meta’s current India rates, then turns them into monthly bills you can compare with your own store.',
    ],
    sections: [
      {
        h2: 'WhatsApp API charges in India: Meta’s rates',
        paras: ['Meta charges when a message is **delivered**, not when you press send. The price depends on the type of message and the country of the person receiving it.'],
        table: {
          caption: 'Meta’s charge per delivered message to an Indian number, before GST',
          head: ['Type', 'What counts', 'Rate'],
          rows: [
            ['Marketing', 'Offers, launches, cart reminders, winback', '₹0.8631'],
            ['Utility', 'COD confirmation, order and delivery updates', '₹0.115'],
            ['Authentication', 'One-time passwords', '₹0.115'],
            ['Service', 'Your free-form replies after a customer writes to you', 'First 1,000 a month free for each number, then ₹0.115'],
          ],
          note: `Source: [Meta’s pricing page and INR rate card](${META_PRICING_URL}), checked on 29 December 2026. The card for 1 January 2027 keeps the same India rates. A higher rate applies to some international authentication messages.`,
        },
        after: ['Meta can revise rates every quarter, so look at the card again before you plan a big campaign. Keep room in the budget for GST on top.'],
      },
      {
        h2: 'What changed on 1 October 2026',
        paras: ['Many articles still describe the old rules. Two things that used to be free are now billed:'],
        bullets: [
          '**Service replies.** Each business number gets 1,000 delivered service messages a month without a charge. Meta bills from the 1,001st. Unused ones do not carry over.',
          '**Utility messages inside the 24-hour window.** A delivery update is now charged even if the customer wrote to you an hour ago.',
        ],
        tip: { tone: 'warn', title: 'Add a payment method', text: 'Without one, service replies stop being delivered once the 1,000 free ones are used. On a busy sale day, that can happen in the middle of a conversation.' },
      },
      {
        h2: 'WhatsApp API cost in India: three sample monthly bills',
        paras: ['These stores are made up. The arithmetic is real, using the rates above, before GST and without the platform fee.'],
        table: {
          caption: 'Illustration: Meta’s charge for three sample stores',
          head: ['Store', 'Marketing', 'Utility', 'Service replies', 'Meta’s charge'],
          rows: [
            ['New store, about 300 orders', '300 cart reminders: ₹258.93', '1,200 order messages: ₹138', '800: free', '₹396.93'],
            ['Growing store, about 1,500 orders', '2,000 reminders and offers: ₹1,726.20', '6,000 order messages: ₹690', '2,500: ₹172.50 after the free 1,000', '₹2,588.70'],
            ['Broadcast-heavy store', '20,000 offers: ₹17,262', '3,000 order messages: ₹345', '1,000: free', '₹17,607'],
          ],
        },
        after: ['Look at the third row. Offers make up almost the whole bill, while order messages cost little. To cut the total, start with who gets your broadcasts. You can try your own volumes with the [message cost sliders](/services/whatsapp-business-api#message-costs).'],
      },
      {
        h2: 'When WhatsApp messages are free',
        paras: ['Apart from the 1,000 monthly service replies, there is one more case. A customer taps a click-to-WhatsApp ad on the Android or iPhone app and writes to you. If you answer within 24 hours, a free window opens that may last up to 7 days, and your marketing, utility and service messages to that person are not charged while it is open. Replies from Meta’s own AI agent still are.'],
        after: ['The ad click itself is paid for in your ad budget. Our [click-to-WhatsApp ads guide](/blog/click-to-whatsapp-ads-india) covers that side.'],
      },
      {
        h2: 'Six ways stores pay more than they need to',
        steps: [
          { title: 'Putting an offer in an order update', text: '“Your parcel has shipped, and here is 10% off” is a marketing message. It costs more than seven times the utility rate.' },
          { title: 'Sending every offer to everyone', text: 'Send the men’s launch to people who bought menswear. A smaller, better list costs less and gets fewer blocks.' },
          { title: 'Five delivery updates per order', text: 'Shipped and out for delivery are the two most people want.' },
          { title: 'Three short replies instead of one', text: 'Each delivered reply counts. Write one complete answer.' },
          { title: 'Cart reminders after the order is placed', text: 'The flow should stop the moment the customer pays.' },
          { title: 'Never checking the bill', text: 'WhatsApp Manager shows messages and charges by category. Look at it monthly.' },
        ],
      },
      {
        h2: 'The other half: the platform fee',
        paras: [
          'The API has no screen of its own. The inbox, broadcast tool, bot builder and store connection come from a platform, and that is a separate fee. Before you compare two offers, check what is inside each: number of users, store integration, automation limits, setup and support. Our list of [questions to ask a provider](/blog/how-to-choose-whatsapp-api-provider-india) helps.',
          'With Orizova Digital, the plan is a custom quote, because a store with one person replying and a store with ten need different things. The platform, setup and support come from our technology partner, and you pay Meta directly. See the [WhatsApp Business API service](/services/whatsapp-business-api).',
        ],
      },
    ],
    faqs: [
      ['What is the WhatsApp marketing message price in India?', 'Meta lists ₹0.8631 for each delivered marketing message to an Indian number, before GST. This was checked on Meta’s INR rate card on 29 December 2026.'],
      ['Is the WhatsApp Business API free?', 'No. The first 1,000 service replies a month are free for each number, but marketing, utility and authentication messages are charged, and the platform that runs on top of the API has its own fee.'],
      ['Do I pay for messages that are not delivered?', 'No. Meta charges when a message is delivered, not when it is sent.'],
      ['Is a cart reminder a utility message?', 'No. Meta treats cart reminders as marketing, even without a discount.'],
      ['Who do I pay, Meta or the provider?', 'It depends on the setup. When the account is in your own Meta Business Manager with your card added, Meta bills you directly for messages and the platform fee is separate.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'whatsapp-business-app-vs-api',
    title: 'WhatsApp Business App vs API: Which One Does Your Store Need?',
    category: 'Marketing',
    date: '2026-12-29',
    readMins: 7,
    chips: ['WhatsApp', '7 min read', 'Comparison', 'India'],
    excerpt: 'A short test to decide between the WhatsApp Business app and the API, what changes on the day you switch, and how one number can now use both.',
    intro: [
      'The WhatsApp Business app is an app on your phone. The API is a connection that lets software send and receive messages for your number. One is made for a person, the other for a team and a store that never closes.',
      'Plenty of shops do well on the app for years. Others lose orders because they stay on it too long. This guide helps you see which one you are.',
    ],
    sections: [
      {
        h2: 'When to upgrade to the WhatsApp API: a short test',
        paras: ['Count how many of these were true last month:'],
        bullets: [
          'A customer waited more than an hour because the person with the phone was busy',
          'You confirmed COD orders by calling or typing one by one',
          'Two people answered the same customer, or nobody did',
          'You wanted to send an offer to more people than have saved your number',
          'You could not say how many chats turned into orders',
        ],
        after: ['**None or one:** stay on the app. **Two or three:** tidy up the app first, with labels, quick replies and a catalogue, then review in a month. **Four or five:** the API is likely to save you real hours.'],
      },
      {
        h2: 'WhatsApp Business API vs app: the difference in a normal day',
        table: {
          caption: 'The same jobs, done two ways',
          head: ['Job', 'On the app', 'On the API'],
          rows: [
            ['A COD order comes in', 'You open the order, copy the number and type a message', 'The store sends a confirmation with buttons, and the reply updates the order'],
            ['A shopper leaves the checkout', 'You do not find out', 'A reminder goes out if the shopper gave a number and agreed'],
            ['Three people want to reply', 'They share the phone and its linked devices', 'Each has a login, and chats are assigned'],
            ['Diwali offer', 'A broadcast list, which reaches only people who saved your number', 'An approved template to everyone who opted in, charged per delivered message'],
            ['“Where is my order?”', 'Someone looks it up and types', 'The delivery update has already gone, or a bot answers'],
            ['A new employee joins', 'You explain it from memory', 'They read the chat history and notes'],
          ],
        },
      },
      {
        h2: 'What you give up when you move to the API',
        paras: ['The API is not simply a better app. Know the trade-offs:'],
        bullets: [
          '**It costs money.** Meta charges for most messages, and the platform has a fee. See [WhatsApp API pricing in India](/blog/whatsapp-business-api-pricing-india).',
          '**You cannot write first in free text.** To start a conversation, or to reply after 24 hours, you need a template that Meta has approved.',
          '**There is a sending limit at the start.** Meta lets a new business message [250 different people in 24 hours](' + DOCS + '/messaging-limits), not counting people who wrote to you. It grows with verification and good quality.',
          '**There is some setup.** Documents, a number, templates and test orders. Our [setup guide](/blog/whatsapp-business-api-setup-documents) lists them.',
        ],
      },
      {
        h2: 'Can you use both on one number?',
        paras: [
          `Yes. This used to be a hard choice, but Meta now lets a business [connect its existing WhatsApp Business app number to the API](${COEX}). People in the industry call it coexistence. The provider has to support it.`,
        ],
        bullets: [
          'Messages you send from the app stay free. Messages sent through the API are charged as usual.',
          'Broadcast lists in the app are switched off, and old lists can only be read.',
          'Linked devices are disconnected during the move. You can link the supported ones again.',
          'You need a recent version of the WhatsApp Business app.',
        ],
        tip: { tone: 'tip', title: 'Good for the first months', text: 'The owner keeps replying from the phone while order messages run through the API. Nothing changes for your customers, because the number is the same.' },
      },
      {
        h2: 'Which one fits your business?',
        table: {
          caption: 'A starting point, not a rule',
          head: ['Your business', 'Start with', 'Why'],
          rows: [
            ['Home business, a few orders a day', 'App', 'One person can answer everything'],
            ['Local shop with walk-in customers', 'App', 'A catalogue and quick replies are enough'],
            ['Shopify or WooCommerce store with daily COD orders', 'API', 'Confirmations and updates run without typing'],
            ['Brand with a support team', 'API', 'Shared inbox (per-user add-on), assigned chats, notes'],
            ['Growing store where the owner still replies', 'Both', 'Keep the app, automate the order messages'],
          ],
        },
      },
      {
        h2: 'If you decide to move',
        paras: [
          'Do not delete your WhatsApp account to “free” the number. That can wipe your chat history. Ask which route fits your number first.',
          'Then begin with one flow that saves time from day one. For most stores in India, that is [COD confirmation](/blog/reduce-cod-rto-whatsapp-confirmation). Orizova Digital can help you choose the plan, and our technology partner provides the platform, setup and support. See the [WhatsApp Business API service](/services/whatsapp-business-api) or [WhatsApp automation for Shopify and WooCommerce](/services/whatsapp-shopify-automation).',
        ],
      },
    ],
    faqs: [
      ['Is WhatsApp Business the same as the WhatsApp Business API?', 'No. WhatsApp Business is an app you use on a phone. The API has no app of its own: it connects your number to software with an inbox, automation and store links.'],
      ['Can I keep my number when I move to the API?', 'Usually, yes. A number on the WhatsApp Business app can often be connected while you keep using the app, if your provider supports it. Check the route before you delete anything.'],
      ['Can I use the WhatsApp Business API without a developer?', 'Yes, through a platform that already has the inbox and automation. A developer is needed only if you connect to Meta’s API directly.'],
      ['Does the API send messages to people who have not saved my number?', 'Yes, as long as they agreed to hear from you and you use an approved template. Broadcast lists in the app reach only people who saved your number.'],
    ],
  },
];

export default postsL;
