import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface WordsPullUpProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  showAsterisk?: boolean;
}

export function WordsPullUp({
  text,
  className = '',
  style,
  showAsterisk = false,
}: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(' ');

  return (
    <div ref={ref} className={`flex flex-wrap ${className}`} style={style}>
      {words.map((word, index) => {
        const isLastWord = index === words.length - 1;
        const hasTrailingA = isLastWord && showAsterisk && word.endsWith('a');

        return (
          <motion.span
            key={`${word}-${index}`}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block mr-[0.2em] last:mr-0"
          >
            {hasTrailingA ? (
              <>
                {word.slice(0, -1)}
                <span className="relative inline-block">
                  a
                  <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] leading-none">
                    *
                  </span>
                </span>
              </>
            ) : (
              word
            )}
          </motion.span>
        );
      })}
    </div>
  );
}
