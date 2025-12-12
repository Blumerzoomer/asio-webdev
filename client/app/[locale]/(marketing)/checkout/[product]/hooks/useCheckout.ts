import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getProductBySlug, type Product } from '@/constants/products';

interface FormData {
  email: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export function useCheckout() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  useEffect(() => {
    const productSlug = params.product as string;
    const foundProduct = getProductBySlug(productSlug);
    
    if (!foundProduct) {
      const locale = params.locale as string;
      router.push(`/${locale}/mastery`);
      return;
    }
    
    setProduct(foundProduct);
    setLoading(false);
  }, [params.product, params.locale, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitting(false);
  };

  const updateCardData = (cardData: { cardNumber: string; expiryDate: string; cvv: string }) => {
    setFormData(prev => ({
      ...prev,
      cardNumber: cardData.cardNumber,
      expiryDate: cardData.expiryDate,
      cvv: cardData.cvv,
    }));
  };

  const productSlug = params.product as string;

  return {
    product,
    loading,
    submitting,
    formData,
    productSlug,
    handleInputChange,
    handleSubmit,
    updateCardData,
  };
}

