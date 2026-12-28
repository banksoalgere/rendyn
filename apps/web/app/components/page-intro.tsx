import type { ReactNode } from 'react';
import { Sticker, type StickerName } from './play-date-stickers';
import styles from './page-intro.module.css';

export function PageIntro({ label, title, stickers, children, id }: {
  label: string;
  title: string;
  stickers: [StickerName, StickerName];
  children?: ReactNode;
  id?: string;
}) {
  return (
    <header className={styles.intro}>
      <div className={styles.inner}>
        <Sticker className={styles.left} name={stickers[0]} />
        <div>
          <span>{label}</span>
          <h1 id={id}>{title}</h1>
          {children && <p>{children}</p>}
        </div>
        <Sticker className={styles.right} name={stickers[1]} />
      </div>
    </header>
  );
}
