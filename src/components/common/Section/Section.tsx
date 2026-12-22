import React from 'react';
import { Container } from '@mantine/core';
import { Reveal } from '@components/common/Motion/Reveal';
import classes from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  /** Optional one-line lead under the title. */
  lead?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, lead, children, className }) => (
  <section id={id} className={className ? `${classes.section} ${className}` : classes.section}>
    <Container size="lg">
      {title && (
        <Reveal className={classes.heading}>
          <span className={classes.eyebrow} aria-hidden />
          <h2 className={classes.title}>{title}</h2>
          {lead && <p className={classes.lead}>{lead}</p>}
        </Reveal>
      )}
      {children}
    </Container>
  </section>
);

export default Section;
