import React from 'react';
import styles from './styles/GradientButton.module.css';
import { cn } from '@/lib/utils';

export interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'hero' | 'submit' | 'cta';
  className?: string;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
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

