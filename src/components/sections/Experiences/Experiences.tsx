import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, m, useScroll, useSpring } from 'motion/react';
import { IconBuilding, IconChevronDown, IconWorld } from '@tabler/icons-react';
import Section from '@components/common/Section/Section';
import SpotlightCard from '@components/common/Spotlight/SpotlightCard';
import { Reveal } from '@components/common/Motion/Reveal';
import { type TechItem, TechPillGroup } from '@components/common/TechPill/TechPill';
import { useLanguage } from '@hooks/useLanguage';
import { createRegisteredSection } from '@decorators/section.decorator';
import { TranslationKey } from '@app-types/translations.types';
import {
  contextKey,
  experienceKey,
  ExperienceItem,
  ExperiencesProps,
} from './Experiences.types';
import classes from './Experiences.module.css';

/** Tech chips shown on a collapsed card; the rest become "+N". */
const COLLAPSED_TECH = 5;

const monthsBetween = (start: Date, end: Date): number =>
  (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;

/** "2 yrs 4 mos" / "2 ans 4 mois" via Intl, so plurals are right in every language. */
function formatDuration(months: number, lang: string): string {
  const unit = (value: number, u: 'year' | 'month'): string =>
    new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: 'long' }).format(value);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && unit(years, 'year'), rest && unit(rest, 'month')].filter(Boolean).join(' ');
}

/** The data groups technologies per bullet; the card shows each tech once. */
const uniqueTech = (groups: TechItem[][]): TechItem[] => {
  const seen = new Set<string>();
  return groups.flat().filter((tech) => !seen.has(tech.name) && seen.add(tech.name));
};

const WORK_MODES = {
  remote: { icon: IconWorld, label: 'Remote' },
  onsite: { icon: IconBuilding, label: 'On site' },
};

interface CardProps {
  exp: ExperienceItem;
  expanded: boolean;
  /** Open without the height animation (deep link): a smooth scroll is cancelled while the card grows. */
  instant: boolean;
  /** Earlier role at the same company as the card above: shown by its dates, without repeating the logo. */
  continued: boolean;
  onToggle: () => void;
}

const ExperienceCard = ({ exp, expanded, instant, continued, onToggle }: CardProps): React.JSX.Element => {
  const { t, currentLanguage } = useLanguage();
  const isCurrent = !exp.endDate || !!exp.isCurrent;
  const dateFormat = new Intl.DateTimeFormat(currentLanguage, { month: 'short', year: 'numeric' });
  const start = dateFormat.format(exp.startDate);
  const end = isCurrent ? t('global.present' as TranslationKey) : dateFormat.format(exp.endDate!);
  const duration = formatDuration(monthsBetween(exp.startDate, exp.endDate ?? new Date()), currentLanguage);

  const bullets = exp.contexts.map((_, i) => t(contextKey(exp.id, i)));
  const highlights = t(experienceKey(exp.id, 'highlights'), { returnObjects: true, defaultValue: [] }) as unknown;
  const stack = uniqueTech(exp.technologies);
  const hiddenTech = expanded ? 0 : Math.max(0, stack.length - COLLAPSED_TECH);
  const detailsId = `work-${exp.id}-details`;
  const workMode = exp.workMode && WORK_MODES[exp.workMode];

  // Logos are mostly wide wordmarks: shown big in the date column on desktop, in the card header on mobile.
  const logo = (placement: string | undefined): React.JSX.Element => (
    <span className={`${classes.logo} ${placement ?? ''}`} data-initial={exp.companyName.charAt(0)}>
      <img
        src={exp.companyLogo}
        alt={exp.companyName}
        loading="lazy"
        onError={(e) => e.currentTarget.parentElement?.setAttribute('data-missing', '')}
      />
    </span>
  );

  return (
    <li id={`work-${exp.id}`} className={classes.entry} data-continued={continued || undefined}>
      <div className={classes.meta}>
        {!continued && logo(classes.metaLogo)}
        <span className={classes.dates}>
          {start} — {end}
        </span>
        <span className={classes.duration}>{duration}</span>
      </div>

      <span className={classes.node} data-current={isCurrent || undefined} aria-hidden />

      <Reveal className={classes.cardWrap}>
        <SpotlightCard className={classes.card}>
          <header className={classes.cardHeader} onClick={onToggle}>
            {!continued && logo(classes.headerLogo)}
            <div>
              <h3 className={classes.jobTitle}>{t(experienceKey(exp.id, 'jobTitle'))}</h3>
              <span className={classes.company}>
                {t(experienceKey(exp.id, 'companyName'), { defaultValue: exp.companyName })}
                {isCurrent && <span className={classes.currentBadge}>{t('global.present' as TranslationKey)}</span>}
                {workMode && (
                  <span className={classes.modeBadge}>
                    <workMode.icon size={12} stroke={1.8} aria-hidden />
                    {t(`sections.experiences.workModes.${exp.workMode}` as TranslationKey, { defaultValue: workMode.label })}
                  </span>
                )}
              </span>
              {/* Dates repeat here for small screens, where the left column is hidden */}
              <span className={classes.inlineDates}>
                {start} — {end} · {duration}
              </span>
            </div>
          </header>

          {/* Headline wins stay visible when collapsed: they're what a skimming reader looks for */}
          {Array.isArray(highlights) && highlights.length > 0 && (
            <ul className={classes.highlights}>
              {(highlights as string[]).map((h) => (
                <li key={h} className={classes.highlight}>
                  {h}
                </li>
              ))}
            </ul>
          )}

          <AnimatePresence initial={false}>
            {expanded && (
              <m.div
                id={detailsId}
                className={classes.details}
                initial={instant ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ul className={classes.bullets}>
                  {bullets.map((text, i) => (
                    <li key={i} className={classes.bullet}>
                      {text}
                    </li>
                  ))}
                </ul>
              </m.div>
            )}
          </AnimatePresence>

          {stack.length > 0 && (
            <div className={classes.stack}>
              <TechPillGroup items={hiddenTech ? stack.slice(0, COLLAPSED_TECH) : stack} />
              {hiddenTech > 0 && <span className={classes.moreTech}>+{hiddenTech}</span>}
            </div>
          )}

          {bullets.length > 0 && (
            <button
              type="button"
              className={classes.toggle}
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={detailsId}
            >
              {expanded
                ? t('sections.experiences.showLess' as TranslationKey, { defaultValue: 'Show less' })
                : t('sections.experiences.showMore' as TranslationKey, { defaultValue: 'Show more' })}
              <IconChevronDown size={14} stroke={2} className={classes.toggleIcon} />
            </button>
          )}
        </SpotlightCard>
      </Reveal>
    </li>
  );
};

const ExperiencesSectionComponent = ({ data }: ExperiencesProps): React.JSX.Element => {
  const { t } = useLanguage();
  const location = useLocation();
  const experiences = useMemo(
    () => [...data.experiences].sort((a, b) => b.startDate.getTime() - a.startDate.getTime()),
    [data.experiences],
  );
  // Only the most recent job starts open; the rest stay compact until asked for
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(experiences.slice(0, 1).map((e) => e.id)));
  const [jumpTo, setJumpTo] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Rail fills as the list scrolls past the middle of the screen
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] });
  const railProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Deep link from About (#work-<id>): open that card at once, then scroll once it has its full height.
  // location.key changes on every click, so the same company link works twice in a row.
  useEffect(() => {
    if (!location.hash.startsWith('#work-')) return;
    const id = location.hash.slice('#work-'.length);
    setExpanded((prev) => new Set(prev).add(id));
    setJumpTo(id);
  }, [location.hash, location.key]);

  useEffect(() => {
    if (!jumpTo) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(`work-${jumpTo}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setJumpTo(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [jumpTo]);

  const toggle = (id: string): void =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <Section id="experiences" title={t('menu.experiences')}>
      <div ref={listRef} className={classes.timeline}>
        <span className={classes.rail} aria-hidden>
          <m.span className={classes.railFill} style={{ scaleY: railProgress }} />
        </span>
        <ol className={classes.list}>
          {experiences.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              expanded={expanded.has(exp.id)}
              instant={jumpTo === exp.id}
              continued={experiences[i - 1]?.companyName === exp.companyName}
              onToggle={() => toggle(exp.id)}
            />
          ))}
        </ol>
      </div>
    </Section>
  );
};

const Experiences = createRegisteredSection<ExperiencesProps>('experiences', ExperiencesSectionComponent);
export default Experiences;
