import { useState, ChangeEvent, FormEvent } from 'react';

export interface PartnerFormData {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  website: string;
  partnershipType: 'technology' | 'agency';
  shortMessage: string;
}

export interface FormErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  phoneNumber?: string;
  website?: string;
  partnershipType?: string;
  shortMessage?: string;
  [key: string]: string | undefined;
}

export function usePartnerForm() {
  const [formData, setFormData] = useState<PartnerFormData>({
    fullName: '',
    companyName: '',
    email: '',
    phoneNumber: '',
    website: '',
    partnershipType: 'technology',
    shortMessage: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  };

  const validateUrl = (url: string): boolean => {
    if (!url) return true; // Optional field
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const validateField = (name: keyof PartnerFormData, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          return 'Full name is required';
        }
        if (value.trim().length < 2) {
          return 'Full name must be at least 2 characters';
        }
        break;
      case 'companyName':
        if (!value.trim()) {
          return 'Company name is required';
        }
        if (value.trim().length < 2) {
          return 'Company name must be at least 2 characters';
        }
        break;
      case 'email':
        if (!value.trim()) {
          return 'Email is required';
        }
        if (!validateEmail(value)) {
          return 'Please enter a valid email address';
        }
        break;
      case 'phoneNumber':
        if (!value.trim()) {
          return 'Phone number is required';
        }
        if (!validatePhone(value)) {
          return 'Please enter a valid phone number';
        }
        break;
      case 'website':
        if (value && !validateUrl(value)) {
          return 'Please enter a valid URL';
        }
        break;
      case 'shortMessage':
        if (value && value.length > 500) {
          return 'Message must be less than 500 characters';
        }
        break;
    }
    return undefined;
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const handleBlur = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const error = validateField(name as keyof PartnerFormData, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    Object.keys(formData).forEach((key) => {
      const fieldName = key as keyof PartnerFormData;
      const value = formData[fieldName];
      const error = validateField(fieldName, typeof value === 'string' ? value : '');
      if (error) {
        newErrors[fieldName] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phoneNumber: '',
        website: '',
        partnershipType: 'technology',
        shortMessage: '',
      });
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleInputChange,
    handleBlur,
    handleSubmit,
  };
}




