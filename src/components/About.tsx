import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

const ABOUT_PARAGRAPH =
  'Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.';

interface AnimatedLetterProps {
  char: string;
  index: number;
  totalChars: number;
  scrollYProgress: MotionValue<number>;
}

function AnimatedLetter({
  char,
  index,
  totalChars,
  scrollYProgress,
}: AnimatedLetterProps) {
  const charProgress = index / totalChars;
  const opacity = useTransform(
    scrollYProgress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1]
  );

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}

export function About() {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = ABOUT_PARAGRAPH.split('');

  return (
    <section id="about" className="bg-black px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl rounded-2xl bg-[#101010] px-6 py-16 text-center sm:px-10 sm:py-24 md:rounded-[2rem] md:px-16 md:py-32">
        <p className="mb-6 text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs">
          Visual arts
        </p>

        <h2 className="mx-auto max-w-3xl text-3xl leading-[0.95] sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'I am Marcus Chen,',
                className: 'font-normal',
                style: { color: '#E1E0CC' },
              },
              {
                text: 'a self-taught director.',
                className: 'italic font-serif font-normal',
                style: { color: '#E1E0CC' },
              },
              {
                text: 'I have skills in color grading, visual effects, and narrative design.',
                className: 'font-normal',
                style: { color: '#E1E0CC' },
              },
            ]}
          />
        </h2>

        <p
          ref={paragraphRef}
          className="mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-[#DEDBC8] sm:mt-14 sm:text-sm md:text-base"
        >
          {characters.map((char, index) => (
            <AnimatedLetter
              key={index}
              char={char}
              index={index}
              totalChars={characters.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
