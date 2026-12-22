import React from 'react';
import { AppShell } from '@mantine/core';
import { useScrollSpy } from '@mantine/hooks';
import classes from './Navbar.module.css';

interface NavbarProps {
  menuItems: { key: string; label: string }[];
  toggle: () => void;
}

/** Mobile menu (hidden on desktop, where the header shows the links). */
const Navbar: React.FC<NavbarProps> = ({ menuItems, toggle }) => {
  const scrollSpy = useScrollSpy({ selector: 'section[id]' });
  const activeId = scrollSpy.data[scrollSpy.active]?.id;

  return (
    <AppShell.Navbar className={classes.navbar} withBorder={false}>
      <nav className={classes.list} aria-label="Sections">
        {menuItems.map((item, index) => (
          <a
            key={item.key}
            href={`#${item.key}`}
            className={classes.link}
            data-active={activeId?.startsWith(item.key) || undefined}
            onClick={toggle}
          >
            <span className={classes.index}>{String(index + 1).padStart(2, '0')}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </AppShell.Navbar>
  );
};

export default Navbar;
