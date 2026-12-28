// WhatsApp Business API guides (Dec 2026). One question each:
//   reduce-cod-rto-whatsapp-confirmation       -> /services/whatsapp-shopify-automation
//   whatsapp-abandoned-cart-recovery-shopify   -> /services/whatsapp-shopify-automation
//   whatsapp-business-api-setup-documents      -> /services/whatsapp-business-api
//   how-to-choose-whatsapp-api-provider-india  -> /services/whatsapp-business-api
// Same rules as data/services/whatsappPages.js. RTO and recovery percentages are
// left out on purpose: the only sources found were companies selling these tools.
import { META_PRICING_URL } from '../site/whatsappApi';

const DOCS = 'https://developers.facebook.com/documentation/business-messaging/whatsapp';

const postsK = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'reduce-cod-rto-whatsapp-confirmation',
    title: 'How to Reduce COD RTO with WhatsApp Order Confirmation',
    category: 'E-commerce',
    date: '2026-12-28',
    readMins: 7,
    chips: ['E-commerce', '7 min read', 'COD', 'WhatsApp'],
    excerpt: 'A simple WhatsApp confirmation before dispatch catches wrong addresses, duplicate orders and buyers who changed their mind. Here is the flow, the messages and what to do when nobody replies.',
    intro: [
      'Cash on delivery brings orders from people who do not want to pay a new store in advance. It also brings parcels that travel across the country, get refused at the door and come back. You pay for both trips, and the stock is stuck in between. Couriers call this RTO: return to origin.',
      'You cannot stop every refusal. You can stop shipping orders that were never going to be accepted. Asking the customer to confirm on WhatsApp before dispatch is one of the cheapest ways to do that.',
    ],
    sections: [
      {
        h2: 'Why COD orders come back',
        paras: ['Before you add any tool, sort last month’s returned COD orders by reason. Most fall into a few groups, and confirmation helps with only some of them:'],
        table: {
          caption: 'Which returns can confirmation catch?',
          head: ['Reason', 'Does confirmation help?', 'What else to fix'],
          rows: [
            ['Wrong or incomplete address', 'Yes. The customer can correct it', 'PIN code check and landmark field at checkout'],
            ['Changed their mind', 'Yes. They cancel before you ship', 'Faster dispatch, clear product photos'],
            ['Same order placed twice', 'Yes. They confirm only one', 'Merge duplicate orders by phone number'],
            ['Fake or prank order', 'Mostly. No reply, no dispatch', 'Limit COD on very large orders'],
            ['No cash at home', 'Partly. Offer UPI before delivery', 'Out-for-delivery message with the amount'],
            ['Courier did not attempt delivery', 'No', 'Compare courier performance by PIN code'],
          ],
        },
      },
      {
        h2: 'The COD confirmation flow, step by step',
        steps: [
          { title: 'Send the message soon after the order', text: 'The customer still remembers the purchase and has the phone in hand. Include the item, amount and delivery area.' },
          { title: 'Give three buttons', text: '“Yes, ship it”, “Change address” and “Cancel”. Buttons get clearer answers than “please reply to confirm”.' },
          { title: 'Update the order automatically', text: 'A yes should tag the order as confirmed in Shopify or WooCommerce. A cancel should stop it before packing.' },
          { title: 'Remind once', text: 'If there is no answer, send one reminder a few hours later, in the daytime.' },
          { title: 'Call the ones that matter', text: 'For high-value orders with no reply, a person should call. For the rest, decide on a rule and stick to it.' },
          { title: 'Tell them before the rider arrives', text: 'On delivery day, send the amount to keep ready and a UPI option if you offer one.' },
        ],
      },
      {
        h2: 'Messages you can copy',
        paras: ['Replace the brackets. Keep these messages free of offers: a confirmation with a promotion inside is reviewed and charged as marketing.'],
        table: {
          caption: 'Sample COD messages',
          head: ['Moment', 'Message', 'Buttons'],
          rows: [
            ['After the order', '“Hi [name], we have your COD order [number]: [item], ₹[amount], to [area, PIN]. Shall we ship it?”', 'Yes, ship it / Change address / Cancel'],
            ['One reminder', '“Your order [number] is packed and waiting for your yes. Should we send it?”', 'Yes, ship it / Cancel'],
            ['Address change', '“Please send your full address with house number, landmark and PIN code.”', 'None'],
            ['Delivery day', '“Order [number] is out for delivery. Please keep ₹[amount] ready.”', 'Track order'],
          ],
        },
        after: ['Send in the language your customers use with you. Many stores do well with short Hinglish.'],
      },
      {
        h2: 'What to do when nobody replies',
        paras: ['No reply does not always mean a fake order. Some people are at work, and some do not open messages from unknown numbers. Choose one rule for each group and review it monthly:'],
        bullets: [
          '**Repeat customer who accepted earlier parcels:** ship it.',
          '**New customer, normal order value:** remind once, then ship or hold, based on your own return history for that area.',
          '**New customer, high order value:** call before dispatch.',
          '**Number is not on WhatsApp:** call or send an SMS.',
          '**Earlier refusals on the same number:** ask for prepayment.',
        ],
      },
      {
        h2: 'Should you push COD buyers to prepaid?',
        paras: [
          'Offer it, but do not force it. A customer who has just confirmed is a good person to ask. A small prepaid discount can cost less than a failed delivery, so compare it with what one returned parcel costs you: forward shipping, return shipping, packing and damaged stock.',
          'A message with a discount is a marketing template, so send it separately from the confirmation, and only to people who agreed to receive offers.',
        ],
      },
      {
        h2: 'What it costs to send',
        paras: [`Meta lists ₹0.115 for a utility message to an Indian number, before GST ([rate card](${META_PRICING_URL}), checked on 28 December 2026). A confirmation and one reminder come to about ₹0.23 per order, plus your provider’s fee. This is charged even if the customer messaged you in the last 24 hours. For everything Meta charges for, see [WhatsApp Business API pricing](/services/whatsapp-business-api).`],
      },
      {
        h2: 'How to check if it is working',
        bullets: [
          'RTO rate on COD orders, before and after, for the same products and areas',
          'Share of COD orders confirmed, changed, cancelled and unanswered',
          'RTO rate of confirmed orders against unanswered ones',
          'Average time from order to dispatch, so confirmation does not slow you down',
        ],
        tip: { tone: 'tip', title: 'Cancelled is not lost', text: 'An order cancelled on WhatsApp may feel like a lost sale. If it was going to be refused at the door, you have saved two courier charges.' },
        after: ['Orizova Digital can help you plan COD confirmation together with cart reminders and order updates. Setup and support are through our technology partner. See [WhatsApp automation for Shopify and WooCommerce](/services/whatsapp-shopify-automation), or our [marketing for D2C brands](/industries/ecommerce-d2c).'],
      },
    ],
    faqs: [
      ['What is RTO in e-commerce?', 'RTO means return to origin. The courier could not deliver the parcel, or the customer refused it, so it comes back to the seller.'],
      ['Can I confirm COD orders with the free WhatsApp Business app?', 'Yes, by hand, if you have only a few orders a day. To send confirmations automatically and update the order in your store, you need the WhatsApp Business API.'],
      ['Is a COD confirmation a utility or marketing message?', 'Utility, as long as it only confirms, updates or cancels the order. Add an offer or a product suggestion and Meta treats it as marketing.'],
      ['Do I need permission to send a COD confirmation?', 'Yes. WhatsApp requires opt-in before a business messages someone. Add a clear line or tick box at checkout that names your store and says you will send order updates on WhatsApp.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'whatsapp-abandoned-cart-recovery-shopify',
    title: 'WhatsApp Abandoned Cart Recovery for Shopify: Setup and Message Examples',
    category: 'E-commerce',
    date: '2026-12-28',
    readMins: 8,
    chips: ['E-commerce', '8 min read', 'Shopify', 'WhatsApp'],
    excerpt: 'How to set up WhatsApp cart reminders on Shopify: what you need, when to send, five messages you can adapt, what Meta charges and the mistakes that get a number reported.',
    intro: [
      'Someone chose a product, opened your checkout and left. The reason is often small: a delivery question, a failed payment, a phone call. A short WhatsApp message can answer it while they still want the product.',
      'This guide covers the setup on Shopify, the timing and the messages. It also covers the part many guides skip: whom you are allowed to message.',
    ],
    sections: [
      {
        h2: 'What you need before you start',
        bullets: [
          'The **WhatsApp Business API** on your number. The free app cannot send automatic cart reminders.',
          'A **connection between Shopify and WhatsApp** that sees unfinished checkouts and completed orders.',
          'A **phone number field** at checkout, set as required or strongly encouraged.',
          '**Permission.** A line or tick box that names your store and says you will message on WhatsApp, including offers.',
          'At least one **approved marketing template**. Meta reviews each one before you can use it.',
        ],
        after: ['Not set up yet? Start with the [documents and steps for the WhatsApp Business API](/blog/whatsapp-business-api-setup-documents).'],
      },
      {
        h2: 'Abandoned cart or abandoned checkout?',
        paras: [
          'They sound the same, but the difference decides whom you can reach. An **abandoned cart** means a visitor added a product and left. Unless they are logged in or gave you a number earlier, you do not know who they are. An **abandoned checkout** means they began checkout and entered contact details.',
          'So the working audience for WhatsApp recovery is smaller than your “abandoned carts” number: people who left a phone number and agreed to messages. Plan with that number.',
        ],
      },
      {
        h2: 'How to set it up on Shopify',
        steps: [
          { title: 'Add the permission step', text: 'Put the WhatsApp opt-in at checkout and check that it is saved with the customer record.' },
          { title: 'Connect the store', text: 'Link Shopify to your WhatsApp platform and allow access to checkouts, orders and customers.' },
          { title: 'Write and submit the template', text: 'Use variables for the name, product and checkout link. Choose the marketing category.' },
          { title: 'Set the trigger and the delay', text: 'Start when a checkout is left with a phone number and permission. Wait before sending, because many people come back alone.' },
          { title: 'Add the stop rules', text: 'Stop when the order is placed, when the customer replies and when they opt out.' },
          { title: 'Send replies to a person', text: 'A question about size or delivery is the most valuable reply you can get. Someone has to answer it.' },
          { title: 'Test on real phones', text: 'Leave a checkout yourself, complete one, pay one late and opt out once. Check each result.' },
        ],
      },
      {
        h2: 'When to send, and how many',
        paras: ['There is no universal best time. Use this as a starting point, then change one thing at a time:'],
        table: {
          caption: 'A simple starting schedule',
          head: ['Message', 'When', 'Purpose'],
          rows: [
            ['First', '30 to 60 minutes after they leave', 'Help: answer a doubt, give the link back'],
            ['Second', 'The next day, in the daytime', 'Useful detail: delivery date, size help, COD available'],
            ['Third, optional', 'Two to three days later', 'A small offer, if your margin allows it'],
          ],
          note: 'This is our suggested starting point, not a measured benchmark.',
        },
        after: ['Two messages are enough for most stores. Do not begin with a discount, or regular buyers will learn to leave the cart and wait.'],
      },
      {
        h2: 'Five message examples',
        table: {
          caption: 'Templates to adapt',
          head: ['Use', 'Message', 'Button'],
          rows: [
            ['Simple reminder', '“Hi [name], your [product] is still in your cart. Need help with anything?”', 'Back to my cart'],
            ['Payment failed', '“Your payment for [product] did not go through. You can try again here or choose COD.”', 'Finish my order'],
            ['Size or fit', '“Not sure about the size of [product]? Send us your usual size and we will help.”', 'Ask about size'],
            ['Delivery', '“We can deliver [product] to [PIN] by [date]. Want to complete the order?”', 'Complete order'],
            ['Small offer', '“Still thinking about [product]? Use [code] for [offer] until [date]. Reply STOP to opt out.”', 'Use my code'],
          ],
          note: 'Write “only 2 left” or “ends tonight” only when it is true.',
        },
      },
      {
        h2: 'What it costs',
        paras: [
          `Cart reminders are **marketing** messages in Meta’s categories, even without a discount. Meta’s list rate for an Indian number is ₹0.8631 per delivered message, before GST ([rate card](${META_PRICING_URL}), checked on 28 December 2026). Your platform or provider fee is separate.`,
          'For example, 300 shoppers with permission and two reminders each is at most 600 messages, or about ₹518 plus GST. Compare that with the margin on the orders that come back, not with their full value. Our [cart recovery calculator](/services/whatsapp-shopify-automation#calculator) does the sums with your numbers.',
        ],
      },
      {
        h2: 'Mistakes that get a number reported',
        bullets: [
          'Messaging people who never agreed',
          'A reminder that arrives after the customer has already paid',
          'Four or five messages for one cart',
          'No way to opt out, or a STOP that nobody acts on',
          'Automated messages from a number where nobody replies',
        ],
        tip: { tone: 'warn', title: 'Blocks affect everything you send', text: 'When many people block or report a number, Meta can limit it. That also hurts your order updates, which customers do want.' },
      },
      {
        h2: 'What to measure',
        paras: ['Count orders placed after a reminder, and also how many people finish without one. If you can, leave a small group without messages for two weeks. The difference between the two groups is your real recovery. Clicks and reads are useful for improving a message, but they are not sales.'],
        after: ['If you want help choosing a plan, with setup through our technology partner, see [WhatsApp automation for Shopify and WooCommerce](/services/whatsapp-shopify-automation). Still choosing a platform? Read [Shopify vs WooCommerce vs custom](/blog/shopify-vs-woocommerce-vs-custom-website-india).'],
      },
    ],
    faqs: [
      ['Can Shopify send abandoned cart messages on WhatsApp?', 'Yes, once your store is connected to the WhatsApp Business API through an app or integration. The message must be an approved template and the shopper must have agreed to receive it.'],
      ['How long should I wait before the first reminder?', 'Start with 30 to 60 minutes and test. Too early interrupts people who are still deciding. Too late and they may have bought elsewhere.'],
      ['Should I offer a discount in the first message?', 'Usually not. Begin by helping. Keep a discount for the last message, or for shoppers who say price is the problem.'],
      ['Does this work on WooCommerce too?', 'Yes. The steps are the same, but the connection depends on your checkout and payment plugins, so test each order status carefully.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'whatsapp-business-api-setup-documents',
    title: 'WhatsApp Business API Setup: Documents, Verification and Steps',
    category: 'Marketing',
    date: '2026-12-28',
    readMins: 8,
    chips: ['WhatsApp', '8 min read', 'Setup', 'India'],
    excerpt: 'The documents, phone number and Meta access an Indian business needs for the WhatsApp Business API, the setup steps in order, and the small mismatches that get applications rejected.',
    intro: [
      'Setting up the WhatsApp Business API is mostly paperwork and matching details. The technical part is short. Delays usually come from a business name spelt three ways, a number that is still active on a phone, or a website that does not mention the company.',
      'Here is what to collect, what to do in which order, and what Meta checks.',
    ],
    sections: [
      {
        h2: 'What you need: the checklist',
        table: {
          caption: 'Keep these ready before you begin',
          head: ['Item', 'What works', 'Check this first'],
          rows: [
            ['Business proof', 'GST certificate, Udyam registration, Certificate of Incorporation or Shop Act licence', 'Name and address are current and readable'],
            ['Website', 'A live site on your own domain', 'Business name, address and contact details are visible'],
            ['Meta Business Manager', 'Admin access for the owner or a trusted person', 'The legal name matches your business proof'],
            ['Phone number', 'A fresh number, or an existing one that can be moved', 'It can receive an OTP by SMS or call'],
            ['Payment card', 'A card for Meta’s message charges', 'It works for online recurring payments'],
          ],
          note: 'Meta can ask for other documents, depending on your business. This is a good list to start with.',
        },
        tip: { tone: 'tip', title: 'Match the name everywhere', text: 'Write your legal business name exactly as it appears on your proof, including “Private Limited” or “LLP”, in Business Manager and in your website footer.' },
      },
      {
        h2: 'Which phone number should you use?',
        paras: [
          `The simplest choice is a number that has never been on WhatsApp. If you want to keep your current one, read this first. [Meta’s guidance](${DOCS}/solution-providers/migrate-existing-whatsapp-number-to-a-business-account) says a number on the normal WhatsApp app must be deleted from it, or moved to the WhatsApp Business app and then connected through a provider that supports this.`,
          'If you delete the account, its chat history is lost. Export important chats and save your contacts first, and do not delete anything until your provider confirms the route. If a number is banned on WhatsApp, the ban has to be appealed before you can register it.',
        ],
      },
      {
        h2: 'WhatsApp Business API setup in eight steps',
        steps: [
          { title: 'Create or open Meta Business Manager', text: 'Use one owned by the business, not by an agency or a former employee.' },
          { title: 'Fill in the business details', text: 'Legal name, address, phone and website, exactly as on your documents.' },
          { title: 'Create the WhatsApp account', text: 'Your provider sends a sign-up link, or you create it in Business Manager.' },
          { title: 'Add and verify the number', text: 'Enter the OTP you receive by SMS or call, and save the two-step PIN somewhere safe.' },
          { title: 'Choose the display name', text: 'Use your brand name as customers know it. A generic name such as “Best Offers” is likely to be refused.' },
          { title: 'Verify the business', text: 'Start verification in Business Manager and upload your proof.' },
          { title: 'Add the payment card', text: 'Meta bills message charges to it. Without a payment method, even replies stop once the free monthly ones are used.' },
          { title: 'Submit templates and test', text: 'Send your first templates for review, then test on a few of your own phones before any customer gets a message.' },
        ],
      },
      {
        h2: 'Is business verification compulsory?',
        paras: [`Not to begin. It does decide how far you can grow. [Meta starts a new business](${DOCS}/messaging-limits) at 250 unique people in a rolling 24 hours, not counting people who messaged you first. Verification is one way to move to 2,000, and it is also required for the blue tick. We suggest doing it at the start.`],
      },
      {
        h2: 'Why applications get rejected',
        bullets: [
          'The legal name on the proof and in Business Manager do not match',
          'The website is down, under construction or does not show the business name',
          'The address on the document is old',
          'The photo of the document is blurred or cut at the edges',
          'The display name has no clear link to the business',
          'The business sells something that WhatsApp’s commerce policy does not allow',
        ],
        after: ['A rejection is usually fixable. Correct the mismatch first, then send it again. Submitting the same documents repeatedly does not help.'],
      },
      {
        h2: 'What about the blue tick?',
        paras: [
          `The blue tick marks an Official Business Account. You can run the API fully without it. [Meta’s conditions](${DOCS}/official-business-accounts) include a verified business, an approved display name and at least 30 days on the platform. Meta reviews each request and may refuse it. You can apply again after 30 days.`,
          'Nobody outside Meta can sell you a blue tick. If someone promises one, walk away.',
        ],
      },
      {
        h2: 'After setup: the first two weeks',
        bullets: [
          'Import only contacts who agreed to hear from you, with a note of how they agreed',
          'Start with useful messages, such as order updates and appointment reminders',
          'Send the first offer to a small group of recent customers',
          'Watch blocks, opt-outs and your quality rating in WhatsApp Manager',
          'Decide who replies, and until what time each day',
        ],
        after: ['Orizova Digital helps you choose a plan and get started, and our technology partner handles the setup and support. See the [WhatsApp Business API service](/services/whatsapp-business-api), or read [what to ask any API provider](/blog/how-to-choose-whatsapp-api-provider-india) before you decide.'],
      },
    ],
    faqs: [
      ['Which documents are needed for the WhatsApp Business API in India?', 'Keep one business proof ready: GST certificate, Udyam registration, Certificate of Incorporation or Shop Act licence. You also need a live website, Meta Business Manager access, a phone number that can receive an OTP and a payment card.'],
      ['Can I get the WhatsApp Business API without GST?', 'GST is not the only accepted proof. Udyam registration, a Certificate of Incorporation or a Shop Act licence can also show that the business exists. Meta may ask for more documents in some cases.'],
      ['Can a sole proprietor use the WhatsApp Business API?', 'Yes. A proprietor can use proof such as Udyam registration or a Shop Act licence. The name in Business Manager should match that document.'],
      ['Will I lose my old WhatsApp chats?', 'You can, if the number’s WhatsApp account is deleted during the move. Export important chats first and ask your provider which route applies to your number.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'how-to-choose-whatsapp-api-provider-india',
    title: 'How to Choose a WhatsApp API Provider in India: 12 Questions to Ask',
    category: 'Marketing',
    date: '2026-12-28',
    readMins: 7,
    chips: ['WhatsApp', '7 min read', 'Checklist', 'India'],
    excerpt: 'Twelve questions about ownership, total cost, setup, permission and leaving, with the answers a good WhatsApp API provider should give you before you pay.',
    intro: [
      'Most WhatsApp API offers look alike on a pricing page. The differences appear later: who owns the number, what a message really costs, who writes the templates, and what happens on the day you want to leave.',
      'Ask these twelve questions before you pay anyone, including us. Get the answers in writing.',
    ],
    sections: [
      {
        h2: 'Start with your own needs',
        paras: ['A provider can only be right for a particular job. Write down four things first:'],
        bullets: [
          'How many people will reply to chats',
          'How many opted-in contacts you have, and how often you will message them',
          'What must connect: Shopify, WooCommerce, a CRM, Google Sheets',
          'Who will write messages and build the bot: your team or theirs',
        ],
        after: ['If one person replies and you never send bulk messages, you may not need the API yet. Our [WhatsApp marketing guide](/blog/whatsapp-marketing-for-business-india) compares the free app with the API.'],
      },
      {
        h2: 'Ownership: questions 1 to 3',
        steps: [
          { title: 'Is this the official WhatsApp Cloud API?', text: 'The answer must be yes. Tools that send bulk messages from a normal WhatsApp number break WhatsApp’s terms and can get the number banned.' },
          { title: 'Whose Meta Business Manager will hold the account?', text: 'It should be yours. If it sits in the provider’s account, leaving becomes difficult.' },
          { title: 'Can I take my number, templates and contacts if I leave?', text: 'Ask how, in what format, and whether there is a charge.' },
        ],
      },
      {
        h2: 'Cost: questions 4 to 6',
        steps: [
          { title: 'What will I pay in total each month?', text: 'Ask for one worked example with your numbers: platform fee, setup, users, Meta’s charges and GST.' },
          { title: 'Do you add a margin on Meta’s message charges?', text: 'Some do and some do not. Ask who Meta bills: you or the provider.' },
          { title: 'What costs extra?', text: 'Check extra users, chatbot flows, store integrations, additional numbers and contact limits.' },
        ],
        tip: { tone: 'warn', title: 'A line to question', text: `“All replies within 24 hours are free” is out of date. Since 1 October 2026, only the first 1,000 service messages a month are free for each number, and utility messages are charged inside the window too. See [Meta’s pricing page](${META_PRICING_URL}).` },
      },
      {
        h2: 'Setup and daily use: questions 7 to 9',
        steps: [
          { title: 'Who does the setup, and what do you need from me?', text: 'A good answer lists documents, access and decisions, and explains what depends on Meta’s review.' },
          { title: 'Who writes the templates and builds the bot?', text: 'If the answer is “you do, in our dashboard”, make sure someone on your team has the time.' },
          { title: 'Can I try the inbox on my own phone?', text: 'Ask for a live demo with your use case. Check search, assignment, notes and how a chat passes from bot to person.' },
        ],
      },
      {
        h2: 'Safety and support: questions 10 to 12',
        steps: [
          { title: 'How do you collect and store permission?', text: 'WhatsApp requires opt-in. A provider who offers to message a bought list is putting your number at risk.' },
          { title: 'What happens if my number is limited or a template is rejected?', text: 'You want a clear process and a person, not only a help article.' },
          { title: 'Who can see my customers’ chats and data?', text: 'Ask where data is stored, who has access and how it is deleted when you leave.' },
        ],
      },
      {
        h2: 'Promises that should worry you',
        bullets: [
          '“Blue tick assured.” Only Meta decides that.',
          '“Your number can never be banned.” Nobody can promise this, because it also depends on what you send.',
          '“Unlimited free messages.” Meta charges for each delivered message, with a few exceptions.',
          '“We will message our own database for you.” Those people did not agree to hear from you.',
          'A fixed number of extra sales before they have seen your store.',
        ],
      },
      {
        h2: 'How Orizova Digital answers these',
        paras: [
          'We are not the platform ourselves. We help you choose a plan and give you a custom quote in writing. Our technology partner provides the platform, setup and support. It uses the official Cloud API in your own Meta Business Manager, and Meta bills your card directly with no markup from us. Ask us the other questions on this list in the demo.',
          'See what is included in the [WhatsApp Business API setup](/services/whatsapp-business-api), or check the [documents you will need](/blog/whatsapp-business-api-setup-documents) first.',
        ],
      },
    ],
    faqs: [
      ['Do I need a provider to use the WhatsApp Business API?', 'Not strictly. A business with developers can use Meta’s Cloud API directly. Most businesses use a provider because the API has no inbox, broadcast screen or chatbot of its own.'],
      ['Is the cheapest WhatsApp API plan a good choice?', 'Only if it covers what you need. Compare the full monthly cost for your number of users, messages and integrations, and check who will do the setup work.'],
      ['Can I change my WhatsApp API provider later?', 'Usually, yes. It is easier when the account is in your own Meta Business Manager. Ask about the moving process, templates and contact export before you sign.'],
    ],
  },
];

export default postsK;
