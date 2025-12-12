import React from 'react';
import styles from './styles/SectionHeader.module.css';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  titleStyle?: React.CSSProperties;
  descriptionStyle?: React.CSSProperties;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  className,
  titleClassName,
  descriptionClassName,
  titleStyle,
  descriptionStyle,
}) => {
  return (
    <hgroup className={cn(styles.sectionHeader, className)}>
      <h4 
        className={cn(styles.sectionTitle, titleClassName)}
        style={titleStyle}
      >
        {title}
      </h4>
      {description && (
        <p 
          className={cn(styles.sectionDescription, descriptionClassName)}
          style={descriptionStyle}
        >
          {description}
        </p>
      )}
    </hgroup>
  );
};

