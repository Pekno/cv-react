import React from 'react';
import { m, type HTMLMotionProps, type Variants } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const;

type DivProps = HTMLMotionProps<'div'>;

/** Fades and lifts its content in the first time it scrolls into view. */
export const Reveal = ({ delay = 0, ...props }: DivProps & { delay?: number }): React.JSX.Element => (
  <m.div
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT}
    variants={revealVariants}
    transition={{ delay }}
    {...props}
  />
);

/** Container whose RevealItem children enter one after another. */
export const RevealGroup = ({ stagger = 0.08, ...props }: DivProps & { stagger?: number }): React.JSX.Element => (
  <m.div
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT}
    variants={{ visible: { transition: { staggerChildren: stagger } } }}
    {...props}
  />
);

export const RevealItem = (props: DivProps): React.JSX.Element => (
  <m.div variants={revealVariants} {...props} />
);
