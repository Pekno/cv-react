import React, { ReactNode, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProfileData } from '@hooks/useProfileData';
import { ExperiencesData } from '@components/sections/Experiences/Experiences.types';
import classes from './RichText.module.css';

const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Inline translated text: company names from the experiences link to their card,
 * and `**text**` gets the brand gradient (the same as the hero's role highlight).
 */
const RichText = ({ text }: { text: string }): React.JSX.Element => {
  const { data } = useProfileData();

  const nodes = useMemo(() => {
    const experiences =
      (data.sections.find((s) => s.sectionName === 'experiences')?.data as ExperiencesData | undefined)?.experiences ?? [];
    // Reversed so a company with several cards links to its first (most recent) one
    const companyMap = new Map([...experiences].reverse().map((exp) => [exp.companyName, exp.id]));
    const tokens = ['\\*\\*[^*]+\\*\\*', ...Array.from(companyMap.keys(), escapeRegExp)];
    const regex = new RegExp(`(${tokens.join('|')})`, 'g');

    return text.split(regex).map((part, i): ReactNode => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return <strong key={i} className={classes.highlight}>{part.slice(2, -2)}</strong>;
      }
      const id = companyMap.get(part);
      return id ? (
        <Link key={i} to={`#work-${id}`} className={classes.companyLink}>
          {part}
        </Link>
      ) : (
        part
      );
    });
  }, [text, data.sections]);

  return <>{nodes}</>;
};

export default RichText;
