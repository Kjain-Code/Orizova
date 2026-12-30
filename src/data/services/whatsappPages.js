// WhatsApp Business API service pages.
//   whatsapp-business-api        "WhatsApp Business API provider / setup / pricing in India"
//   whatsapp-shopify-automation  "WhatsApp automation for Shopify / WooCommerce"
// Rules (owner, Dec 2026): no Orizova prices ("custom quote"), no provider names or
// comparisons, never "Meta partner", no promises about approval, sales or recovery,
// messages only to opted-in people.
// Who does what (owner, Dec 2026): Orizova handles consultation and sales. Setup,
// platform and support come from "our technology partner", which is never named.
// So never write "we set up", "our platform" or "our dashboard", and make no markup or
// commission claims. Meta facts were read on Meta's own pages on 29 Dec 2026; rates also live in data/site/whatsappApi.js. Never write that all
// replies inside 24 hours are free: only the first 1,000 a month per number are.
import { META_PRICING_URL } from '../site/whatsappApi';
import visuals from './whatsappVisuals';
import plans, { WA_PLANS_ID } from './whatsappPlans';

const DOCS = 'https://developers.facebook.com/documentation/business-messaging/whatsapp';

/** Meta's charges. Also used on the ads page. */
export const metaRatesTable = {
  caption: 'Meta’s charge per delivered message to an Indian number',
  head: ['Message type', 'Used for', 'Meta’s rate, before GST'],
  rows: [
    ['Marketing', 'Offers, launches, cart reminders, winback', '₹0.8631'],
    ['Utility', 'Order updates, COD confirmation, appointment reminders', '₹0.115, also inside the 24-hour window'],
    ['Authentication', 'One-time passwords', '₹0.115'],
    ['Service', 'Free-form replies after a customer messages you', 'First 1,000 a month per number free, then ₹0.115'],
  ],
  note: `Source: [Meta’s WhatsApp pricing page and INR rate card](${META_PRICING_URL}), checked on 29 December 2026. The card for 1 January 2027 lists the same India rates. Meta can change them every quarter.`,
};

const whatsappPages = {
  /* ------------------------------------------------------------------ */
  'whatsapp-business-api': {
    // Hero illustration: messages play in order, events are what the system does.
    hero: {
      business: 'Skincare store',
      status: 'Business account',
      messages: [
        ['you', 'Is the vitamin C serum okay for oily skin?'],
        ['biz', 'Yes, it is a light, oil-free serum. Do you want to see it?', ['Show product', 'Ask a person']],
        ['you', 'Ask a person'],
        ['biz', 'Sure. Riya from our team will reply here.'],
      ],
      events: [
        { title: 'Bot answered', text: 'And offered the next step' },
        { title: 'Contact saved in CRM', text: 'Oily skin, vitamin C serum' },
        { title: 'Chat assigned', text: 'Team inbox (per-user add-on)' },
      ],
    },
    points: ['Official Meta WhatsApp Cloud API', 'The number and Meta account stay yours', 'Setup and support through our technology partner'],
    banner: 'Broadcasts, chatbot, team inbox (per-user add-on) and store messages on one WhatsApp number. We help you choose the right plan, with setup and support through our technology partner.',
    intro: {
      h2: 'One number your whole team can sell and support from',
      paras: [
        'WhatsApp usually starts on one phone. Then enquiries grow. Two people need to reply, an offer has to reach hundreds of customers, and somebody forgets to follow up. The free app was not built for that.',
        'The official Meta WhatsApp Cloud API was. It brings approved message templates, broadcasts to people who opted in, a chatbot, a shared inbox (per-user add-on), a CRM and a link to your Shopify or WooCommerce store.',
        'Orizova Digital helps businesses across India decide what they need, choose a plan and get started. The platform, setup and support are provided by our technology partner.',
      ],
    },
    blocks: [
      {
        type: 'dashboard',
        tag: 'In numbers',
        h2: 'One week of messages, on one screen',
        intro: 'Pick a flow to see what went out, what came back and what still needs a person. This is a sample, so the platform’s own screens will look different.',
      },
      {
        type: 'prose',
        tag: 'The problem',
        h2: 'Signs you have outgrown the WhatsApp Business app',
        paras: ['If three or more of these sound familiar, the API is worth a look. If not, stay on the free app for now. Our [app vs API guide](/blog/whatsapp-business-app-vs-api) has a short test.'],
        bullets: [
          'Enquiries wait because only one person has the phone',
          'Offers go out through broadcast lists, and reach only people who saved your number',
          'The same five questions get typed out all day: price, address, timings, sizes, delivery',
          'Nobody can say which chats became orders or appointments',
          'Order updates and reminders are sent by hand, or not at all',
        ],
      },
      {
        type: 'chat',
        tag: 'How it feels',
        h2: 'One customer, from first question to second order',
        intro: 'The bot takes the routine questions. A person takes over when it matters.',
        name: 'Skincare store',
        business: 'a skincare store',
        stages: [
          {
            when: 'A question at 9:40 pm',
            what: 'The bot answers from your product details and offers to bring in a person.',
            category: 'service',
            messages: [
              ['you', 'Is the vitamin C serum okay for oily skin?'],
              ['biz', 'Yes, it is a light, oil-free serum. Shall I ask our skin team to reply?', 'Ask the team'],
              ['you', 'Yes please. I also use retinol.'],
            ],
          },
          {
            when: 'The next morning',
            what: 'The chat is in the CRM with her notes. A team member replies from the shared inbox (per-user add-on).',
            category: 'service',
            messages: [
              ['biz', 'Good morning, Riya here. Use the serum in the morning and retinol at night.'],
              ['you', 'Perfect, ordering now'],
            ],
          },
          {
            when: 'Order placed, cash on delivery',
            what: 'An approved template asks for a yes before the parcel is packed.',
            category: 'utility',
            messages: [
              ['biz', 'We have your COD order 3318 for ₹649. Shall we ship it?', 'Yes, ship it'],
              ['you', 'Yes, ship it'],
            ],
          },
          {
            when: 'Six weeks later',
            what: 'A refill reminder goes only to buyers who agreed to offers, with a way to stop.',
            category: 'marketing',
            messages: [['biz', 'Your serum may be running low. Want the same one again? Reply STOP to end these messages.', 'Order again']],
          },
        ],
      },
      { type: 'beforeafter', ...visuals.api.beforeAfter },
      { type: 'stats', ...visuals.stats },
      { type: 'journey', ...visuals.api.journey },
      {
        type: 'examples',
        tag: 'Use cases',
        h2: 'WhatsApp API for D2C brands, shops and services',
        groups: [
          { title: 'D2C and online stores', items: ['Remind shoppers who left a cart', 'Confirm cash-on-delivery orders before dispatch', 'Send order, payment and delivery updates', 'Bring past buyers back when a refill is due'] },
          { title: 'Local shops and showrooms', items: ['Share the catalogue when someone asks “what do you have?”', 'Announce new stock to customers who opted in', 'Send bills and pickup messages', 'Ask for a Google review after a purchase'] },
          { title: 'Services and appointments', items: ['Collect the need, area and budget before a call', 'Book, confirm and move appointments', 'Send price lists and brochures as PDFs', 'Follow up on quotes that went quiet'] },
        ],
      },
      {
        type: 'stack',
        tag: 'How it works',
        h2: 'From first call to first message',
        steps: [
          { title: 'Consultation', desc: 'We ask how you handle chats and orders today, explain the options and suggest a plan. You get a custom quote in writing.' },
          { title: 'Documents and access', desc: 'You collect the items listed below. Names and addresses should match on all of them before anything goes to Meta.' },
          { title: 'Number and account', desc: 'Our technology partner connects your number and submits your display name. Your payment card goes into your own Meta account.' },
          { title: 'Templates and flows', desc: 'Your platform, templates, and store connection are set up with DIY bot and automation builders ready to configure.' },
          { title: 'Test and go live', desc: 'Test on real phones first, then start with a small send before a large one. After that, platform support comes from our technology partner.' },
        ],
      },
      {
        type: 'cards',
        tag: 'What you get',
        h2: 'What you get with the official WhatsApp API',
        intro: 'Setup and support come through our technology partner. You can start with the first three and add the rest when your team is ready.',
        items: [
          { title: 'Official Cloud API setup', desc: 'Meta Business Manager, phone number, display name, business profile and billing, set up in your own Meta account. You can also apply for the blue tick. Meta decides whether to approve it.' },
          { title: 'Broadcasts with approved templates', desc: 'Images, videos, PDFs, catalogues and buttons, sent to contacts who opted in. Upload a CSV, schedule the send, then see delivered, read and clicked.' },
          { title: 'Chatbot and automation builder', desc: 'A bot that answers common questions, shares price lists, asks qualifying questions and books appointments, then hands the chat to a person.' },
          { title: 'Shared team inbox (per-user add-on)', desc: 'Your team replies from one number on their own screens. Assign chats, leave notes and see what is still waiting.' },
          { title: 'Built-in CRM', desc: 'Tag contacts, move leads through stages and set follow-ups, so a chat does not disappear up the screen.' },
          { title: 'WhatsApp store and Shopify sync', desc: 'Show products inside WhatsApp and take orders there, or connect your Shopify or WooCommerce store.', to: '/services/whatsapp-shopify-automation', cta: 'WhatsApp for online stores' },
        ],
      },
      { type: 'flow', ...visuals.api.flow },
      { type: 'calculator', ...visuals.api.calculator },
      { type: 'cost', ...visuals.api.cost },
      {
        type: 'prose',
        tag: 'Checklist',
        h2: 'What you need to start',
        paras: ['Five things. If one is missing, tell us and we will explain how to arrange it. The [setup and documents guide](/blog/whatsapp-business-api-setup-documents) covers each in detail.'],
        bullets: [
          'A working **website** that shows your business name',
          'One **business proof**: GST certificate, Udyam registration, Certificate of Incorporation or Shop Act licence',
          'Admin access to your **Meta Business Manager**, or a new one created during setup',
          'A **phone number**: a fresh one, or your current number if it can be moved',
          'A **payment card** for Meta’s message charges',
        ],
      },
      { type: 'plans', id: WA_PLANS_ID, ...plans },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'WhatsApp Business API pricing in India',
        paras: [
          'You pay two separate things: the plan, which covers the platform, setup and support from our technology partner, and Meta’s charge for each delivered message. The plan is a **custom quote**, because a single-number inbox and a full store integration are very different jobs. Meta’s charges go from your card to Meta directly.',
        ],
        table: metaRatesTable,
        after: [
          'There is one more exception. If a customer messages you from a click-to-WhatsApp ad on their phone and you reply within 24 hours, a free window opens that can last up to 7 days. Messages from Meta’s own AI agent are still charged in it. See our [click-to-WhatsApp ads guide](/blog/click-to-whatsapp-ads-india), or the [pricing guide](/blog/whatsapp-business-api-pricing-india) for sample monthly bills.',
        ],
      },
      {
        type: 'prose',
        tag: 'Why Orizova',
        h2: 'Choosing a WhatsApp Business API provider in India',
        paras: ['Before you sign with anyone, read our [12 questions to ask a WhatsApp API provider](/blog/how-to-choose-whatsapp-api-provider-india) and our guide to [WhatsApp API pricing in India](/blog/whatsapp-business-api-pricing-india). This is how Orizova Digital works:'],
        bullets: [
          '**The account is yours.** Your Meta Business Manager, your number, your templates, your contacts.',
          '**Help before you buy.** We look at your chats, orders and team size, then suggest a plan that fits.',
          '**A clear split of work.** We handle consultation and your quote. Our technology partner provides the platform, setup and support.',
          '**Your ads and website too.** We also build [websites](/services/website-development) and run [Meta ads](/services/meta-ads), so the ad, the page and the chat fit together.',
          '**Plain answers.** We tell you what Meta decides, what it charges and when the free app is enough.',
          '**Permission first.** Messages should go only to people who agreed to hear from you, with a way to stop in every campaign.',
        ],
      },
      {
        type: 'faq',
        h2: 'WhatsApp Business API: common questions',
        faqs: [
          ['What is the WhatsApp Business API?', 'It is Meta’s official way for a business to use WhatsApp through software instead of a phone app. It lets a team share one number, send approved templates to opted-in customers, run a chatbot and connect a store or CRM. Meta now calls it the WhatsApp Business Platform, and the hosted version is the Cloud API.'],
          ['Who provides the platform and support?', 'Our technology partner does. Orizova Digital helps you choose the plan and get started.'],
          ['How much does the WhatsApp Business API cost in India?', 'There are two costs: the plan fee and Meta’s charge per delivered message. Meta lists ₹0.8631 for a marketing message and ₹0.115 for a utility message to an Indian number, before GST. Orizova Digital gives you a custom quote for the plan. Meta’s charges go to Meta directly.'],
          ['Are replies to customers free?', 'Only up to a point. Since 1 October 2026, the first 1,000 service messages a month are free for each business number, and after that Meta charges for them. Utility templates are charged even inside the 24-hour window.'],
          ['Can I use my existing WhatsApp number?', 'Often, yes. A number already on WhatsApp has to be freed or moved before it works with the API, and chat history can be lost if the account is deleted. Do not delete anything until your number has been checked and you know the route. A fresh number is simplest.'],
          ['Will I get the blue tick?', `You can apply, but Meta decides. [Meta’s conditions](${DOCS}/official-business-accounts) include a verified business, an approved display name and at least 30 days on the platform. If a request is refused, you can apply again after 30 days.`],
          ['Can I message people who never gave permission?', `No. [WhatsApp’s policy](${DOCS}/getting-opt-in) requires opt-in before you message someone. A bought list leads to blocks and reports, which can get your number limited. You can collect permission on your website, checkout, ads and shop counter.`],
          ['How many people can I message in a day?', `Meta starts new businesses at 250 unique people in a rolling 24 hours, outside open chats. Verifying your business is one way to reach 2,000. After that, [the limit can rise in steps](${DOCS}/messaging-limits) if your message quality stays good.`],
          ['Who owns the account and the contacts?', 'You do. The Meta Business Manager, phone number, templates and contact list are in your business’s name, and Meta bills your card directly.'],
          ['Can I get WhatsApp automation and a chatbot for my business?', 'Yes. The platform, templates, and store or CRM connection are set up through our technology partner. You build and configure your chatbot and automation flows using the DIY builders. Our [WhatsApp automation guide](/blog/whatsapp-automation-for-business-india) shows what to automate first.'],
          ['Can I send bulk WhatsApp messages with the API?', 'Yes, to people who agreed to hear from you, using templates approved by Meta and within your sending limit. Bulk sender tools that use ordinary WhatsApp are not the official API and can get a number blocked.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'whatsapp-shopify-automation': {
    hero: {
      business: 'Clothing store',
      status: 'Business account',
      messages: [
        ['biz', 'We have your COD order 2107 for ₹1,150. Shall we ship it?', ['Yes, ship it', 'Change address', 'Cancel']],
        ['you', 'Yes, ship it'],
        ['biz', 'Done. We will message you when it leaves.'],
      ],
      events: [
        { title: 'New COD order', text: 'Your store sends the message' },
        { title: 'Order confirmed', text: 'Tagged in Shopify, ready to pack' },
        { title: 'Next message set', text: 'Goes out when the parcel ships' },
      ],
    },
    points: ['Works with Shopify and WooCommerce', 'Official Meta WhatsApp Cloud API', 'Setup and support through our technology partner'],
    banner: 'Cart reminders, COD confirmation, order updates and winback messages, sent from your Shopify or WooCommerce store through the official WhatsApp API. Setup and support through our technology partner.',
    intro: {
      h2: 'Your store already knows when to send a message',
      paras: [
        'A shopper leaves a cart. A cash-on-delivery order comes in from a new customer. A parcel goes out. A refill is due. Each of these is an event in your store, and each one is a good reason for a short WhatsApp message.',
        'Orizova Digital helps D2C brands on Shopify and WooCommerce choose which messages to start with and which plan fits. Our technology partner provides the platform, connects your store and supports you after launch. You build and configure your own automation flows using the DIY builders. It all runs on the [official WhatsApp Business API](/services/whatsapp-business-api).',
      ],
    },
    blocks: [
      {
        type: 'dashboard',
        tag: 'In numbers',
        h2: 'What a week of store messages looks like',
        intro: 'Pick a flow to see how many messages went out, who replied and which orders still need a person. This is a sample, so the platform’s own screens will look different.',
      },
      {
        type: 'chat',
        tag: 'The order journey',
        h2: 'Six automations, in the order your customer meets them',
        intro: 'Meta bills each message by category, so every stage shows which one applies.',
        name: 'Clothing store',
        business: 'a clothing store',
        stages: [
          {
            when: 'Cart left behind',
            what: 'The shopper entered a number, agreed to WhatsApp messages and left. One reminder shows the product and a link back.',
            category: 'marketing',
            messages: [
              ['biz', 'Your block-print kurta (M) is still in your cart. Any question about size or delivery? Just ask here.', 'Open my cart'],
              ['you', 'Will M fit a 38 chest?'],
              ['biz', 'Yes, M is made for 38. You can exchange it if the fit is off.'],
            ],
          },
          {
            when: 'Checkout not finished',
            what: 'Payment failed or the page was closed. The link opens the same checkout again.',
            category: 'marketing',
            messages: [['biz', 'Your payment did not go through and your order is not placed yet. You can finish it here.', 'Complete checkout']],
          },
          {
            when: 'COD order placed',
            what: 'The customer confirms, corrects the address or cancels before you pay for shipping.',
            category: 'utility',
            messages: [
              ['biz', 'We have your COD order 2107 for ₹1,150. Shall we ship it to Sector 18, Noida?', 'Yes, ship it'],
              ['you', 'Yes, ship it'],
            ],
          },
          {
            when: 'Prepaid nudge',
            what: 'A confirmed COD customer can switch to UPI or card. If you add a discount, Meta treats the message as marketing.',
            category: 'marketing',
            messages: [['biz', 'Prefer to pay now? Pay by UPI and there is no cash to keep ready at the door.', 'Pay by UPI']],
          },
          {
            when: 'Order updates',
            what: 'Confirmed, shipped, out for delivery, delivered. Fewer “where is my order?” messages for your team.',
            category: 'utility',
            messages: [['biz', 'Order 2107 is out for delivery today. Please keep ₹1,150 ready.', 'Track order']],
          },
          {
            when: 'Winback, weeks later',
            what: 'A useful reason to return, sent only to buyers who agreed to offers, with a way to stop.',
            category: 'marketing',
            messages: [['biz', 'The kurta you bought now comes in indigo. Want to see it? Reply STOP to end these messages.', 'See indigo']],
          },
        ],
      },
      { type: 'beforeafter', ...visuals.shop.beforeAfter },
      { type: 'stats', ...visuals.stats },
      { type: 'journey', ...visuals.shop.journey },
      { type: 'stack', ...visuals.shop.stack },
      {
        type: 'cards',
        tag: 'What you get',
        h2: 'WhatsApp automation for Shopify: what your store can send',
        intro: 'Setup and support come through our technology partner. Your quote lists the flows you choose, and you build and configure them using the DIY bot and automation builders.',
        items: [
          { title: 'Abandoned cart recovery on WhatsApp', desc: 'Timed reminders with the product and a link back, which stop as soon as the order is placed. Read [how to set up cart recovery](/blog/whatsapp-abandoned-cart-recovery-shopify).' },
          { title: 'COD confirmation on WhatsApp', desc: 'Confirm, edit or cancel buttons before dispatch, and a list of orders that did not reply. Read [how COD confirmation reduces RTO](/blog/reduce-cod-rto-whatsapp-confirmation).' },
          { title: 'Order and payment alerts', desc: 'Messages for payment received, shipped, out for delivery and delivered, triggered by your store.' },
          { title: 'Catalogue and WhatsApp store', desc: 'Customers browse products and place an order without leaving the chat.' },
          { title: 'Winback and repeat orders', desc: 'Refill reminders and new-arrival messages based on what a customer bought.' },
          { title: 'Replies in one inbox', desc: 'When a customer answers an automated message, your team sees it with the order details in the shared inbox (per-user add-on).' },
        ],
      },
      { type: 'flow', ...visuals.shop.flow },
      {
        type: 'calculator',
        tag: 'Calculator',
        h2: 'Estimate what cart recovery could be worth',
        intro: 'Enter your own store’s numbers. The recovery rate is your assumption: try a low one first.',
        note: 'This is an estimate, not a promise. It assumes every abandoned checkout has a WhatsApp number with permission, which is rarely true. Real results depend on your products, prices, traffic and messages.',
      },
      { type: 'cost', ...visuals.shop.cost },
      {
        type: 'prose',
        tag: 'Platforms',
        h2: 'Shopify WhatsApp integration: how your store connects',
        paras: [
          'On **Shopify**, your store is connected so that checkouts, orders, payments and fulfilments can trigger messages. On **WooCommerce**, the connection runs through your WordPress site, and your checkout, COD and shipping plugins must send the right order status. Our technology partner makes the connection.',
          'In both cases, place test orders before going live: one prepaid, one COD, one cancelled and one abandoned. If your store itself needs work, we do that part ourselves: see our [e-commerce development service](/services/ecommerce-solutions).',
        ],
      },
      {
        type: 'prose',
        tag: 'Permission',
        h2: 'Who you can message, and how to ask',
        paras: ['Automated messages go only to people who gave you their number and agreed to hear from you. Without that step, a recovery flow turns into spam.'],
        bullets: [
          'A clear tick box at checkout that names your store',
          'Order updates and offers asked for separately, so people can say yes to one',
          'A stop option in every offer message, respected straight away',
          'A limit on how many messages one person can get in a week',
          'No bought or scraped number lists',
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What WhatsApp automation for a store costs',
        paras: [
          'There are two plans: bulk messaging only, or full automation with Shopify. [Compare the two plans](/services/whatsapp-business-api#plans). Each one is a **custom quote**, based on your order volume, store platform and the flows you want. It covers the platform, setup and support from our technology partner. Meta’s message charges are separate. You pay those to Meta directly.',
          `At Meta’s current India rates, a cart reminder is a marketing message at ₹0.8631 and a COD confirmation is a utility message at ₹0.115, both before GST ([Meta’s rate card](${META_PRICING_URL}), checked on 29 December 2026). The full table is on our [WhatsApp Business API page](/services/whatsapp-business-api).`,
        ],
      },
      {
        type: 'faq',
        h2: 'WhatsApp automation for stores: common questions',
        faqs: [
          ['Can I connect WhatsApp to my Shopify store?', 'Yes. With the WhatsApp Business API connected, Shopify events such as an abandoned checkout, a new COD order or a shipped parcel can send an approved WhatsApp message automatically.'],
          ['Who provides the platform and support?', 'Our technology partner does. Orizova Digital helps you choose the plan and get started.'],
          ['Does it work with WooCommerce?', 'Yes, through your WordPress site. It has to be tested with your checkout, COD and shipping plugins, because order statuses differ from store to store.'],
          ['Can I message every person who abandons a cart?', 'No. The shopper must have entered a phone number and agreed to receive messages. Someone who only browsed cannot be messaged.'],
          ['Is a cart reminder charged as marketing or utility?', 'Marketing. Meta lists cart reminders under marketing templates, even when they contain no discount. COD confirmations and delivery updates are utility messages when they have no promotion in them.'],
          ['How much will it recover?', 'Nobody can tell you that honestly in advance. It depends on your products, prices, traffic and how many shoppers opt in. Use the calculator with cautious numbers, then judge by your own orders after launch.'],
          ['Will COD confirmation stop all returns?', 'No. It helps you catch wrong addresses, duplicate orders and buyers who changed their mind before you ship. Refusals at the door and delivery problems can still happen.'],
        ],
      },
    ],
  },
};

export default whatsappPages;
