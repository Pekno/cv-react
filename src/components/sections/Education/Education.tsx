import React from 'react';
import { m } from 'motion/react';
import { IconSchool, IconLanguage, IconInfoCircle } from '@tabler/icons-react';
import Section from '@components/common/Section/Section';
import { Reveal, RevealGroup, RevealItem } from '@components/common/Motion/Reveal';
import { useLanguage } from '@hooks/useLanguage';
import { createRegisteredSection } from '@decorators/section.decorator';
import { EducationProps, historyKey, languageKey } from './Education.types';
import classes from './Education.module.css';

const EducationSectionComponent = ({ data }: EducationProps): React.JSX.Element => {
  const { t } = useLanguage();

  return (
    <Section id="education" title={t('menu.education')}>
      <div className={classes.columns}>
        <div>
          <h3 className={classes.columnTitle}>
            <IconSchool size={18} stroke={1.8} />
            {t('sections.education.studies.title')}
          </h3>
          <RevealGroup className={classes.studies}>
            {data.history.map((item, index) => {
              const description = t(historyKey(index, 'description'));
              return (
                <RevealItem key={index} className={classes.study}>
                  <span className={classes.year}>{item.year}</span>
                  <div>
                    <p className={classes.studyTitle}>{t(historyKey(index, 'name'))}</p>
                    <p className={classes.institution}>{t(historyKey(index, 'location'))}</p>
                    {description && <p className={classes.description}>{description}</p>}
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>

        <Reveal className={classes.languagesPanel} delay={0.1}>
          <h3 className={classes.columnTitle}>
            <IconLanguage size={18} stroke={1.8} />
            {t('sections.education.languages.title')}
          </h3>
          <ul className={classes.languages}>
            {data.languages.map((lang) => {
              const name = t(languageKey(lang.id, 'type'));
              const mastery = t(languageKey(lang.id, 'mastery'));
              return (
                <li key={lang.id} className={classes.language}>
                  <div className={classes.languageRow}>
                    <span className={classes.languageName}>{name}</span>
                    <span className={classes.level}>{lang.level ?? `${lang.value}%`}</span>
                  </div>
                  {mastery && <p className={classes.mastery}>{mastery}</p>}
                  {/* In-view trigger sits on the bar: the fill starts at scaleX(0), i.e. zero width */}
                  <m.div
                    className={classes.bar}
                    role="meter"
                    aria-label={name}
                    aria-valuenow={lang.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    initial="empty"
                    whileInView="filled"
                    viewport={{ once: true }}
                  >
                    <m.span
                      className={classes.barFill}
                      variants={{ empty: { scaleX: 0 }, filled: { scaleX: lang.value / 100 } }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    />
                  </m.div>
                </li>
              );
            })}
          </ul>
          <p className={classes.cefr}>
            <IconInfoCircle size={14} />
            {t('sections.education.languages.cefrInfo')}
          </p>
        </Reveal>
      </div>
    </Section>
  );
};

const Education = createRegisteredSection<EducationProps>('education', EducationSectionComponent);
export default Education;
