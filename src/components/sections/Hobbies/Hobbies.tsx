import React, { useState, useCallback } from 'react';
import { m } from 'motion/react';
import { RevealGroup, revealVariants } from '@components/common/Motion/Reveal';
import { useLanguage } from '@hooks/useLanguage';
import Lightbox from '@components/common/Lightbox/Lightbox';
import Section from '@components/common/Section/Section';
import classes from './Hobbies.module.css';
import { HobbiesProps, HobbyItem, hobbyKey } from './Hobbies.types';
import { createRegisteredSection } from '@decorators/section.decorator';

// ── Bento Card ────────────────────────────────────────────────────────────────

const BentoCard = React.memo(({
  item,
  onClick,
  t,
}: {
  item: HobbyItem;
   
  onClick: (item: HobbyItem) => void;
   
  t: (key: ReturnType<typeof hobbyKey>) => string;
}) => {
  const colSpan = item.colSpan ?? 1;
  const rowSpan = item.rowSpan ?? 1;

  return (
    <m.div
      variants={revealVariants}
      className={classes.card}
      data-col-span={colSpan}
      data-row-span={rowSpan}
      onClick={() => onClick(item)}
      role="button"
      tabIndex={0}
      aria-label={t(hobbyKey(item.id, 'title'))}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(item); }}
    >
      {/* Background image */}
      <div
        className={classes.cardImage}
        style={{ backgroundImage: `url(${item.image})` }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div className={classes.cardOverlay} aria-hidden="true" />

      {/* Card content — slides up on hover */}
      <div className={classes.cardContent}>
        <div className={classes.cardMeta}>
          <span className={classes.cardIcon} aria-hidden="true">
            <span className="material-symbols-outlined">{item.icon}</span>
          </span>
          <span className={classes.cardSubtitle}>{t(hobbyKey(item.id, 'subtitle'))}</span>
        </div>
        <p className={classes.cardTitle}>{t(hobbyKey(item.id, 'title'))}</p>
      </div>
    </m.div>
  );
});

BentoCard.displayName = 'BentoCard';

interface LightboxState {
  item: HobbyItem;
  index: number;
}

// ── Main Section ──────────────────────────────────────────────────────────────

const HobbiesSectionComponent = ({ data }: HobbiesProps): React.JSX.Element => {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleCardClick = useCallback((item: HobbyItem) => {
    const index = data.items.indexOf(item);
    setLightbox({ item, index });
  }, [data.items]);

  const handleNavigate = useCallback((index: number) => {
    const item = data.items[index];
    if (item) setLightbox({ item, index });
  }, [data.items]);

  const handleClose = useCallback(() => setLightbox(null), []);

  // Cast t to be compatible with hobbyKey return type
   
  const typedT = t as unknown as (key: ReturnType<typeof hobbyKey>) => string;

  return (
    <Section id="hobbies" title={t('menu.hobbies')} lead={t('sections.hobbies.subtitle')}>
      <RevealGroup className={classes.bentoGrid} stagger={0.06}>
        {data.items.map((item) => (
          <BentoCard
            key={item.id}
            item={item}
            onClick={handleCardClick}
            t={typedT}
          />
        ))}
      </RevealGroup>

      {lightbox && (
        <Lightbox
          image={lightbox.item.image}
          imageAlt={typedT(hobbyKey(lightbox.item.id, 'title'))}
          index={lightbox.index}
          total={data.items.length}
          onClose={handleClose}
          onNavigate={handleNavigate}
        >
          <div className={classes.lightboxMeta}>
            <span className={`material-symbols-outlined ${classes.lightboxMetaIcon}`}>location_on</span>
            <span className={classes.lightboxSubtitle}>{typedT(hobbyKey(lightbox.item.id, 'subtitle'))}</span>
          </div>
          <h2 className={classes.lightboxTitle}>{typedT(hobbyKey(lightbox.item.id, 'title'))}</h2>
          <p className={classes.lightboxDesc}>{typedT(hobbyKey(lightbox.item.id, 'desc'))}</p>
        </Lightbox>
      )}
    </Section>
  );
};

const Hobbies = createRegisteredSection<HobbiesProps>('hobbies', HobbiesSectionComponent);
export default Hobbies;
