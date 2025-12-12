import { PaymentMethod } from '../interfaces/checkout.types';

export const PAYMENT_BUTTON_STYLES = {
  selected: {
    background: 'rgba(239,246,255,0.5)',
    borderColor: '#DBEAFE',
  },
  default: {
    borderColor: 'gray',
  },
} as const;

export const TEXT_STYLES = {
  button: 'font-bold text-[14px] leading-[20px] text-[#374151]',
  fontFamily: { fontFamily: 'SF Pro' as const },
} as const;

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'mercado-pago',
    label: 'Mercado Pago',
    icon: { src: '/images/payment-methods/mercado-pago.svg', alt: 'Mercado Pago', width: 20, height: 16 },
  },
  {
    id: 'paypal',
    label: 'PayPal',
    icon: { src: '/images/payment-methods/paypal.svg', alt: 'PayPal', width: 14, height: 18 },
  },
  {
    id: 'bank',
    label: 'Bank Transfer',
    icon: { src: '/images/payment-methods/bank.svg', alt: 'Bank Transfer', width: 18, height: 24 },
  },
  {
    id: 'oxxo',
    label: 'Cash',
    icon: { src: '/images/payment-methods/oxxo-cash.svg', alt: 'OXXO Cash', width: 33, height: 9 },
  },
  {
    id: 'crypto',
    label: 'Pay with Crypto (ETH / BTC)',
    hasMultipleIcons: true,
    icons: [
      { src: '/images/payment-methods/eth.svg', alt: 'Ethereum', width: 20, height: 20 },
      { src: '/images/payment-methods/btc.svg', alt: 'Bitcoin', width: 20, height: 20 },
    ],
    icon: { src: '', alt: '', width: 0, height: 0 },
  },
];

