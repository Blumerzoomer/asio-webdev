'use client';

import { useState, useRef } from 'react';
import { CreditCard } from 'lucide-react';
import { FaCcVisa, FaCcMastercard, FaCcAmex } from 'react-icons/fa';

type CardType = 'visa' | 'mastercard' | 'amex' | null;

interface CardFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

interface ValidationState {
  cardNumber: 'idle' | 'error' | 'success';
  expiryDate: 'idle' | 'error' | 'success';
  cvv: 'idle' | 'error' | 'success';
}

interface ErrorMessages {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

interface SmartCardFormProps {
  onCardDataChange?: (data: CardFormData) => void;
  className?: string;
}

const CARD_ICONS = {
  visa: FaCcVisa,
  mastercard: FaCcMastercard,
  amex: FaCcAmex,
};

export function SmartCardForm({ onCardDataChange, className = '' }: SmartCardFormProps) {
  const [formData, setFormData] = useState<CardFormData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [cardType, setCardType] = useState<CardType>(null);
  const [validation, setValidation] = useState<ValidationState>({
    cardNumber: 'idle',
    expiryDate: 'idle',
    cvv: 'idle',
  });

  const [errors, setErrors] = useState<ErrorMessages>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const cardNumberRef = useRef<HTMLInputElement>(null);
  const expiryDateRef = useRef<HTMLInputElement>(null);
  const cvvRef = useRef<HTMLInputElement>(null);

  const detectCardType = (number: string): CardType => {
    const cleaned = number.replace(/\s/g, '');
    
    if (cleaned.startsWith('4')) return 'visa';
    if (cleaned.startsWith('5')) return 'mastercard';
    if (cleaned.startsWith('34') || cleaned.startsWith('37')) return 'amex';
    
    return null;
  };

  const formatCardNumber = (value: string): string => {
    const cleaned = value.replace(/\s/g, '').replace(/\D/g, '');
    const cardType = detectCardType(cleaned);
    
    let maxLength = 16;
    if (cardType === 'amex') maxLength = 15;
    
    const limited = cleaned.slice(0, maxLength);
    
    if (cardType === 'amex') {
      if (limited.length <= 4) return limited;
      if (limited.length <= 10) {
        return `${limited.slice(0, 4)} ${limited.slice(4)}`;
      }
      return `${limited.slice(0, 4)} ${limited.slice(4, 10)} ${limited.slice(10, 15)}`;
    }
    
    return limited.replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
  };

  const formatExpiryDate = (value: string): string => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);
    
    if (cleaned.length === 0) return '';
    if (cleaned.length <= 2) return cleaned;
    
    return `${cleaned.slice(0, 2)} / ${cleaned.slice(2, 4)}`;
  };

  const validateCardNumber = (value: string): { isValid: boolean; error: string } => {
    const cleaned = value.replace(/\s/g, '');
    const detectedType = detectCardType(cleaned);
    
    if (cleaned.length === 0) {
      return { isValid: false, error: '' };
    }
    
    if (!detectedType) {
      return { isValid: false, error: 'Invalid card type' };
    }
    
    const expectedLength = detectedType === 'amex' ? 15 : 16;
    
    if (cleaned.length < expectedLength) {
      return { isValid: false, error: `Card number should be ${expectedLength} digits` };
    }
    
    if (cleaned.length > expectedLength) {
      return { isValid: false, error: 'Card number is too long' };
    }
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i]);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    if (sum % 10 !== 0) {
      return { isValid: false, error: 'Invalid card number' };
    }
    
    return { isValid: true, error: '' };
  };

  const validateExpiryDate = (value: string): { isValid: boolean; error: string } => {
    const cleaned = value.replace(/\s/g, '').replace(/\//g, '');
    
    if (cleaned.length === 0) {
      return { isValid: false, error: '' };
    }
    
    if (cleaned.length < 4) {
      return { isValid: false, error: 'Please enter MM / YY' };
    }
    
    const month = parseInt(cleaned.slice(0, 2));
    const year = parseInt(cleaned.slice(2, 4));
    
    if (month < 1 || month > 12) {
      return { isValid: false, error: 'Invalid month (must be 01-12)' };
    }
    
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return { isValid: false, error: 'Card has expired' };
    }
    
    return { isValid: true, error: '' };
  };

  const validateCVV = (value: string, cardType: CardType): { isValid: boolean; error: string } => {
    const cleaned = value.replace(/\D/g, '');
    
    if (cleaned.length === 0) {
      return { isValid: false, error: '' };
    }
    
    const expectedLength = cardType === 'amex' ? 4 : 3;
    
    if (cleaned.length < expectedLength) {
      return { isValid: false, error: `CVC should be ${expectedLength} digits` };
    }
    
    if (cleaned.length > expectedLength) {
      return { isValid: false, error: `CVC should be ${expectedLength} digits` };
    }
    
    return { isValid: true, error: '' };
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    const detectedType = detectCardType(formatted);
    
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
    setCardType(detectedType);
    
    const validationResult = validateCardNumber(formatted);
    setValidation(prev => ({
      ...prev,
      cardNumber: formatted.length === 0 ? 'idle' : validationResult.isValid ? 'success' : 'error',
    }));
    setErrors(prev => ({ ...prev, cardNumber: validationResult.error }));
    
    const cleaned = formatted.replace(/\s/g, '');
    const expectedLength = detectedType === 'amex' ? 15 : 16;
    
    if (cleaned.length === expectedLength && validationResult.isValid && expiryDateRef.current) {
      setTimeout(() => expiryDateRef.current?.focus(), 100);
    }
    
    onCardDataChange?.({ ...formData, cardNumber: formatted });
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    
    setFormData(prev => ({ ...prev, expiryDate: formatted }));
    
    const validationResult = validateExpiryDate(formatted);
    setValidation(prev => ({
      ...prev,
      expiryDate: formatted.length === 0 ? 'idle' : validationResult.isValid ? 'success' : 'error',
    }));
    setErrors(prev => ({ ...prev, expiryDate: validationResult.error }));
    
    const cleaned = formatted.replace(/\s/g, '').replace(/\//g, '');
    if (cleaned.length === 4 && validationResult.isValid && cvvRef.current) {
      setTimeout(() => cvvRef.current?.focus(), 100);
    }
    
    onCardDataChange?.({ ...formData, expiryDate: formatted });
  };

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '');
    const maxLength = cardType === 'amex' ? 4 : 3;
    const limited = cleaned.slice(0, maxLength);
    
    setFormData(prev => ({ ...prev, cvv: limited }));
    
    const validationResult = validateCVV(limited, cardType);
    setValidation(prev => ({
      ...prev,
      cvv: limited.length === 0 ? 'idle' : validationResult.isValid ? 'success' : 'error',
    }));
    setErrors(prev => ({ ...prev, cvv: validationResult.error }));
    
    onCardDataChange?.({ ...formData, cvv: limited });
  };

  const getBorderClass = (field: keyof ValidationState): string => {
    const state = validation[field];
    if (state === 'error') return 'border-red-500';
    if (state === 'success') return 'border-green-500';
    return 'border-[#F1F5F9]';
  };

  const getInputWrapperClass = (field: keyof ValidationState): string => {
    const baseClass = 'bg-[#F8FAFC] border-2 rounded-[12px] px-4 py-3 flex items-center gap-2 w-full transition-all duration-200';
    const borderClass = getBorderClass(field);
    return `${baseClass} ${borderClass}`;
  };

  return (
    <div className={className}>
      <div className="mb-4">
        <label htmlFor="cardNumber" className="block text-[12px] font-bold leading-[16px] text-[#000] uppercase mb-2" style={{ fontFamily: '"SF Pro"' }}>
          Card Information
        </label>
        <div className={getInputWrapperClass('cardNumber')}>
          <CreditCard size={20} className="text-gray-400 flex-shrink-0" />
          <input
            ref={cardNumberRef}
            type="text"
            id="cardNumber"
            value={formData.cardNumber}
            onChange={handleCardNumberChange}
            className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 flex-1"
            placeholder={cardType === 'amex' ? '0000 000000 00000' : '0000 0000 0000 0000'}
            maxLength={cardType === 'amex' ? 17 : 19}
          />
          {cardType && CARD_ICONS[cardType] && (
            <div className="flex-shrink-0">
              {(() => {
                const IconComponent = CARD_ICONS[cardType];
                return <IconComponent size={20} className="text-gray-700" />;
              })()}
            </div>
          )}
        </div>
        {errors.cardNumber && (
          <p className="mt-1 text-xs text-red-500 animate-in fade-in slide-in-from-top-1 duration-200">
            {errors.cardNumber}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className={getInputWrapperClass('expiryDate')}>
            <input
              ref={expiryDateRef}
              type="text"
              id="expiryDate"
              value={formData.expiryDate}
              onChange={handleExpiryDateChange}
              className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              placeholder="MM / YY"
              maxLength={7}
            />
          </div>
          {errors.expiryDate && (
            <p className="mt-1 text-xs text-red-500 animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.expiryDate}
            </p>
          )}
        </div>

        <div>
          <div className={getInputWrapperClass('cvv')}>
            <input
              ref={cvvRef}
              type="text"
              id="cvv"
              value={formData.cvv}
              onChange={handleCVVChange}
              className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
              placeholder={cardType === 'amex' ? '0000' : '000'}
              maxLength={cardType === 'amex' ? 4 : 3}
            />
          </div>
          {errors.cvv && (
            <p className="mt-1 text-xs text-red-500 animate-in fade-in slide-in-from-top-1 duration-200">
              {errors.cvv}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

