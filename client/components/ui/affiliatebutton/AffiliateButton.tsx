import React from 'react';
import styles from './styles/AffiliateButton.module.css';
import { cn } from '@/lib/utils';

export interface AffiliateButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'hero' | 'submit' | 'cta';
  className?: string;
}

export const AffiliateButton: React.FC<AffiliateButtonProps> = ({
  children,
  variant = 'cta',
  className,
  ...props
}) => {
  const variantClass = {
    hero: styles.heroButton,
    submit: styles.submitButton,
    cta: styles.ctaButton,
  }[variant];

  return (
    <button
      className={cn(variantClass, className)}
      {...props}
    >
      {children}
    </button>
  );
};




