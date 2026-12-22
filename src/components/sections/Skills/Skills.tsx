import React, { useMemo } from 'react';
import {
  IconBriefcase,
  IconTarget,
  IconBrain,
  IconCheck,
  IconClipboardCheck,
  IconUsers,
  IconRefresh,
} from '@tabler/icons-react';
import { useLanguage } from '@hooks/useLanguage';
import { TechItem, TechPillGroup } from '@components/common/TechPill/TechPill';
import Section from '@components/common/Section/Section';
import SpotlightCard from '@components/common/Spotlight/SpotlightCard';
import { Reveal, RevealGroup, RevealItem } from '@components/common/Motion/Reveal';
import { createRegisteredSection } from '@decorators/section.decorator';
import {
  SkillsProps,
  qualityKey,
  chipKey,
  categoryKey,
  competencyTitleKey,
  competencyDescKey,
} from './Skills.types';
import classes from './Skills.module.css';

const TABLER_ICON_MAP: Record<string, React.ComponentType<{ size?: number; stroke?: number }>> = {
  IconBriefcase,
  IconTarget,
  IconBrain,
  IconClipboardCheck,
  IconUsers,
  IconRefresh,
};

/** Endless strip of every technology; the list is rendered twice so the loop is seamless. */
const TechMarquee = ({ items }: { items: TechItem[] }): React.JSX.Element => (
  <div className={classes.marquee} aria-hidden>
    <div className={classes.marqueeTrack}>
      <TechPillGroup items={items} className={classes.marqueeGroup} />
      <TechPillGroup items={items} className={classes.marqueeGroup} />
    </div>
  </div>
);

const SkillsSectionComponent = ({ data }: SkillsProps): React.JSX.Element => {
  const { t } = useLanguage();
  const mainSkills = data.mainSkills ?? [];
  const competencies = data.competencies ?? [];

  const allTech = useMemo(() => {
    const seen = new Set<string>();
    return data.categories.flatMap((c) => c.items).filter((i) => !seen.has(i.name) && seen.add(i.name));
  }, [data.categories]);

  return (
    <Section id="skills" title={t('menu.skills')}>
      <TechMarquee items={allTech} />

      {mainSkills.length > 0 && (
        <RevealGroup className={classes.strengths}>
          {mainSkills.map((skill) => {
            const Icon = TABLER_ICON_MAP[skill.icon] ?? IconBriefcase;
            return (
              <RevealItem key={skill.id}>
                <SpotlightCard className={classes.strengthCard}>
                  <span className={classes.strengthIcon}>
                    <Icon size={20} stroke={1.8} />
                  </span>
                  <h3 className={classes.strengthTitle}>{t(qualityKey(skill.id, 'title'))}</h3>
                  <p className={classes.strengthDesc}>{t(qualityKey(skill.id, 'desc'))}</p>
                  {skill.badges.length > 0 && (
                    <ul className={classes.tags}>
                      {skill.badges.map((badge) => (
                        <li key={badge}>{t(chipKey(skill.id, badge))}</li>
                      ))}
                    </ul>
                  )}
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      )}

      <div className={classes.bottom} data-single={competencies.length === 0 || undefined}>
        <Reveal id="skills-libraries" className={classes.panel}>
          <h3 className={classes.panelTitle}>{t('sections.skills.functional.libraries')}</h3>
          <dl className={classes.categories}>
            {data.categories.map((category) => (
              <div key={category.id} className={classes.categoryRow}>
                <dt className={classes.categoryName}>{t(categoryKey(category.id))}</dt>
                <dd>
                  <TechPillGroup items={category.items} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {competencies.length > 0 && (
          <Reveal className={classes.panel} delay={0.1}>
            <h3 className={classes.panelTitle}>{t('sections.skills.functional.keyCompetencies.title')}</h3>
            <ul className={classes.competencies}>
              {competencies.map((c) => (
                <li key={c.id} className={classes.competency}>
                  <span className={classes.check}>
                    <IconCheck size={14} stroke={2.5} />
                  </span>
                  <div>
                    <p className={classes.competencyTitle}>{t(competencyTitleKey(c.id))}</p>
                    <p className={classes.competencyDesc}>{t(competencyDescKey(c.id))}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </Section>
  );
};

const Skills = createRegisteredSection<SkillsProps>('skills', SkillsSectionComponent);
export default Skills;
