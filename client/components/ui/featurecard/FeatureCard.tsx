import * as React from "react";
import styles from "./styles/FeatureCard.module.css";
import { cn } from "@/lib/utils";

export interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(styles.card, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

FeatureCard.displayName = "FeatureCard";

export default FeatureCard;

