import { useState, ChangeEvent, FormEvent } from 'react';

export interface AffiliateFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  website: string;
  audience: string;
  masteryProgram: string;
  whyAffiliate: string;
  message: string;
}

export interface FormErrors {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  website?: string;
  audience?: string;
  masteryProgram?: string;
  whyAffiliate?: string;
  message?: string;
}

export function useAffiliateForm() {
  const [formData, setFormData] = useState<AffiliateFormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    website: '',
    audience: '',
    masteryProgram: '',
    whyAffiliate: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateUrl = (url: string): boolean => {
    if (!url) return true;
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
      return true;
    } catch {
      return false;
    }
  };

  const validatePhoneNumber = (phone: string): boolean => {
    if (!phone.trim()) return true;
    if (!phone.trim().startsWith('+')) {
      return false;
    }
    const phoneRegex = /^\+[\d\s\-()]+$/;
    return phoneRegex.test(phone.trim());
  };

  const formatPhoneInput = (value: string): string => {
    return value.replace(/[^\d+\-()\s]/g, '');
  };

  const validateField = (name: keyof AffiliateFormData, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          return 'Full name is required';
        }
        if (value.trim().length < 2) {
          return 'Full name must be at least 2 characters';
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
        if (value.trim() && !validatePhoneNumber(value)) {
          return 'Phone number must start with +';
        }
        break;
      case 'website':
        if (!value.trim()) {
          return 'Website, Blog, or Social Media Links is required';
        }
        if (!validateUrl(value)) {
          return 'Please enter a valid URL';
        }
        break;
      case 'audience':
        if (!value.trim()) {
          return 'Please select an audience';
        }
        break;
      case 'masteryProgram':
        if (!value.trim()) {
          return 'This field is required';
        }
        break;
      case 'whyAffiliate':
        if (!value.trim()) {
          return 'This field is required';
        }
        break;
      case 'message':
        break;
    }
    return undefined;
  };

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    let processedValue = value;
    if (name === 'phoneNumber') {
      processedValue = formatPhoneInput(value);
    }
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
    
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
    const error = validateField(name as keyof AffiliateFormData, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleAudienceSelect = (value: string) => {
    setFormData(prev => ({ ...prev, audience: value }));
    if (errors.audience) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.audience;
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    Object.keys(formData).forEach((key) => {
      const fieldName = key as keyof AffiliateFormData;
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
        email: '',
        phoneNumber: '',
        website: '',
        audience: '',
        masteryProgram: '',
        whyAffiliate: '',
        message: '',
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
    handleAudienceSelect,
    handleSubmit,
  };
}

