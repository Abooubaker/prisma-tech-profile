import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

interface FeatureCardData {
  number: string;
  title: string;
  iconUrl: string;
  items: string[];
}

const FEATURE_CARDS: FeatureCardData[] = [
  {
    number: '01',
    title: 'Project Storyboard.',
    iconUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85',
    items: [
      'Visual shot sequencing with frame-accurate timing.',
      'Collaborative moodboards and lighting references.',
      'Instant animatic exports for pre-visualization.',
      'Versioned scene revisions across camera departments.',
    ],
  },
  {
    number: '02',
    title: 'Smart Critiques.',
    iconUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85',
    items: [
      'AI-assisted pacing, framing, and color balance analysis.',
      'Timecoded creative notes pinned directly onto frames.',
      'Seamless tool integrations with DaVinci, Premiere, and Nuke.',
    ],
  },
  {
    number: '03',
    title: 'Immersion Capsule.',
    iconUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85',
    items: [
      'Automatic notification silencing during deep edit sprints.',
      'Curated ambient soundscapes tuned for visual flow.',
      'Production schedule syncing across global studio timezones.',
    ],
  },
];

export function Features() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '-100px' });

  return (
    <section
      id="features"
      className="relative min-h-screen overflow-hidden bg-black px-4 py-16 md:px-6 md:py-24"
    >
      {/* Subtle Background Noise */}
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.15]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-center text-center md:mb-16">
          <WordsPullUpMultiStyle
            className="text-xl font-normal sm:text-2xl md:text-3xl lg:text-4xl"
            segments={[
              {
                text: 'Studio-grade workflows for visionary creators.',
                style: { color: '#E1E0CC' },
              },
            ]}
          />
          <WordsPullUpMultiStyle
            className="mt-1 text-xl font-normal sm:text-2xl md:text-3xl lg:text-4xl"
            segments={[
              {
                text: 'Built for pure vision. Powered by art.',
                className: 'text-gray-500',
              },
            ]}
          />
        </div>

        {/* 4-Column Feature Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-3 sm:gap-2 md:grid-cols-2 md:gap-1 lg:h-[480px] lg:grid-cols-4"
        >
          {/* Card 1: Full Video Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }
            }
            transition={{
              duration: 0.7,
              delay: 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-h-[340px] overflow-hidden rounded-2xl bg-[#212121] lg:min-h-0"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="relative z-10 flex h-full items-end p-6">
              <p
                className="text-xl font-normal tracking-tight sm:text-2xl"
                style={{ color: '#E1E0CC' }}
              >
                Your creative canvas.
              </p>
            </div>
          </motion.div>

          {/* Cards 2–4: Feature Cards */}
          {FEATURE_CARDS.map((card, idx) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.95 }
              }
              transition={{
                duration: 0.7,
                delay: (idx + 1) * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl bg-[#212121] p-6"
            >
              <div>
                <div className="mb-6 flex items-start justify-between">
                  <img
                    src={card.iconUrl}
                    alt={card.title}
                    className="h-10 w-10 rounded object-cover sm:h-12 sm:w-12"
                  />
                  <span className="text-xs font-medium text-gray-500">
                    ({card.number})
                  </span>
                </div>

                <h3
                  className="mb-5 text-xl font-normal tracking-tight sm:text-2xl"
                  style={{ color: '#E1E0CC' }}
                >
                  {card.title}
                </h3>

                <ul className="space-y-3">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-xs leading-relaxed text-gray-400 sm:text-sm">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="#questionnaire"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-primary transition-colors hover:text-[#E1E0CC] sm:text-sm"
                >
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
