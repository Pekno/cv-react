import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { IconArrowDown, IconDownload, IconDots, IconMapPin, IconStack2, IconWorld } from '@tabler/icons-react';
import { Container } from '@mantine/core';
import { RevealGroup, RevealItem } from '@components/common/Motion/Reveal';
import RichText from '@components/common/RichText/RichText';
import richText from '@components/common/RichText/RichText.module.css';
import { TechPillGroup } from '@components/common/TechPill/TechPill';
import { getSocialIcon } from '@components/common/SocialLinks/socialIcons';
import { createRegisteredSection } from '@decorators/section.decorator';
import { useLanguage } from '@hooks/useLanguage';
import { useProfileData } from '@hooks/useProfileData';
import { ExperiencesData, ExperienceItem } from '@components/sections/Experiences/Experiences.types';
import { AboutProps } from './About.types';
import AnimatedCounter from './components/AnimatedCounter/AnimatedCounter';
import classes from './About.module.css';

const socialLabels: Record<string, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  twitter: 'Twitter / X',
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  dribbble: 'Dribbble',
  behance: 'Behance',
  medium: 'Medium',
  stackoverflow: 'Stack Overflow',
  website: 'Website',
  email: 'Email',
};

/** Whole years since the earliest job start. */
const yearsSince = (experiences: ExperienceItem[]): number | undefined => {
  if (!experiences.length) return undefined;
  const first = Math.min(...experiences.map((e) => e.startDate.getTime()));
  return Math.floor((Date.now() - first) / (365.25 * 24 * 3600 * 1000));
};

/** Cross-fades between profile pictures when several are configured. */
const ProfilePhoto = ({ images, alt }: { images: string[]; alt: string }): React.JSX.Element => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 6000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <AnimatePresence initial={false}>
      <m.img
        key={images[index]}
        src={images[index]}
        alt={alt}
        className={classes.photo}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
        fetchPriority="high"
      />
    </AnimatePresence>
  );
};

/** Name and title arrive from the loading screen (utils/bootHandoff), so they skip their own reveal. */
const LANDED = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

const AboutSectionComponent = ({ data, meta }: AboutProps): React.ReactElement => {
  const { t, getCvPdfPath } = useLanguage();
  const { data: profileData } = useProfileData();

  const experiences = useMemo(
    () =>
      (profileData.sections.find((s) => s.sectionName === 'experiences')?.data as ExperiencesData | undefined)
        ?.experiences ?? [],
    [profileData.sections],
  );

  const summary = t('sections.about.summary').split(/\n+/).filter((p) => p.trim());

  const years = data.yearsOfExperience ?? yearsSince(experiences);
  const tagline = t('sections.about.tagline', { defaultValue: '' });
  const workMode = t('sections.about.workMode', { defaultValue: '' });
  const stackFocus = data.stackFocus;
  const cvPath = getCvPdfPath();
  const reduceMotion = useReducedMotion();
  const [fromBoot] = useState(() => !!document.getElementById('boot'));

  return (
    <section id="about" className={classes.hero}>
      <div className={classes.backdrop} aria-hidden>
        <span className={`${classes.orb} ${classes.orbA}`} />
        <span className={`${classes.orb} ${classes.orbB}`} />
        <span className={classes.gridLines} />
      </div>

      <Container size="lg" className={classes.layout}>
        <RevealGroup className={classes.intro} stagger={0.09}>
          {/* Location already shows in the photo card, so the chip is only for availability */}
          {meta.lookingForWork && (
            <RevealItem>
              <span className={classes.statusChip}>
                <span className={classes.statusDot} data-open />
                {t('sections.about.openForCollaboration')}
              </span>
            </RevealItem>
          )}

          <RevealItem variants={fromBoot ? LANDED : undefined}>
            <h1 className={classes.name} data-boot-target="name">
              {meta.name}
            </h1>
          </RevealItem>

          <RevealItem variants={fromBoot ? LANDED : undefined}>
            <p className={classes.role} data-boot-target="role">
              {t('sections.about.jobTitle')}{' '}
              <span className={richText.highlight}>{t('sections.about.jobTitleHighlight')}</span>
            </p>
          </RevealItem>

          {stackFocus && stackFocus.length > 0 && (
            <RevealItem className={classes.stack}>
              {Array.isArray(stackFocus) ? (
                <TechPillGroup items={stackFocus} />
              ) : (
                <span className={classes.infoRow}>
                  <IconStack2 size={15} stroke={1.8} />
                  {stackFocus}
                </span>
              )}
              {/* Full list lives in the Skills section */}
              <a
                href="#skills-libraries"
                className={classes.stackMore}
                aria-label={t('sections.skills.functional.libraries')}
                title={t('sections.skills.functional.libraries')}
              >
                <IconDots size={14} stroke={2.2} />
              </a>
            </RevealItem>
          )}

          {tagline && (
            <RevealItem>
              <p className={classes.tagline}>{tagline}</p>
            </RevealItem>
          )}

          <RevealItem className={classes.summary}>
            {summary.map((para, i) => (
              <p key={i}>
                <RichText text={para} />
              </p>
            ))}
          </RevealItem>

          <RevealItem className={classes.actions}>
            {cvPath && (
              <a href={cvPath} download className={classes.primaryCta}>
                <IconDownload size={18} stroke={2} />
                {t('sections.about.downloadResume')}
              </a>
            )}
            <a href="#experiences" className={classes.secondaryCta}>
              {t('menu.experiences')}
              <IconArrowDown size={16} stroke={2} />
            </a>
            <span className={classes.socials}>
              {meta.socials.map((social) => {
                const Icon = getSocialIcon(social.type);
                const label = socialLabels[social.type] ?? social.type;
                return (
                  <a
                    key={social.type}
                    href={social.url}
                    target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className={classes.socialButton}
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={19} stroke={1.8} />
                  </a>
                );
              })}
            </span>
          </RevealItem>
        </RevealGroup>

        <m.div
          className={classes.visual}
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <div className={classes.photoFrame}>
            <ProfilePhoto images={meta.profilePictures} alt={meta.name} />
          </div>

          {years !== undefined && (
            <m.div
              className={`${classes.floatCard} ${classes.floatYears}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <span className={classes.yearsValue}>
                <AnimatedCounter start={reduceMotion ? years : 0} end={years} duration={2200} className={classes.counter} />
                <span className={classes.yearsPlus}>+</span>
              </span>
              {/* Two lines, no joining space: FR reads "ANS D'" / "EXPÉRIENCE" */}
              <span className={classes.yearsLabel}>
                <span>{t('sections.about.experienceYears')}</span>
                <span>{t('sections.about.experienceLabel')}</span>
              </span>
            </m.div>
          )}

          {data.location && (
            <m.div
              className={`${classes.floatCard} ${classes.floatInfo}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
            >
              <span className={classes.infoRow}>
                <IconMapPin size={15} stroke={1.8} />
                {data.location}
              </span>
              {workMode && (
                <span className={classes.infoRow}>
                  <IconWorld size={15} stroke={1.8} />
                  {workMode}
                </span>
              )}
            </m.div>
          )}
        </m.div>
      </Container>
    </section>
  );
};

const About = createRegisteredSection<AboutProps>('about', AboutSectionComponent);
export default About;
