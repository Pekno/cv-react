import React from 'react';
import classes from './SpotlightCard.module.css';

type SpotlightCardProps = React.HTMLAttributes<HTMLDivElement>;

// Pointer position goes into CSS vars; the glow itself is pure CSS (see module).
const trackPointer = (e: React.PointerEvent<HTMLDivElement>): void => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

/** Surface card with a glow and border highlight that follow the cursor. */
const SpotlightCard = ({ className, onPointerMove, ...props }: SpotlightCardProps): React.JSX.Element => (
  <div
    className={className ? `${classes.card} ${className}` : classes.card}
    onPointerMove={(e) => {
      trackPointer(e);
      onPointerMove?.(e);
    }}
    {...props}
  />
);

export default SpotlightCard;
