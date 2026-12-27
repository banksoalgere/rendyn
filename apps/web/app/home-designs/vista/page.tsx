import { ArrowRight } from 'lucide-react';
import { catalogueEntries } from '../../../lib/catalogue';
import { Frame, connectHref } from '../concepts/frame';
import { selection } from '../concepts/selection';
import { Scene } from './scene';
import styles from './vista.module.css';

export const metadata = { title: 'Vista · Rendyn', robots: { index: false, follow: false } };

export default function Vista() {
  return (
    <Frame design="vista">
      <Scene effects={['magicui-meteors', 'magicui-particles', 'magicui-lens'].map(selection)}>
        <div className={styles.copy}>
          <h1>React UI, <em>elevated.</em></h1>
          <p>Explore {catalogueEntries.length} free components. Copy the source or bring the library into your editor with MCP.</p>
          <div className={styles.actions}>
            <a href="/components">Browse components <ArrowRight size={17} /></a>
            <a href={connectHref}>Connect to MCP</a>
          </div>
        </div>
      </Scene>
    </Frame>
  );
}
