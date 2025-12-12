export type PaymentMethodId = 'mercado-pago' | 'paypal' | 'bank' | 'oxxo' | 'crypto';

export interface PaymentMethodIcon {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PaymentMethod {
  id: PaymentMethodId;
  label: string;
  icon: PaymentMethodIcon;
  hasMultipleIcons?: boolean;
  icons?: PaymentMethodIcon[];
}

export interface PaymentButtonProps {
  method: PaymentMethod;
  isSelected: boolean;
  onClick: () => void;
  className?: string;
}

