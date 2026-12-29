// Sample numbers for the dashboard illustration on the WhatsApp API pages.
// Made up, always captioned "Illustration", never a client result.
// waDashboard.test.js checks that the figures agree with each other.
import { META_RATES } from './whatsappApi';

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// outcomes: [label, count]. The last one is always "nothing happened" (neutral colour).
export const FLOWS = [
  {
    id: 'cart', tab: 'Cart', sent: [34, 30, 32, 36, 42, 56, 50], replies: [7, 6, 7, 8, 9, 13, 12], rate: META_RATES.marketing,
    outcomes: [['Opened the cart', 88], ['Asked a question', 48], ['Opted out', 14], ['No response', 130]], key: ['Questions for your team', 48],
    funnel: [280, 268, 214, 88, 21],
  },
  {
    id: 'cod', tab: 'COD', sent: [22, 19, 24, 21, 27, 38, 29], replies: [17, 15, 18, 16, 21, 29, 22], rate: META_RATES.utility,
    outcomes: [['Confirmed', 96], ['Changed address', 22], ['Cancelled', 20], ['No reply yet', 42]], key: ['Orders on hold', 42],
    funnel: [180, 174, 156, 138, 96],
  },
  {
    id: 'broadcast', tab: 'Broadcast', sent: [0, 240, 0, 0, 360, 0, 0], replies: [0, 14, 6, 2, 22, 11, 5], rate: META_RATES.marketing,
    outcomes: [['Clicked the button', 84], ['Replied', 60], ['Opted out', 12], ['No action', 444]], key: ['Button clicks', 84],
    funnel: [600, 571, 402, 84, 19],
  },
];
// funnel: people at each step. Clicked = tapped any button in the message.
export const FUNNEL = ['Sent', 'Delivered', 'Read', 'Clicked', 'Order'];
/** Meta charges for delivered messages only. */
export const delivered = (f) => f.funnel[1];
export const sum = (a) => a.reduce((x, y) => x + y, 0);
