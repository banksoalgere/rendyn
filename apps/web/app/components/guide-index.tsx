import { PageIntro } from './page-intro';
import { guides as articles } from '../../lib/guides';
import styles from './guides.module.css';

export function GuideIndex({ blog = false }: { blog?: boolean }) {
  const guides = blog ? articles.filter(article => article.href.startsWith('/blog/')) : articles;
  const label = blog ? 'articles' : 'guides';
  return (
    <main>
      <PageIntro label="Learn with Rendyn" title={blog ? 'Blog' : 'Guides'} stickers={blog ? ['star', 'cursor'] : ['window', 'flower']}>
        Practical workflows, prompts and templates for building with your coding agent.
      </PageIntro>
      <div className={styles.index}>
        <div className={styles.listHeading}><h2>All {label}</h2><span>{guides.length} {label}</span></div>
        <div className={styles.grid}>
          {guides.map((guide) => (
            <a className={styles.card} href={guide.href} key={guide.slug}>
              <div className={styles.cardMeta}><span>{guide.category}</span><span>{guide.readTime}</span></div>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <span className={styles.read}>Read {blog ? 'article' : 'guide'} <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
