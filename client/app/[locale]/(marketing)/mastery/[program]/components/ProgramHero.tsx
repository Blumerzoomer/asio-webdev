import Image from "next/image";
import styles from "../styles/ProgramPage.module.css";

interface ProgramHeroProps {
  product: any;
  program: string;
  translations: any;
}

export default function ProgramHero({ product, program, translations }: ProgramHeroProps) {
  return (
    <section 
      className={`${styles.innerSection} ${program === 'money-machine' ? styles.moneyMachineSection : program === 'messaging-bundle' || program === 'full-growth-bundle' || program === 'mini-programs' ? styles.bundleSection : ''}`}
      style={{ 
        background: product.badge.sectionBgColor,
        boxShadow: product.badge.sectionBoxShadow
      }}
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
                {program === 'messaging-bundle' ? (
                  <>BUNDLE: <span style={{ color: '#2563EB' }}>LIGHTSPEED</span> + <span style={{ color: '#16A34A' }}>MONEY MACHINE</span></>
                ) : program === 'full-growth-bundle' ? (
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
                {product.title}
              </div>
            </>
          )}
        </div>

        {program === 'mini-programs' ? (
          <h1 className="font-bold text-[45px] text-[#000]" style={{ fontFamily: '"SF Pro"', fontWeight: 700, lineHeight: 'normal' }}>
            {product.heading.line1} {product.heading.line2}
          </h1>
        ) : program === 'messaging-bundle' ? (
          <>
            <h1 className="font-bold text-[45px] leading-[60px] text-[#0F172A]">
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
              {product.heading.line3 && (
                <>
                  <br />
                  {product.heading.line3}
                </>
              )}
            </h1>
            {product.heading.subtitle && (
              <p className="text-[18px] leading-[29px] text-black mt-2">
                {product.heading.subtitle}
              </p>
            )}
          </>
        ) : program === 'full-growth-bundle' ? (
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
            {product.heading.subtitle && (
              <p className="text-[18px] leading-[29px] text-black mt-2">
                {product.heading.subtitle}
              </p>
            )}
          </>
        ) : (
          <h1 className="font-bold text-[60px] leading-[60px] text-[#0F172A]">
            {product.heading.line1} {product.heading.line2} <span className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED] text-transparent bg-clip-text"> {product.heading.highlight}</span>
          </h1>
        )}
        {program !== 'messaging-bundle' && program !== 'full-growth-bundle' && (
          <p className="text-[18px] leading-[29px] text-black">
            {product.description}
          </p>
        )}
        {program !== 'mini-programs' && (
          <ul className={`${styles.featuresList} ${program === 'full-growth-bundle' ? styles.featuresListFullGrowth : ''}`}>
            {program === 'messaging-bundle' ? (
              <>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.hours}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.hoursOfContent}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.messengerFunnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    Ready Massager<br />Funnels
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.whatsappFunnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    Ready Whatsapp<br />funnels
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.levelText}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.level}
                  </p>
                </li>
              </>
            ) : program === 'full-growth-bundle' ? (
              <>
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
                    {translations.mastery.program.hoursOfContent}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.funnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.readyFunnels}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.level}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.level}
                  </p>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.hours}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.hoursOfContent}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.funnels}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.readyFunnels}
                  </p>
                </li>
                <li>
                  <span className="font-bold text-[24px] leading-8 text-[#0F172A]">
                    {product.metrics.level}
                  </span>
                  <p className="font-normal text-[14px] leading-5 text-black">
                    {translations.mastery.program.level}
                  </p>
                </li>
              </>
            )}
          </ul>
        )}
      </div>  
    </section>
  );
}

