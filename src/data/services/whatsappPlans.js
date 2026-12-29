// The two WhatsApp plans, shown on /services/whatsapp-business-api#plans.
// Features and limits are the owner's own list (Dec 2026): keep the numbers exact.
// No price, guarantee, refund, "unlimited" or "24x7" claim here: whatsappPlans.test.js checks.
export const WA_PLANS_ID = 'plans';

const plans = {
  tag: 'Plans',
  h2: 'Two plans, depending on what you need',
  intro: 'Start with broadcasts only, or connect your store and automate the follow-up. The platform, setup and support come through our technology partner.',
  plans: [
    {
      key: 'bulk',
      label: 'Plan A',
      name: 'Bulk Messaging Only',
      text: 'For sending approved messages to many customers.',
      features: [
        { text: 'Official WhatsApp Business API channel' },
        { text: 'Bulk broadcasts, template management and delivery tracking' },
        { text: 'CRM', no: true },
        { text: 'Shopify integration', no: true },
        { text: 'WooCommerce integration', no: true },
        { text: 'Custom webhook integration', no: true },
        { text: 'DIY bot builder and automation builder', no: true },
        { text: 'WhatsApp Commerce Store', no: true },
      ],
    },
    {
      key: 'full',
      label: 'Plan B',
      name: 'Full Automation + Shopify or WooCommerce',
      text: 'For online stores that want messages to go out by themselves.',
      features: [
        { text: 'Everything in Plan A' },
        { text: 'CRM', detail: 'Up to 10,00,000 contacts' },
        { text: 'Shopify integration', detail: 'COD confirmation, COD-to-prepaid nudges, order and shipping updates, abandoned cart recovery' },
        { text: 'WooCommerce integration' },
        { text: 'Custom webhook integration' },
        { text: 'DIY bot builder' },
        { text: 'DIY automation builder' },
        { text: 'Built-in WhatsApp Commerce Store' },
      ],
    },
  ],
  note: 'Shared team inbox available (per-user add-on).',
  limitsTitle: 'Plan limits & fair usage',
  limits: [
    'WhatsApp Commerce Store: up to 100 products',
    'Up to 100 orders/month, up to 100 abandoned carts/month',
    'Up to 5,00,000 conversations/month (fair usage policy)',
    'Broadcast throughput: up to 10 messages/second',
    'Payment gateway actions on the Commerce Store are not included',
    'Higher limits available on request at a revised price',
    'Support: Monday to Saturday, 10am to 7pm IST, with a 3-business-day SLA for backend WABA/CRM issues',
  ],
};

export default plans;
