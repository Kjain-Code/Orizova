// Copy for the visual sections of the two WhatsApp service pages.
// api  = /services/whatsapp-business-api, shop = /services/whatsapp-shopify-automation.
// Same rules as whatsappPages.js: no Orizova prices, no promised results, sample
// scenes are labelled "Illustration" by the components. Meta's figures come from
// data/site/whatsappApi.js, so a rate change is made in one place.
import { FREE_SERVICE, META_PRICING_URL, META_RATES } from '../site/whatsappApi';

const calcNote = 'This is an estimate, not a promise. It assumes every abandoned checkout has a WhatsApp number with permission, which is rarely true. Real results depend on your products, prices, traffic and messages.';

const visuals = {
  stats: {
    tag: 'Worth knowing',
    h2: 'Three numbers to plan with',
    items: [
      { value: 6, label: 'automations for an online store', text: 'Cart, checkout, COD, prepaid, order updates and winback.' },
      { value: FREE_SERVICE, label: 'free service replies a month', text: 'For each business number. Meta charges from the next one.' },
      { value: META_RATES.marketing, prefix: '₹', decimals: 4, label: 'per delivered marketing message', text: 'Meta’s rate for an Indian number, before GST.' },
    ],
    note: `Meta’s figures are from its [WhatsApp pricing page and INR rate card](${META_PRICING_URL}), checked on 29 December 2026. GST is extra. Meta can change rates every quarter.`,
  },

  api: {
    beforeAfter: {
      tag: 'Before and after',
      h2: 'The same day, with and without a system',
      rows: [
        { when: 'A new enquiry comes in', without: 'It waits on one phone until somebody is free.', with: 'The bot answers first and assigns the chat to a person.' },
        { when: 'You launch a product', without: 'A broadcast list reaches only people who saved your number.', with: 'An approved template goes to everyone who opted in.' },
        { when: 'A buyer goes quiet', without: 'The chat slides up the screen and is forgotten.', with: 'The contact is tagged in the CRM with a follow-up date.' },
        { when: 'A COD order is placed', without: 'Someone calls to confirm, if there is time.', with: 'The buyer taps confirm, change address or cancel.' },
      ],
    },
    journey: {
      tag: 'Customer journey',
      h2: 'Where a sale slips away, and where WhatsApp steps in',
      intro: 'You pay for the ad once. What happens after checkout opens decides whether that money comes back.',
      steps: [
        { title: 'Ad', text: 'They tap' },
        { title: 'Store', text: 'They browse' },
        { title: 'Product', text: 'They compare' },
        { title: 'Cart', text: 'They add' },
        { title: 'Checkout', text: 'They stop' },
      ],
      lost: { title: 'Without follow-up', text: 'The tab closes. You pay for the next ad to reach the same person.' },
      won: { title: 'With WhatsApp', text: 'A reminder brings the cart back, and a person answers the doubt that stopped the order.' },
    },
    flow: {
      tag: 'Automation builder',
      h2: 'Build a flow once, and it runs every day',
      intro: 'Every automation has the same four parts. This one welcomes a person who writes in from an ad.',
      nodes: [
        { kind: 'Trigger', title: 'New chat from an ad', text: 'Customer says hi' },
        { kind: 'Wait', title: 'A few seconds', text: 'So it feels natural' },
        { kind: 'Message', title: 'Welcome with buttons', text: 'Prices, sizes, talk to us' },
        { kind: 'Reply', title: 'Customer taps one', text: '“Talk to us”' },
      ],
      ends: ['Asked for a person: goes to the team inbox (per-user add-on)', 'Tapped prices: gets the catalogue'],
    },
    calculator: {
      tag: 'Calculator',
      h2: 'What could abandoned checkouts be worth?',
      intro: 'If you sell online, enter your own numbers. The recovery rate is your assumption, so try a low one first.',
      note: calcNote,
    },
    cost: {
      tag: 'Message costs',
      h2: 'See what Meta would charge you in a month',
      intro: 'Move the sliders to your own volumes. This is Meta’s charge only. Your plan is a separate custom quote.',
      start: { marketing: 2000, utility: 3000, service: 1500 },
    },
  },

  shop: {
    beforeAfter: {
      tag: 'Before and after',
      h2: 'Your store without follow-up, and with WhatsApp',
      rows: [
        { when: 'Cart left at checkout', without: 'Nobody follows up. You see it in a report next week.', with: 'A reminder goes out with the product and a link back.' },
        { when: 'COD order, new buyer', without: 'Packed and shipped on hope.', with: 'Confirmed, corrected or cancelled before dispatch.' },
        { when: 'Parcel on the way', without: 'The customer calls to ask where it is.', with: 'Shipped and out-for-delivery messages go out by themselves.' },
        { when: 'Refill due', without: 'They buy from whoever shows up first.', with: 'A short message arrives when the bottle is nearly empty.' },
      ],
    },
    journey: {
      tag: 'Customer journey',
      h2: 'One checkout, two endings',
      intro: 'Both shoppers saw the same ad and chose the same product. The difference is what your store did next.',
      steps: [
        { title: 'Ad', text: 'Kurta reel' },
        { title: 'Store', text: 'Opens on phone' },
        { title: 'Product', text: 'Picks size M' },
        { title: 'Cart', text: 'Adds one' },
        { title: 'Checkout', text: 'Payment fails' },
      ],
      lost: { title: 'Lost', text: 'No message. The shopper forgets the kurta by dinner.' },
      won: { title: 'Recovered', text: 'A WhatsApp link reopens the same checkout, and UPI works the second time.' },
    },
    stack: {
      tag: 'How it works',
      h2: 'From your store to the first automated message',
      steps: [
        { title: 'Tell us about your store', desc: 'Platform, monthly orders, COD share and what your team does by hand today. We suggest which flows to start with and send a custom quote.' },
        { title: 'Keep the documents ready', desc: 'Website, one business proof, Meta Business Manager access, a phone number and a payment card for Meta. We tell you what is missing.' },
        { title: 'Store and number connected', desc: 'Our technology partner connects Shopify or WooCommerce to your WhatsApp number, in your own Meta account.' },
        { title: 'Permission and templates', desc: 'A clear opt-in goes on your checkout. The message templates are sent to Meta for review.' },
        { title: 'Test orders, then live', desc: 'Place a prepaid, a COD, a cancelled and an abandoned order. When all four behave, switch the flows on one by one.' },
      ],
    },
    flow: {
      tag: 'Automation builder',
      h2: 'What a cart recovery flow looks like inside',
      intro: 'Trigger, wait, message, reply. The flow stops by itself as soon as the order is placed.',
      nodes: [
        { kind: 'Trigger', title: 'Checkout abandoned', text: 'Number and opt-in found' },
        { kind: 'Wait', title: '45 minutes', text: 'Order placed? Stop here' },
        { kind: 'Message', title: 'Cart reminder', text: 'Product, price, link back' },
        { kind: 'Reply', title: 'Shopper answers', text: '“Will M fit a 38 chest?”' },
      ],
      ends: ['Question: goes to your team', 'Order placed: thank you and updates'],
    },
    cost: {
      tag: 'Message costs',
      h2: 'What your store’s messages would cost at Meta’s rates',
      intro: 'Cart reminders are marketing messages. COD confirmations and delivery updates are utility messages. Move the sliders to match your store.',
      start: { marketing: 750, utility: 2000, service: 600 },
    },
  },
};

export default visuals;
