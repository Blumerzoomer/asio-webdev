import { useMemo } from "react";
import styles from "../styles/GuidePageContent.module.css";

export function useGuideContentRenderer(content: string) {
  return useMemo(() => {
    const paragraphs = content.split('\n\n').filter(p => p.trim());
    const elements: React.ReactElement[] = [];
    let i = 0;
    
    while (i < paragraphs.length) {
      const paragraph = paragraphs[i].trim();
      const lines = paragraph.split('\n').map(l => l.trim()).filter(l => l);
      
      const isHeading = paragraph.endsWith('?') || 
        (paragraph.length < 100 && 
         !paragraph.includes('. ') && 
         !paragraph.startsWith('•') && 
         !paragraph.match(/^\d+\./) &&
         paragraph.split(' ').length < 15);
      
      if (isHeading) {
        elements.push(
          <h2 key={i} className={styles.heading}>
            {paragraph}
          </h2>
        );
        i++;
        continue;
      }
      
      const numberedLines = lines.filter(line => /^\d+\.\s/.test(line));
      if (numberedLines.length > 0) {
        const listItems = numberedLines.map(line => line.replace(/^\d+\.\s*/, ''));
        
        elements.push(
          <ol key={`ol-${i}`} className={`${styles.content} ${styles.orderedList}`}>
            {listItems.map((item, itemIndex) => (
              <li key={itemIndex} className={styles.listItem}>
                {item}
              </li>
            ))}
          </ol>
        );
        
        const nonNumberedLines = lines.filter(line => !/^\d+\.\s/.test(line));
        if (nonNumberedLines.length > 0) {
          nonNumberedLines.forEach((line, lineIndex) => {
            if (line.includes('ManyChat.')) {
              const parts = line.split(/(ManyChat\.)/);
              elements.push(
                <p key={`${i}-${lineIndex}`} className={`${styles.content} ${styles.paragraph}`}>
                  {parts.map((part, partIndex) => {
                    if (part === 'ManyChat.') {
                      return <span key={partIndex} className={styles.highlight}>{part}</span>;
                    }
                    return <span key={partIndex}>{part}</span>;
                  })}
                </p>
              );
            } else {
              elements.push(
                <p key={`${i}-${lineIndex}`} className={`${styles.content} ${styles.paragraph}`}>
                  {line}
                </p>
              );
            }
          });
        }
        i++;
        continue;
      }
      
      const bulletLines = lines.filter(line => line.startsWith('•'));
      if (bulletLines.length > 0) {
        const listItems = bulletLines.map(line => line.replace(/^•\s*/, ''));
        
        elements.push(
          <ul key={`ul-${i}`} className={`${styles.content} ${styles.list}`}>
            {listItems.map((item, itemIndex) => (
              <li key={itemIndex} className={styles.listItem}>
                {item}
              </li>
            ))}
          </ul>
        );
        
        const nonBulletLines = lines.filter(line => !line.startsWith('•'));
        if (nonBulletLines.length > 0) {
          nonBulletLines.forEach((line, lineIndex) => {
            if (line.includes('ManyChat.')) {
              const parts = line.split(/(ManyChat\.)/);
              elements.push(
                <p key={`${i}-${lineIndex}`} className={`${styles.content} ${styles.paragraph}`}>
                  {parts.map((part, partIndex) => {
                    if (part === 'ManyChat.') {
                      return <span key={partIndex} className={styles.highlight}>{part}</span>;
                    }
                    return <span key={partIndex}>{part}</span>;
                  })}
                </p>
              );
            } else {
              elements.push(
                <p key={`${i}-${lineIndex}`} className={`${styles.content} ${styles.paragraph}`}>
                  {line}
                </p>
              );
            }
          });
        }
        i++;
        continue;
      }
      
      if (paragraph.includes('ManyChat.')) {
        const parts = paragraph.split(/(ManyChat\.)/);
        elements.push(
          <p key={i} className={`${styles.content} ${styles.paragraph}`}>
            {parts.map((part, partIndex) => {
              if (part === 'ManyChat.') {
                return <span key={partIndex} className={styles.highlight}>{part}</span>;
              }
              return <span key={partIndex}>{part}</span>;
            })}
          </p>
        );
        i++;
        continue;
      }
      
      elements.push(
        <p key={i} className={`${styles.content} ${styles.paragraph}`}>
          {paragraph}
        </p>
      );
      i++;
    }
    
    return elements;
  }, [content]);
}

