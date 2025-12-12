import * as React from "react";
import { cn } from "@/lib/utils";

export interface BaseInputProps {
  label?: string | React.ReactNode;
  labelClassName?: string;
  id?: string;
  className?: string;
  children: React.ReactElement;
}

const BaseInput = React.forwardRef<HTMLDivElement, BaseInputProps>(
  ({ label, labelClassName, id, className, children, ...props }, ref) => {
    // Default wrapper styles
    const defaultWrapperStyles = [
      "bg-[#FFF]",
      "border-[0.896px]",
      "border-[#E5E7EB]",
      "rounded-[10.75px]",
      "px-4",
      "py-3",
      "flex",
      "items-center",
      "gap-2",
      "w-full",
      "text-[#111827]",
      'font-["SF Pro"]',
      "text-[14.333px]",
      "font-medium",
      "leading-[21.5px]",
    ];

    const childrenProps = children.props as Record<string, unknown> & { id?: string };
    const inputId = id || childrenProps.id;

    const clonedChildren = React.cloneElement(children, {
      ...(childrenProps as Record<string, unknown>),
      id: inputId,
    } as React.HTMLAttributes<HTMLElement>);

    const wrapperDiv = (
      <div 
        {...props} 
        ref={ref} 
        className={cn(defaultWrapperStyles, className)}
      >
        {clonedChildren}
      </div>
    );

    if (label) {
      return (
        <>
          <label
            htmlFor={inputId}
            className={cn("block text-[12px] font-bold leading-[16px] text-[#000] uppercase mb-[2px]", labelClassName)}
            style={{ fontFamily: '"SF Pro"' }}
          >
            {label}
          </label>
          {wrapperDiv}
        </>
      );
    }

    return wrapperDiv;
  }
);

BaseInput.displayName = "BaseInput";

export { BaseInput };

