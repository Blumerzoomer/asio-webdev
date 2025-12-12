import Image from "next/image";
import { getProductBySlug } from "@/constants/products";
import ProgramInfoCard from "@/components/ui/programinfocard/ProgramInfoCard";
import styles from "../styles/ProgramPage.module.css";

interface ProgramImagesProps {
  product: any;
  program: string;
}

export default function ProgramImages({ product, program }: ProgramImagesProps) {
  return (
    <section className={`${styles.imagesSection} ${
      program === 'light-speed' ? styles.lightSpeedImageSection :
      program === 'money-machine' ? styles.moneyMachineImageSection :
      program === 'go-viral' ? styles.goViralImageSection :
      program === 'chat-pro' || program === 'show-time' ? styles.showtimeImageSection :
      program === 'messaging-bundle' ? styles.messagingBundleImageSection :
      program === 'full-growth-bundle' ? styles.fullGrowthBundleImageSection :
      program === 'mini-programs' || program === 'bundle' ? styles.miniProgramsImageSection : ''
    }`}>
      {product.bundleIcons && product.bundleIcons.length > 0 ? (
        <div className={`${styles.bundleIconsContainer} ${styles[`bundleIcons${product.bundleIcons.length}`]}`}>
          {product.bundleIcons.map((bundleIcon: any, index: number) => {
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
      ) : program === 'mini-programs' ? (
        <Image 
          src={product.paymentImage.src} 
          alt={product.paymentImage.alt}
          width={product.paymentImage.width}
          height={product.paymentImage.height}
        />
      ) : (
        <div className={
          program === 'light-speed' ? styles.imageContainer :
          program === 'money-machine' ? styles.moneyMachineImageContainer :
          program === 'go-viral' ? styles.goViralImageContainer :
          program === 'chat-pro' || program === 'show-time' ? styles.showtimeImageContainer :
          styles.imageContainer
        }>
          <Image 
            src={product.paymentImage.src} 
            alt={product.paymentImage.alt}
            width={product.paymentImage.width}
            height={product.paymentImage.height}
          />
        </div>
      )}
      <div className={styles.infoDiv}>
        <ProgramInfoCard 
          programName={product.title} 
          buttonStyle={product.buttonStyle}
          program={program}
        />
      </div>
    </section>
  );
}

