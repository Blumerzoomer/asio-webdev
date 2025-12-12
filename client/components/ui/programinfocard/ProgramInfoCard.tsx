'use client';

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import styles from "./styles/ProgramInfoCard.module.css";

interface IProps {
  programName: string;
  buttonStyle: 'lightSpeed' | 'moneyMachine' | 'goViral' | 'showtime';
  program?: string;
}

const programSlugMap: Record<string, string> = {
  'Light Speed': 'light-speed',
  'Money Machine': 'money-machine',
  'Go Viral': 'go-viral',
  'Show time': 'show-time',
};

export default function ProgramInfoCard({ programName, buttonStyle, program }: IProps) {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;
  
  const buttonText = programName === "Light Speed" ? "Start Light Speed" : `Join ${programName}`;
  const showBundleButton = program === 'messaging-bundle' || program === 'full-growth-bundle' || program === 'mini-programs';
  
  const handleButtonClick = () => {
    const slug = programSlugMap[programName] || programName.toLowerCase().replace(/\s+/g, '-');
    router.push(`/${locale}/checkout/${slug}`);
  };

  const handleBundleButtonClick = () => {
    if (program) {
      router.push(`/${locale}/checkout/${program}`);
    }
  };

  return (
    <article className={`flex flex-col gap-5 h-full w-full ${styles.programCard}`}>
      <div className="flex flex-col">
        <div className="flex flex-col gap-1">
          <p className="font-bold text-[14.43px] leading-[21px] tracking-[0.7215px] uppercase text-black">
            One-Time Payment
          </p>
          {program === 'mini-programs' ? (
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-[37.1045px] leading-[41px] text-[#0F172A]">
                $500
              </span>
              <span 
                style={{
                  color: '#000',
                  fontFamily: '"SF Pro"',
                  fontSize: '14.43px',
                  fontStyle: 'normal',
                  fontWeight: 700,
                  lineHeight: '20.614px',
                  letterSpacing: '0.721px',
                  textTransform: 'uppercase'
                }}
              >
                /Per
              </span>
            </div>
          ) : (
            <span className="font-bold text-[37.1045px] leading-[41px] text-[#0F172A]">
              $7,999
            </span>
          )}
        </div>
        <div>
          {/* icon */}
        </div>
      </div>
      <div>
        {showBundleButton ? (
          <button
            onClick={handleBundleButtonClick}
            className="flex items-center justify-center gap-2 transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
            style={{
              color: '#FFF',
              fontSize: '18px',
              fontStyle: 'normal',
              fontWeight: 700,
              lineHeight: '32.382px',
              paddingTop: '14px',
              paddingBottom: '14px',
              paddingLeft: '10px',
              paddingRight: '10px',
              borderRadius: '200px',
              background: 'linear-gradient(90deg, rgba(185, 215, 255, 0.55) 0%, rgba(160, 210, 200, 0.45) 40%, rgba(180, 225, 185, 0.45) 75%, rgba(240, 255, 245, 0.40) 100%)',
              boxShadow: '0 35px 60px rgba(180, 200, 255, 0.28), 0 50px 80px rgba(150, 240, 200, 0.22), 0 4px 12px rgba(0, 0, 0, 0.08), inset 0 20px 40px rgba(255, 255, 255, 0.18), inset 0 -10px 25px rgba(255, 255, 255, 0.08)'
            }}
          >
            LIGHTSPEED + MONEY MACHINE
            <ArrowRight size={20} className="text-white" />
          </button>
        ) : (
          <button 
            onClick={handleButtonClick}
            className={`${styles.ctaButton} ${styles[buttonStyle]} transition-all duration-300 hover:opacity-90 active:scale-[0.98]`}
          >
            {buttonText}
            <Image src="/images/icons/arrow.svg" alt="arrow" width={13} height={12} />
          </button>
        )}
      </div>
      <ul className={styles.featuresList}>
        {program === 'mini-programs' || program === 'messaging-bundle' || program === 'full-growth-bundle' ? (
          <>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>All Future Updates</span>
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Secure SSL Payment</span>
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Lifetime Access to Content</span>
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Wining ADs & Funnels Ready to Use</span>
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Includes EVERYTHING from all 3 products</span>
            </li>
          </>
        ) : (
          <>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Lifetime Access to Content</span>
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Wining ADs & Funnels Ready to Use</span>
            </li>
            <li className="flex items-center gap-2">
              <Image src="/images/icons/checkicon.svg" alt="check" width={14} height={14} />
              <span>Secure SSL Payment</span>
            </li>
          </>
        )}
      </ul>

      <article className={styles.guaranteeCard}>
        <div>
          <Image src="/images/icons/safety.svg" alt="safety" width={80} height={80} />
        </div>
        <div>
          <h4 className="font-bold text-[14.4295px] leading-[21px] text-[#0F172A]">
            14-Day Results Guarantee
          </h4>
          <p className="font-normal text-[12.3682px] leading-[16px] text-black">
            If you implement what you learn and don't see results within 14 days, you'll get a full refund
          </p>
        </div>
      </article>
    </article>
  );
}

