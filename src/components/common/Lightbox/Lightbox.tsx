import React, { useEffect } from 'react';
import { Modal, CloseButton, ActionIcon } from '@mantine/core';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import classes from './Lightbox.module.css';

interface LightboxProps {
  image: string;
  imageAlt: string;
  /** 'contain' shows the whole picture (screenshots); 'cover' fills the panel (photos). */
  imageFit?: 'cover' | 'contain';
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  /** Right-hand panel content. */
  children: React.ReactNode;
}

/** Image + detail panel modal with previous/next navigation (buttons and arrow keys). */
const Lightbox = ({
  image,
  imageAlt,
  imageFit = 'cover',
  index,
  total,
  onClose,
  onNavigate,
  children,
}: LightboxProps): React.JSX.Element => {
  const hasPrev = index > 0;
  const hasNext = index < total - 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft' && hasPrev) onNavigate(index - 1);
      if (e.key === 'ArrowRight' && hasNext) onNavigate(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, hasPrev, hasNext, onNavigate]);

  return (
    <Modal
      opened
      onClose={onClose}
      size="70rem"
      padding={0}
      radius="lg"
      centered
      withCloseButton={false}
      classNames={{ content: classes.content, body: classes.body, overlay: classes.overlay }}
    >
      <div className={classes.lightbox}>
        <div className={classes.imagePanel} data-fit={imageFit}>
          <img key={image} src={image} alt={imageAlt} className={classes.image} />
        </div>

        <CloseButton onClick={onClose} className={classes.close} aria-label="Close" />

        <div className={classes.panel}>
          <div className={classes.panelInner}>{children}</div>

          {total > 1 && (
            <div className={classes.nav}>
              <ActionIcon
                variant="subtle"
                size="lg"
                disabled={!hasPrev}
                onClick={() => onNavigate(index - 1)}
                className={classes.navButton}
                aria-label="Previous"
              >
                <IconArrowLeft size={18} />
              </ActionIcon>
              <span className={classes.navLabel}>
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <ActionIcon
                variant="subtle"
                size="lg"
                disabled={!hasNext}
                onClick={() => onNavigate(index + 1)}
                className={classes.navButton}
                aria-label="Next"
              >
                <IconArrowRight size={18} />
              </ActionIcon>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default Lightbox;
