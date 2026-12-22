import React from 'react';
import { IconArrowUpRight } from '@tabler/icons-react';
import Section from '@components/common/Section/Section';
import SpotlightCard from '@components/common/Spotlight/SpotlightCard';
import { RevealGroup, RevealItem } from '@components/common/Motion/Reveal';
import { TechPillGroup } from '@components/common/TechPill/TechPill';
import RichText from '@components/common/RichText/RichText';
import { useLanguage } from '@hooks/useLanguage';
import { createRegisteredSection } from '@decorators/section.decorator';
import { TranslationKey } from '@app-types/translations.types';
import { initiativeKey, InitiativesProps } from './Initiatives.types';
import classes from './Initiatives.module.css';

const InitiativesSectionComponent = ({ data }: InitiativesProps): React.JSX.Element => {
  const { t, currentLanguage } = useLanguage();
  const intro = t('sections.initiatives.intro' as TranslationKey, { defaultValue: '' });

  return (
    <Section id="initiatives" title={t('menu.initiatives')} lead={intro ? <RichText text={intro} /> : undefined}>
      <RevealGroup className={classes.grid} stagger={0.07}>
        {data.items.map((item) => {
          const kind = t(initiativeKey(item.id, 'kind'), { defaultValue: '' });
          const meta = [kind, item.year].filter(Boolean).join(' · ');
          // A per-language image falls back to the first one listed
          const image =
            typeof item.image === 'string' ? item.image : item.image && (item.image[currentLanguage] ?? Object.values(item.image)[0]);

          return (
            <RevealItem key={item.id} className={image ? classes.wide : undefined}>
              <SpotlightCard className={classes.card} data-media={image ? true : undefined}>
                {image && <img src={image} alt="" className={classes.media} loading="lazy" draggable={false} />}
                <div className={classes.body}>
                  {meta && <span className={classes.meta}>{meta}</span>}
                  <h3 className={classes.title}>{t(initiativeKey(item.id, 'title'))}</h3>
                  <p className={classes.desc}>{t(initiativeKey(item.id, 'desc'))}</p>
                  {item.technologies && item.technologies.length > 0 && (
                    <TechPillGroup items={item.technologies} className={classes.tech} />
                  )}
                  {item.links && item.links.length > 0 && (
                    <div className={classes.links}>
                      {item.links.map((link) => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={classes.link}>
                          {t(`sections.initiatives.actions.${link.labelKey}` as TranslationKey, { defaultValue: link.labelKey })}
                          <IconArrowUpRight size={16} stroke={2} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
};

const Initiatives = createRegisteredSection<InitiativesProps>('initiatives', InitiativesSectionComponent);
export default Initiatives;
