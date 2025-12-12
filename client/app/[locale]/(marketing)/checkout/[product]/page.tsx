'use client';

import Image from 'next/image';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { formatPrice, getProductBySlug } from '@/constants/products';
import { useCheckout } from './hooks/useCheckout';
import styles from './styles/CheckoutPage.module.css';
import { BaseInput } from '@/components/ui/baseinput';
import { PaymentMethodId, PaymentButtonProps } from './interfaces/checkout.types';
import { PAYMENT_BUTTON_STYLES, TEXT_STYLES, PAYMENT_METHODS } from './constants/checkout.constants';
import { SmartCardForm } from './components/SmartCardForm';
import { useParams } from 'next/navigation';
import { getTranslations, type Locale } from '@/lib/i18n';
import BenefitCard from '@/components/ui/benefitcard/BenefitCard';

function PaymentButton({ method, isSelected, onClick, className = '' }: PaymentButtonProps) {
  const baseClasses = 'flex items-center justify-center gap-2 pt-[13px] pb-[13px] rounded-[12px] transition-all';
  const selectedClasses = isSelected
    ? 'bg-[rgba(239,246,255,0.5)] border border-solid'
    : 'border border-solid border-gray';
  
  const buttonStyle = isSelected ? { borderColor: PAYMENT_BUTTON_STYLES.selected.borderColor } : {};

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${selectedClasses} ${className}`}
      style={buttonStyle}
    >
      {method.hasMultipleIcons && method.icons ? (
        <div className="flex items-center gap-2">
          {method.icons.map((icon, index) => (
            <Image key={index} src={icon.src} alt={icon.alt} width={icon.width} height={icon.height} />
          ))}
        </div>
      ) : (
        <Image src={method.icon.src} alt={method.icon.alt} width={method.icon.width} height={method.icon.height} />
      )}
      <div className={TEXT_STYLES.button} style={TEXT_STYLES.fontFamily}>
        {method.label}
      </div>
    </button>
  );
}

export default function CheckoutPage() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethodId | null>(null);
  const params = useParams();
  const locale = params.locale as Locale;
  const t = getTranslations(locale);
  const {
    product,
    loading,
    submitting,
    formData,
    productSlug,
    handleInputChange,
    handleSubmit,
    updateCardData,
  } = useCheckout();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#BE98FF]"></div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const getImageContainerClass = () => {
    switch (productSlug) {
      case 'light-speed':
        return styles.imageContainer;
      case 'money-machine':
        return styles.moneyMachineImageContainer;
      case 'go-viral':
        return styles.goViralImageContainer;
      case 'chat-pro':
      case 'show-time':
        return styles.showtimeImageContainer;
      default:
        return styles.imageContainer;
    }
  };

  return (
    <div className="w-full flex flex-col mt-[44px] mb-[100px]">
      <div className="flex flex-col justify-between lg:flex-row gap-5 lg:gap-0">
        <section 
          className='max-w-[630px] w-full lg:w-auto'
        >
        <div 
          className={styles.innerDiv}
          style={{
            background: product.badge.innerBgGradient,
            border: product.badge.innerBorder
          }}
        >
          <div 
            className={styles.badge}
            style={{
              background: product.badge.badgeBackground,
              borderRadius: product.badge.badgeBorderRadius || '0'
            }}
          >
            {product.badge.isBundle && product.badge.bundleIcons ? (
              <>
                <div className="flex items-center gap-2">
                  {product.badge.bundleIcons.map((bundleIcon: any, index: number) => (
                    <div key={index}>
                      <Image 
                        src={bundleIcon.icon} 
                        alt="" 
                        width={bundleIcon.iconWidth} 
                        height={bundleIcon.iconHeight}
                      />
                    </div>
                  ))}
                </div>
                <div 
                  className={styles.badgeText}
                  style={{ 
                    color: '#000',
                    fontFamily: '"SF Pro"',
                    fontSize: '12px',
                    fontWeight: 700,
                    lineHeight: '16px',
                    letterSpacing: '0.6px',
                    textTransform: 'uppercase'
                  }}
                >
                  {productSlug === 'messaging-bundle' ? (
                    <>BUNDLE: <span style={{ color: '#2563EB' }}>LIGHTSPEED</span> + <span style={{ color: '#16A34A' }}>MONEY MACHINE</span></>
                  ) : productSlug === 'full-growth-bundle' ? (
                    <>FULL GROWTH BUNDLE! <span style={{ color: '#FF01A0' }}>GO VIRAL</span> + <span style={{ color: '#2563EB' }}>LIGHTSPEED</span> + <span style={{ color: '#16A34A' }}>MONEY MACHINE</span></>
                  ) : (
                    product.title.toUpperCase()
                  )}
                </div>
              </>
            ) : (
              <>
                <div>
                  <Image 
                    src={product.badge.icon} 
                    alt={product.title} 
                    width={product.badge.iconWidth} 
                    height={product.badge.iconHeight}
                  />
                </div>
                <div 
                  className={styles.badgeText}
                  style={{ color: product.badge.badgeTextColor }}
                >
                  {product.title.toUpperCase()} MASTERY
                </div>
              </>
            )}
          </div>

          {productSlug === 'mini-programs' ? (
            <>
              <h1 className="font-bold text-[60px] leading-[60px] text-[#0F172A]">
                ChatGPT Advanced
              </h1>
              <p className="max-w-[480px] text-[18px] leading-[29px] text-black mb-6">
                Master AI-powered marketing & sales prompts.
              </p>
              <div className="mb-6">
                <h3 
                  className="mb-4"
                  style={{
                    color: '#000',
                    fontFamily: '"SF Pro"',
                    fontSize: '12px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '16px',
                    letterSpacing: '0.6px',
                    textTransform: 'uppercase'
                  }}
                >
                  WHAT YOU'LL LEARN:
                </h3>
                <ul className="flex flex-col gap-3 list-none pl-0">
                  <li className="flex items-start gap-3">
                    <div 
                      className="rounded-full flex-shrink-0 mt-2"
                      style={{
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#3B82F6'
                      }}
                    ></div>
                    <span 
                      style={{
                        color: '#000',
                        fontFamily: '"SF Pro"',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '21px'
                      }}
                    >
                      High-impact prompts for marketing, sales, and funnels
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div 
                      className="rounded-full flex-shrink-0 mt-2"
                      style={{
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#3B82F6'
                      }}
                    ></div>
                    <span 
                      style={{
                        color: '#000',
                        fontFamily: '"SF Pro"',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '21px'
                      }}
                    >
                      Writing copies, messages, and conversion scripts
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div 
                      className="rounded-full flex-shrink-0 mt-2"
                      style={{
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#3B82F6'
                      }}
                    ></div>
                    <span 
                      style={{
                        color: '#000',
                        fontFamily: '"SF Pro"',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '21px'
                      }}
                    >
                      Strategies to generate full campaigns with AI
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div 
                      className="rounded-full flex-shrink-0 mt-2"
                      style={{
                        width: '8px',
                        height: '8px',
                        backgroundColor: '#3B82F6'
                      }}
                    ></div>
                    <span 
                      style={{
                        color: '#000',
                        fontFamily: '"SF Pro"',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: 400,
                        lineHeight: '21px'
                      }}
                    >
                      Exercise: Create an entire campaign using ChatGPT
                    </span>
                  </li>
                </ul>
              </div>
            </>
          ) : productSlug === 'messaging-bundle' ? (
            <>
              <h1 className="font-bold text-[48px] leading-[60px] text-[#0F172A]">
                {product.heading.line1}{' '}
                <span 
                  style={{
                    background: 'linear-gradient(90deg, #C084FC 26.92%, #A855F7 50%, #7C3AED 84.13%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {product.heading.line2}
                </span>
                {(product.heading as any).line3 && (
                  <>
                    {' '}{(product.heading as any).line3}
                  </>
                )}
              </h1>
              <p className="max-w-[480px] text-[18px] leading-[29px] text-black">
                {product.longDescription || product.description}
              </p>
              <ul className={styles.featuresList}>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.hours}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.hoursOfContent}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {(product.metrics as any).messengerFunnels || product.metrics.funnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    Ready Massager<br />Funnels
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {(product.metrics as any).whatsappFunnels || product.metrics.funnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    Ready Whatsapp<br />funnels
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {(product.metrics as any).levelText || product.metrics.level}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.level}
                  </p>
                </li>
              </ul>
            </>
          ) : productSlug === 'full-growth-bundle' ? (
            <>
              <h1 className="font-bold text-[48px] leading-[60px] text-[#0F172A]">
                Unlock all three{' '}
                <span 
                  style={{
                    background: 'linear-gradient(90deg, rgba(192, 132, 252, 1) 0%, rgba(168, 85, 247, 1) 50%, rgba(124, 58, 237, 1) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  client-acquisition systems
                </span>
                {' '}— Instagram, WhatsApp & Messenger.
              </h1>
              <p className="max-w-[480px] text-[18px] leading-[29px] text-black">
                {product.heading.subtitle || product.longDescription || product.description}
              </p>
              <ul className={`${styles.featuresList} ${styles.featuresListFullGrowth}`}>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {(product.metrics as any).systems || '3 Systems'}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    Instagram + WhatsApp + Messenger
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.hours}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.hoursOfContent}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.funnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.readyFunnels}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.level}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.level}
                  </p>
                </li>
              </ul>
            </>
          ) : (
            <>
              <h1 className="font-bold text-[60px] leading-[60px] text-[#0F172A]">
                {product.heading.line1} {product.heading.line2} <span className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-transparent bg-clip-text"> {product.heading.highlight}</span>
              </h1>
              <p className="max-w-[480px] text-[18px] leading-[29px] text-black">
                {product.longDescription || product.description}
              </p>
              <ul className={styles.featuresList}>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.hours}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.hoursOfContent}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.funnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.readyFunnels}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.level}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {t.checkout.level}
                  </p>
                </li>
              </ul>
            </>
          )}

          {product.bundleIcons && product.bundleIcons.length > 0 ? (
            <div className={`${styles.bundleIconsContainer} ${styles[`bundleIcons${product.bundleIcons.length}`]} ${productSlug === 'messaging-bundle' ? styles.bundleIconsMessaging : ''}`}>
              {product.bundleIcons.map((bundleIcon, index) => {
                const bundleProduct = getProductBySlug(bundleIcon.programSlug);
                if (!bundleProduct) return null;
                
                const containerClass = 
                  bundleIcon.programSlug === 'light-speed' ? styles.imageContainer :
                  bundleIcon.programSlug === 'money-machine' ? styles.moneyMachineImageContainer :
                  bundleIcon.programSlug === 'go-viral' ? styles.goViralImageContainer :
                  bundleIcon.programSlug === 'chat-pro' || bundleIcon.programSlug === 'show-time' ? styles.showtimeImageContainer :
                  styles.imageContainer;
                
                return (
                  <div key={index} className={containerClass}>
                    <Image 
                      src={bundleProduct.paymentImage.src} 
                      alt={bundleProduct.paymentImage.alt}
                      width={bundleProduct.paymentImage.width}
                      height={bundleProduct.paymentImage.height}
                    />
                  </div>
                );
              })}
            </div>
          ) : productSlug === 'mini-programs' ? (
            <Image 
              src={product.paymentImage.src} 
              alt={product.paymentImage.alt}
              width={product.paymentImage.width}
              height={product.paymentImage.height}
            />
          ) : (
            <div className={getImageContainerClass()}>
              <Image 
                src={product.paymentImage.src} 
                alt={product.paymentImage.alt}
                width={product.paymentImage.width}
                height={product.paymentImage.height}
              />
            </div>
          )}
        </div>  
        </section>
        <section className='w-full lg:w-auto rounded-[24px] bg-[#FFF] p-8' style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
        <article className='pb-[13px]'>
            <div>
                <p className="font-bold text-[12px] leading-[16px] tracking-[1.8px] uppercase text-black"
                >{t.checkout.oneTimePayment}</p>
                <strong className="font-extrabold text-[48px] leading-[48px] text-[#0F172A]"
                >{formatPrice(product.price)}</strong>
            </div>
        </article>
        <article className='flex flex-row justify-between items-center border-t pt-[20px] pb-[20px]'>
            <div className="flex items-center gap-2">
                <Image src="/images/icons/checkicon-checkout.svg" alt={t.checkout.lifetimeAccess} width={20} height={20}></Image>
                <p>{t.checkout.lifetimeAccess}</p>
            </div>
            <div className="flex items-center gap-2">
                <Image src="/images/icons/support-checkout.svg" alt={t.checkout.support247} width={20} height={20}></Image>
                <p>{t.checkout.support247}</p>
            </div>
        </article>
        <article>
            <form className="w-full space-y-6" onSubmit={handleSubmit}>
                <BaseInput 
                    id="email" 
                    label={t.checkout.emailAddress}
                >
                    <div className="flex items-center gap-2 w-full">
                        <Mail size={20} className="text-gray-400" />
                        <input 
                            type="email" 
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400" 
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                </BaseInput>

                <SmartCardForm
                    onCardDataChange={updateCardData}
                />
                <div className='mt-4'>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="relative w-full h-[52px] rounded-[10px] overflow-hidden
                        bg-gradient-to-r from-[#7F5AF0] to-[#6246EA]
                        shadow-[0px_18px_28px_rgba(220,180,255,0.25)]
                        font-bold text-[16px] leading-[24px] text-white
                        flex items-center justify-center gap-2
                        before:content-[''] before:absolute before:bottom-0 before:left-0 
                        before:w-full before:h-[4px] before:bg-[#4C2BC7]
                        disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? t.checkout.processing : `${t.checkout.pay} ${formatPrice(product.price)}`}
                        <Lock size={18} />
                    </button>
                </div>
            </form>
        </article>
        <article className="mt-[23px] w-full min-h-[74px] bg-[#F9FAFB] border border-[#F3F4F6] rounded-[12px] p-3 sm:p-4 flex flex-col items-center justify-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
                <Image 
                    src="/images/checkout/safe-checkout.svg" 
                    alt="Safe Checkout" 
                    width={16} 
                    height={16}
                    className="w-3 h-3 sm:w-4 sm:h-4"
                />
                <p className="font-extrabold text-[8px] sm:text-[10px] leading-[12px] sm:leading-[15px] tracking-[0.8px] sm:tracking-[1px] uppercase text-[#111827] whitespace-nowrap"
                >{t.checkout.guaranteedSafeCheckout}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full">
                <div className="flex items-center gap-1 sm:gap-2">
                    <p className="font-bold italic text-[14px] sm:text-[18px] leading-[20px] sm:leading-[28px] text-[#334155] whitespace-nowrap"
                    >Stripe</p>
                </div>
                <div className="flex items-center gap-1 sm:gap-2 bg-white border border-[#E5E7EB] rounded-[4px] px-1.5 sm:px-2 py-0.5 sm:py-1">
                    <Image 
                        src="/images/icons/safety.svg" 
                        alt="SSL Secure" 
                        width={16} 
                        height={16}
                        className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                    />
                    <p className="font-semibold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#4B5563] whitespace-nowrap"
                    >SSL Secure</p>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                    <Image 
                        src="/images/checkout/dss.svg" 
                        alt="PCI DSS" 
                        width={16} 
                        height={16}
                        className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                    />
                    <p className="font-semibold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#4B5563] whitespace-nowrap">PCI DSS</p>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                    <Image 
                        src="/images/checkout/verified.svg" 
                        alt="Verified" 
                        width={16} 
                        height={16}
                        className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                    />
                    <p className="font-semibold text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#4B5563] whitespace-nowrap">Verified</p>
                </div>
            </div>
        </article>
        <article className='mt-[22px]'>
            <div className='mb-[12px]'>
                <h4 className="font-bold text-[12px] leading-[16px] text-center tracking-[0.3px] uppercase text-black"
                >{t.checkout.orPayWith}</h4>
            </div>
            <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                    {PAYMENT_METHODS.slice(0, 2).map((method) => (
                        <PaymentButton
                            key={method.id}
                            method={method}
                            isSelected={selectedPaymentMethod === method.id}
                            onClick={() => setSelectedPaymentMethod(method.id)}
                            className="w-[213px]"
                        />
                    ))}
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                    {PAYMENT_METHODS.slice(2, 4).map((method) => (
                        <PaymentButton
                            key={method.id}
                            method={method}
                            isSelected={selectedPaymentMethod === method.id}
                            onClick={() => setSelectedPaymentMethod(method.id)}
                            className="w-[213px]"
                        />
                    ))}
                </div>
                
                <PaymentButton
                    method={PAYMENT_METHODS[4]}
                    isSelected={selectedPaymentMethod === 'crypto'}
                    onClick={() => setSelectedPaymentMethod('crypto')}
                    className="w-full"
                />
            </div>
        </article>
        </section>
      </div>
    </div>
  );
}
