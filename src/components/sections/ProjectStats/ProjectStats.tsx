import React from 'react';
import { IconCode, IconGitBranch, IconUsersGroup, IconDeviceDesktop, IconBriefcase } from '@tabler/icons-react';
import { useLanguage } from '@hooks/useLanguage';
import Section from '@components/common/Section/Section';
import SpotlightCard from '@components/common/Spotlight/SpotlightCard';
import { Reveal, RevealGroup, RevealItem } from '@components/common/Motion/Reveal';
import { createRegisteredSection } from '@decorators/section.decorator';
import { ProjectStatsProps, statKey } from './ProjectStats.types';
import classes from './ProjectStats.module.css';

const ICONS: Record<string, typeof IconCode> = {
  code: IconCode,
  git: IconGitBranch,
  users: IconUsersGroup,
  devices: IconDeviceDesktop,
  projects: IconBriefcase,
};

const ProjectStatsComponent = ({ data }: ProjectStatsProps): React.JSX.Element => {
  const { t } = useLanguage();

  return (
    <Section id="projectStats" title={t('menu.projectStats')}>
      <RevealGroup className={classes.grid}>
        {data.stats.map((stat) => {
          const Icon = ICONS[stat.icon] ?? IconCode;
          return (
            <RevealItem key={stat.label}>
              <SpotlightCard className={classes.card}>
                <Icon size={20} stroke={1.8} className={classes.icon} />
                <span className={classes.value}>
                  {stat.value}
                  {stat.unit && <span className={classes.unit}>{stat.unit}</span>}
                </span>
                <span className={classes.label}>{t(statKey(stat.label))}</span>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
      <Reveal>
        <p className={classes.summary}>{t('sections.projectStats.summary')}</p>
      </Reveal>
    </Section>
  );
};

const ProjectStats = createRegisteredSection<ProjectStatsProps>('projectStats', ProjectStatsComponent);
export default ProjectStats;
