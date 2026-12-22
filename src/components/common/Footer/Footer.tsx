import React from 'react';
import { useProfileData } from '@hooks/useProfileData';
import classes from './Footer.module.css';

const Footer: React.FC = () => {
  const { data } = useProfileData();

  return (
    <footer className={classes.footer}>
      <span>
        © {new Date().getFullYear()} {data.meta.name}
      </span>
      <span>
        Built with{' '}
        <a href="https://github.com/Pekno/cv-react" target="_blank" rel="noopener noreferrer">
          cv-react
        </a>
      </span>
    </footer>
  );
};

export default Footer;
