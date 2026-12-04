import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Heart, Shield } from 'lucide-react';

interface Step {
  tag: string;
  title: string;
  description: string;
  image: string;
  accent: string;
  icon: any;
}

const STORY_STEPS: Step[] = [
  {
    tag: "Our Story",
    title: "PAMPERING PETS WITH PASSION & STYLE",
    description: "At Pet Aura, we believe grooming is more than just a haircut—it's a spa day for your best friend. Our certified pet stylists use premium, hypoallergenic shampoos and gentle handling techniques.",
    image: `${import.meta.env.BASE_URL}story-1.png`,
    accent: "from-[#FF6B6B] to-[#FF8E8E]",
    icon: Heart
  },
  {
    tag: "Our Services",
    title: "EXPERT CARE FOR EVERY BREED",
    description: "From bathing and trimming to complete grooming packages, we offer stress-free grooming services for all breeds and sizes based in Bengaluru.",
    image: `${import.meta.env.BASE_URL}story-2.png`,
    accent: "from-[#4ECDC4] to-[#45B7AF]",
    icon: Shield
  },
  {
    tag: "Our Promise",
    title: "CARE THAT GLOWS",
    description: "More than grooming—it's a loving experience that leaves your pet looking and feeling their absolute best, every single time.",
    image: `${import.meta.env.BASE_URL}story-3.png`,
    accent: "from-[#FFD93D] to-[#FFC93C]",
    icon: Sparkles
  }
];

// Utility: clamp a value to [0, 1]
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const StoryImage = ({ step, index, scrollYProgress }: { step: Step, index: number, scrollYProgress: MotionValue<number> }) => {
  const n = STORY_STEPS.length;
  const segStart = index / n;
  const segEnd = (index + 1) / n;

  // For the first item, fade in from 0; for the last, stay visible until 1.
  // All values clamped to [0, 1] for WAAPI compatibility.
  const fadeIn = clamp01(segStart - 0.15 / n);
  const fadeOut = clamp01(segEnd + 0.15 / n);

  const opacity = useTransform(
    scrollYProgress,
    index === 0
      ? [0, segStart, segEnd, fadeOut]
      : index === n - 1
        ? [fadeIn, segStart, segEnd, 1]
        : [fadeIn, segStart, segEnd, fadeOut],
    index === 0
      ? [1, 1, 1, 0]
      : index === n - 1
        ? [0, 1, 1, 1]
        : [0, 1, 1, 0]
  );

  const scale = useTransform(scrollYProgress, [segStart, segEnd], [1.1, 1]);
  const grayscaleVal = useTransform(scrollYProgress, [segStart, segEnd], [20, 0]);
  const filter = useTransform(grayscaleVal, (v) => `grayscale(${v}%)`);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black/40 z-10" />
      <motion.img
        style={{ scale, filter }}
        src={step.image}
        alt={step.title}
        className="w-full h-full object-cover"
      />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r ${step.accent} opacity-10 blur-[150px] rounded-full`} />
    </motion.div>
  );
};

const StoryContent = ({ step, index, scrollYProgress }: { step: Step, index: number, scrollYProgress: MotionValue<number> }) => {
  const n = STORY_STEPS.length;
  const segStart = index / n;
  const segEnd = (index + 1) / n;

  // Clamp fade margins to stay within [0, 1]
  const fadeInStart = clamp01(segStart - 0.05);
  const fadeOutEnd = clamp01(segEnd + 0.05);

  const y = useTransform(scrollYProgress, [segStart, segEnd], [100, -100]);
  const opacity = useTransform(scrollYProgress, [fadeInStart, segStart, segEnd, fadeOutEnd], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [fadeInStart, segStart, segEnd, fadeOutEnd], [0.8, 1, 1, 0.8]);

  return (
    <motion.div
      style={{ y, opacity, scale }}
      className="absolute inset-0 flex flex-col justify-center pointer-events-auto"
    >
      <div className="bg-black/40 backdrop-blur-3xl p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-4 mb-6 md:mb-8">
          <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl bg-gradient-to-br ${step.accent} flex items-center justify-center text-[#1A1A1A]`}>
            <step.icon size={24} />
          </div>
          <span className="text-xs md:text-sm font-black text-white uppercase tracking-[0.4em]">
            {step.tag}
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-[0.9] uppercase mb-6 italic tracking-tighter">
          {step.title}
        </h2>

        <p className="text-lg md:text-xl text-white/70 leading-relaxed font-medium mb-8">
          {step.description}
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`inline-flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full bg-gradient-to-r ${step.accent} text-black font-black uppercase text-xs md:text-sm tracking-widest shadow-lg shadow-white/5 transition-all`}
        >
          View Services
        </motion.button>
      </div>
    </motion.div>
  );
};

const ProgressDot = ({ index, scrollYProgress }: { index: number, scrollYProgress: MotionValue<number> }) => {
  const n = STORY_STEPS.length;

  // All keyframes clamped to [0, 1] - this is the critical fix.
  const start = clamp01(index / n);
  const end = clamp01((index + 1) / n);

  const scale = useTransform(scrollYProgress, [start, end], [1, 2.5]);
  const opacity = useTransform(scrollYProgress, [start, end], [0.3, 1]);

  return (
    <div className="relative w-1.5 h-1.5 md:w-2 md:h-2">
      <div className="absolute inset-0 bg-white/20 rounded-full" />
      <motion.div 
        className="absolute inset-0 bg-white rounded-full"
        style={{ scale, opacity }}
      />
    </div>
  );
};

const StorytellingSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section 
      ref={containerRef} 
      id="story" 
      className="relative bg-[#0A0A0A] w-full"
      style={{ height: `${STORY_STEPS.length * 100}vh` }}
    >
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Images Layer */}
        {STORY_STEPS.map((step, index) => (
          <StoryImage key={index} step={step} index={index} scrollYProgress={scrollYProgress} />
        ))}

        {/* Global UI Layer */}
        <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
          {STORY_STEPS.map((_, index) => (
            <ProgressDot key={index} index={index} scrollYProgress={scrollYProgress} />
          ))}
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          <div className="h-full flex flex-col items-center justify-center px-6 md:px-12">
            <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="hidden lg:block h-1" />
              <div className="relative h-[450px] md:h-[600px] flex items-center">
                {STORY_STEPS.map((step, index) => (
                  <StoryContent key={index} step={step} index={index} scrollYProgress={scrollYProgress} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacing to allow scroll */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-40" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0A0A0A] to-transparent z-40" />
    </section>
  );
};

export default StorytellingSection;
