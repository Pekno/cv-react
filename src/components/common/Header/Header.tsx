import React from 'react';
import { AppShell, Burger, Badge } from '@mantine/core';
import { useScrollSpy } from '@mantine/hooks';
import { IconDownload } from '@tabler/icons-react';
import { m, useScroll, useSpring } from 'motion/react';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import classes from './Header.module.css';
import { useProfileData } from '@hooks/useProfileData';
import { useLanguage } from '@hooks/useLanguage';
import { getInitials } from '@/utils/faviconGenerator';

interface HeaderProps {
  opened: boolean;
  toggle: () => void;
  menuItems: { key: string; label: string }[];
}

const Header: React.FC<HeaderProps> = ({ opened, toggle, menuItems }) => {
  const { data, isUsingExampleData } = useProfileData();
  const { t, getCvPdfPath } = useLanguage();
  const scrollSpy = useScrollSpy({ selector: 'section[id]' });
  const activeId = scrollSpy.data[scrollSpy.active]?.id;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  const cvPath = getCvPdfPath();

  return (
    <AppShell.Header withBorder={false} className={classes.header}>
      <div className={classes.bar}>
        <a href="#about" className={classes.brand} aria-label={data.meta.name}>
          <span className={classes.monogram}>{getInitials(data.meta.name)}</span>
          <span className={classes.brandName}>{data.meta.name}</span>
        </a>

        {isUsingExampleData && (
          <Badge color="yellow" variant="light" size="sm" visibleFrom="lg">
            Demo data
          </Badge>
        )}

        <nav className={classes.nav} aria-label="Sections">
          {menuItems.map((item) => {
            const isActive = activeId?.startsWith(item.key);
            return (
              <a
                key={item.key}
                href={`#${item.key}`}
                className={classes.link}
                data-active={isActive || undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {isActive && (
                  <m.span
                    layoutId="nav-indicator"
                    className={classes.indicator}
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <span className={classes.linkLabel}>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className={classes.actions}>
          {cvPath && (
            <a href={cvPath} download className={classes.cvButton} aria-label={t('sections.about.downloadResume')}>
              <IconDownload size={15} stroke={2} />
              <span>CV</span>
            </a>
          )}
          <ThemeToggle />
          <LanguageSwitcher />
          <Burger opened={opened} onClick={toggle} size="sm" hiddenFrom="lg" aria-label="Menu" />
        </div>

        <m.span className={classes.progress} style={{ scaleX: progress }} aria-hidden />
      </div>
    </AppShell.Header>
  );
};

export default Header;
