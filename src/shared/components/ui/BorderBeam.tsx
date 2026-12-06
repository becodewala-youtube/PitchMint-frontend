import { CSSProperties } from 'react';
import { motion } from 'framer-motion';

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
  reverse?: boolean;
  initialOffset?: number;
}

/**
 * Magic UI BorderBeam powered by Framer Motion offsetDistance animation.
 */
export const BorderBeam = ({
  className = '',
  size = 180,
  duration = 10,
  borderWidth = 1.5,
  colorFrom = '#7c3aed',
  colorTo = '#38bdf8',
  delay = 0,
  reverse = false,
  initialOffset = 0,
}: BorderBeamProps) => {
  return (
    <div
      aria-hidden="true"
      style={
        {
          borderWidth: `${borderWidth}px`,
        } as CSSProperties
      }
      className="pointer-events-none absolute inset-0 rounded-[inherit] border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
    >
      <motion.div
        className={`absolute aspect-square ${className}`}
        style={{
          width: `${size}px`,
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
        }}
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay,
        }}
      />
    </div>
  );
};

export default BorderBeam;
