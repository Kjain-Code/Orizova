// WhatsApp automation guide (29 Dec 2026). Question answered: "What can I automate
// on WhatsApp, and which way should I do it?" Same rules as
// data/services/whatsappPages.js: setup and support come through the technology
// partner, no Orizova price, no promises. Meta facts come from Meta's own pages.
import { META_PRICING_URL } from '../site/whatsappApi';

const DOCS = 'https://developers.facebook.com/documentation/business-messaging/whatsapp';

const postsM = [
  {
    slug: 'whatsapp-automation-for-business-india',
    title: 'WhatsApp Automation for Business: What to Automate and How to Start',
    category: 'Marketing',
    date: '2026-12-29',
    readMins: 8,
    chips: ['WhatsApp', '8 min read', 'Automation', 'India'],
    excerpt: 'What a business can automate on WhatsApp, when the free app is enough, how a chatbot should hand over to a person, and why bulk sender tools are risky.',
    intro: [
      'Most WhatsApp work in a small business is repetition. The same price list, the same address, the same “your order has shipped”. Automation means those messages go out by themselves, while a person handles the conversations that need judgement.',
      'You can begin free, inside the WhatsApp Business app. The official API becomes useful when several people reply, or when your store, form or CRM should start the message.',
    ],
    sections: [
      {
        h2: 'Three levels of WhatsApp automation',
        table: {
          caption: 'Pick the lowest level that solves your problem',
          head: ['Level', 'What it does', 'Suits'],
          rows: [
            ['WhatsApp Business app', 'Greeting message, away message, quick replies, labels and a catalogue', 'One person answering a manageable number of chats'],
            ['API with a chatbot and shared inbox (per-user add-on)', 'Answers common questions, collects details, assigns chats to staff', 'Teams that share one number'],
            ['API connected to a store or CRM', 'Sends a message when something happens: an order, a missed payment, a booked visit', 'Online stores, clinics, institutes and sales teams'],
          ],
        },
        after: ['Not sure between the first and second? Take the [app or API test](/blog/whatsapp-business-app-vs-api).'],
      },
      {
        h2: 'What to automate first, by type of business',
        table: {
          caption: 'One good starting flow for each business',
          head: ['Business', 'Start with', 'Keep human'],
          rows: [
            ['Online store', '[COD confirmation](/blog/reduce-cod-rto-whatsapp-confirmation), then order updates', 'Complaints and exchanges'],
            ['Clinic or salon', 'Appointment confirmation and reminder', 'Anything medical or personal'],
            ['Real estate', 'Budget, area and visit-date questions', 'Price discussion and site visit'],
            ['Coaching institute', 'Course details and demo-class booking', 'Counselling and fees'],
            ['Restaurant or cafe', 'Menu, location and table request', 'Large bookings and complaints'],
            ['Service company', 'Problem, photo and address collection', 'Quote and scheduling changes'],
          ],
        },
      },
      {
        h2: 'How a WhatsApp chatbot for business should work',
        paras: ['A bot does not need to sound clever. It has to save the customer time. Before you approve one, check these points:'],
        bullets: [
          'It says what it can help with in the first message',
          'It asks one question at a time, with buttons where possible',
          'It offers a person early, and staff can see everything already typed',
          'It says when someone will reply if the team is offline',
          'It stops when a person takes over, so two voices never answer together',
        ],
        tip: { tone: 'tip', title: 'Write the bot from real chats', text: 'Read your last fifty conversations and list the questions that repeat. Those are your first buttons.' },
      },
      {
        h2: 'Bulk WhatsApp messages: what is allowed',
        paras: [
          `You can message many customers at once, but not anyone you like. [WhatsApp’s policy](${DOCS}/getting-opt-in) asks for permission first. Through the API, a message that you start needs a template approved by Meta, and there is a [sending limit](${DOCS}/messaging-limits) for new businesses.`,
          'Browser extensions and “bulk sender” software that push messages through ordinary WhatsApp are not the official API. Using them puts your number at risk of being blocked. If that number is printed on your shop, bill and ads, it is not worth it.',
        ],
      },
      {
        h2: 'What WhatsApp automation costs',
        paras: [
          `There are two parts. Meta charges for delivered messages by category, listed on its [pricing page](${META_PRICING_URL}). The platform that holds the inbox, chatbot and automation has its own fee. Our [WhatsApp API pricing guide](/blog/whatsapp-business-api-pricing-india) shows Meta’s rates and sample monthly bills.`,
          'Your own time is the third cost. Somebody has to write the messages, approve them and look at the replies in the first weeks.',
        ],
      },
      {
        h2: 'How to start, step by step',
        steps: [
          { title: 'Choose one flow', text: 'Pick the message your team types most often.' },
          { title: 'Write it in plain words', text: 'Short, with your business name and one clear action. Add Hindi or a regional language if customers use it.' },
          { title: 'Collect permission', text: 'Add a line and a tick box to your form, checkout or billing counter.' },
          { title: 'Get the documents ready', text: 'If you are moving to the API, use the [documents and setup list](/blog/whatsapp-business-api-setup-documents).' },
          { title: 'Test on your own phones', text: 'Try wrong answers, silence and a request for a person.' },
          { title: 'Read the replies', text: 'Check them daily at first. Add the second flow only when the first one works.' },
        ],
      },
      {
        h2: 'Where Orizova Digital fits in',
        paras: [
          'We help you decide what to automate and which plan suits you. The platform, setup and support come through our technology partner. Online stores can start with [WhatsApp automation for Shopify](/services/whatsapp-shopify-automation). Other businesses can look at the [WhatsApp Business API service](/services/whatsapp-business-api). If you also want more people to start a chat, [click-to-WhatsApp ads](/blog/click-to-whatsapp-ads-india) do that.',
        ],
      },
    ],
    faqs: [
      ['What is WhatsApp automation?', 'It is the use of software to send or answer WhatsApp messages without typing each one: a welcome reply, an order update, an appointment reminder or a chatbot that collects details before a person joins.'],
      ['Can I automate WhatsApp for free?', 'Partly. The WhatsApp Business app has greeting messages, away messages and quick replies at no charge. Chatbots, shared inboxes (per-user add-on) and store-triggered messages need the API and a platform.'],
      ['Is WhatsApp automation legal in India?', 'Automating messages is allowed when you follow WhatsApp’s rules, message people who agreed to hear from you and respect requests to stop. Privacy law also applies to the customer data you store, so ask a professional if you are unsure.'],
      ['Can automation work in Hindi and other Indian languages?', 'Yes. Templates and chatbot replies can be written in Hindi, English and many regional languages. Have a native speaker check them.'],
      ['Will a chatbot replace my staff?', 'It should not. It handles repeated questions and collects details, so your staff can spend their time on people who are ready to buy.'],
    ],
  },
];

export default postsM;
