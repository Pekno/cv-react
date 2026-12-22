import React, { useCallback, useMemo, useState } from 'react';
import { IconArrowUpRight, IconBrandDocker, IconChevronDown, IconCode, IconPlus } from '@tabler/icons-react';
import Section from '@components/common/Section/Section';
import SpotlightCard from '@components/common/Spotlight/SpotlightCard';
import Lightbox from '@components/common/Lightbox/Lightbox';
import { RevealGroup, RevealItem } from '@components/common/Motion/Reveal';
import { TechPillGroup } from '@components/common/TechPill/TechPill';
import { useLanguage } from '@hooks/useLanguage';
import { createRegisteredSection } from '@decorators/section.decorator';
import { TranslationKey } from '@app-types/translations.types';
import { actionKey, itemKey, ProjectItem, ProjectLink, ProjectsProps } from './Projects.types';
import classes from './Projects.module.css';

const LINK_ICONS: Partial<Record<ProjectLink['labelKey'], typeof IconCode>> = {
  sourceCodeHere: IconCode,
  dockerHub: IconBrandDocker,
};

/** Tiles shown before "show more". 6 fills the desktop grid exactly with 2 featured + 4 small. */
const INITIAL_VISIBLE = 6;

const getLinks = (p: ProjectItem): ProjectLink[] =>
  p.links ?? (p.link ? [{ url: p.link, labelKey: p.linkTextKey ?? 'sourceCodeHere' }] : []);

const ProjectsSectionComponent = ({ data }: ProjectsProps): React.JSX.Element => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  // Featured projects first; with none flagged, the first project is featured.
  const projects = useMemo(() => {
    const anyFeatured = data.projects.some((p) => p.featured);
    return data.projects
      .map((p, i) => ({ ...p, featured: anyFeatured ? !!p.featured : i === 0 }))
      .sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [data.projects]);

  const statusLabel = (p: ProjectItem): string =>
    p.live !== false
      ? t('sections.projects.status.active' as TranslationKey, { defaultValue: 'Active' })
      : t('sections.projects.status.archived' as TranslationKey, { defaultValue: 'Archived' });
  const categoryOf = (p: ProjectItem): string => t(itemKey(p.id, 'category'), { defaultValue: '' });
  const close = useCallback(() => setOpenIndex(null), []);

  const open = openIndex !== null ? projects[openIndex] : undefined;
  // A button that reveals a single tile isn't worth it: collapse only when 2+ are hidden
  const hiddenCount = projects.length - INITIAL_VISIBLE > 1 ? projects.length - INITIAL_VISIBLE : 0;
  const visible = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);
  let featuredCount = 0;

  return (
    <Section id="projects" title={t('menu.projects')} lead={t('sections.projects.intro')}>
      <RevealGroup className={classes.grid} stagger={0.07}>
        {visible.map((project, index) => {
          const title = t(itemKey(project.id, 'title'));
          const category = categoryOf(project);
          // Alternate featured tiles left/right so the grid stays balanced
          const tileClass = project.featured
            ? featuredCount++ % 2 === 0
              ? classes.featured
              : `${classes.featured} ${classes.featuredRight}`
            : project.wide
              ? `${classes.tile} ${classes.wide}`
              : classes.tile;

          return (
            <RevealItem
              key={project.id}
              className={tileClass}
              // Tiles added by "show more" mount after the group's one-time reveal, so they animate in themselves
              {...(index >= INITIAL_VISIBLE && { initial: 'hidden', animate: 'visible' })}
            >
              <SpotlightCard
                className={classes.card}
                data-featured={project.featured || undefined}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={title}
                onClick={() => setOpenIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenIndex(index);
                  }
                }}
              >
                <img
                  src={project.image}
                  alt=""
                  className={classes.image}
                  loading="lazy"
                  draggable={false}
                  // Missing image: hide it and let the card's gradient background show
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
                <span className={classes.scrim} aria-hidden />
                <span className={classes.shine} aria-hidden />

                <div className={classes.top}>
                  <span className={classes.status} data-live={project.live !== false || undefined}>
                    <span className={classes.statusDot} />
                    {statusLabel(project)}
                  </span>
                  <span className={classes.open} aria-hidden>
                    <IconPlus size={16} stroke={2} />
                  </span>
                </div>

                <div className={classes.body}>
                  {category && <span className={classes.category}>{category}</span>}
                  <h3 className={classes.title}>{title}</h3>
                  {project.featured && (
                    <>
                      <p className={classes.desc}>{t(itemKey(project.id, 'desc'))}</p>
                      {project.technologies && project.technologies.length > 0 && (
                        <TechPillGroup items={project.technologies} className={classes.tech} />
                      )}
                    </>
                  )}
                </div>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>

      {hiddenCount > 0 && (
        <div className={classes.moreRow}>
          <button
            type="button"
            className={classes.moreButton}
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
          >
            {showAll
              ? t('sections.projects.showLess' as TranslationKey, { defaultValue: 'Show fewer projects' })
              : t('sections.projects.showMore' as TranslationKey, {
                  count: hiddenCount,
                  defaultValue: 'Show {{count}} more projects',
                })}
            <IconChevronDown size={16} stroke={2} className={classes.moreIcon} />
          </button>
        </div>
      )}

      {open && openIndex !== null && (
        <Lightbox
          image={open.image}
          imageAlt={t(itemKey(open.id, 'title'))}
          imageFit="contain"
          index={openIndex}
          total={projects.length}
          onClose={close}
          onNavigate={setOpenIndex}
        >
          <div className={classes.modalMeta}>
            <span className={classes.modalStatus} data-live={open.live !== false || undefined}>
              <span className={classes.statusDot} />
              {statusLabel(open)}
            </span>
            {open.year && <span className={classes.modalYear}>{open.year}</span>}
          </div>
          {categoryOf(open) && <span className={classes.modalCategory}>{categoryOf(open)}</span>}
          <h2 className={classes.modalTitle}>{t(itemKey(open.id, 'title'))}</h2>
          <p className={classes.modalDesc}>{t(itemKey(open.id, 'desc'))}</p>
          {open.technologies && open.technologies.length > 0 && <TechPillGroup items={open.technologies} />}
          {getLinks(open).length > 0 && (
            <div className={classes.links}>
              {getLinks(open).map((link) => {
                const Icon = LINK_ICONS[link.labelKey] ?? IconArrowUpRight;
                return (
                  <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={classes.link}>
                    <Icon size={16} stroke={2} />
                    {t(actionKey(link.labelKey))}
                  </a>
                );
              })}
            </div>
          )}
        </Lightbox>
      )}
    </Section>
  );
};

const Projects = createRegisteredSection<ProjectsProps>('projects', ProjectsSectionComponent);
export default Projects;
