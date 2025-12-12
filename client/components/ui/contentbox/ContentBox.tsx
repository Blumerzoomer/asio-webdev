import * as React from "react";
import styles from "./styles/ContentBox.module.css";
import { cn } from "@/lib/utils";

export interface ContentBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  width?: string | number;
  height?: string | number;
  className?: string;
}

const ContentBox = React.forwardRef<HTMLDivElement, ContentBoxProps>(
  ({ children, width, height, className, style, ...props }, ref) => {
    const customStyle = {
      ...style,
      ...(width && { width: typeof width === 'number' ? `${width}px` : width }),
      ...(height && { height: typeof height === 'number' ? `${height}px` : height }),
    };

    return (
      <div
        ref={ref}
        className={cn(styles.box, className)}
        style={customStyle}
        {...props}
      >
        {children}
      </div>
    );
  }
);

ContentBox.displayName = "ContentBox";

export default ContentBox;
