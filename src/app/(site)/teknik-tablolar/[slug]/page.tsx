import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import styles from '../reference.module.css';
import { FavoriteButton } from '../favorites';
import { referenceNotes, referencePath, references, sources } from '../reference-data';
import { ReferenceTool } from '../reference-tools';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return references.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = references.find((entry) => entry.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} · ${item.spec}`,
    description: item.intro,
    alternates: { canonical: `${referencePath}/${item.slug}` },
  };
}

export default async function ReferencePage({ params }: Props) {
  const { slug } = await params;
  const item = references.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <Link className={styles.back} href={referencePath}><ArrowLeft size={16} aria-hidden="true" /> Teknik Tablolar</Link>
      <header className={styles.toolHero}>
        <div>
          <p className={styles.kicker}>{item.spec}</p>
          <h1>{item.title}</h1>
          <p>{item.intro}</p>
        </div>
        <FavoriteButton slug={item.slug} />
      </header>
      <ReferenceTool slug={item.slug} />
      {referenceNotes[item.slug]?.map((note) => (
        <section key={note.heading} className={styles.explain}>
          <h2>{note.heading}</h2>
          {note.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
      ))}
      <section className={styles.sources} aria-labelledby="source-heading">
        <h2 id="source-heading">Kaynaklar</h2>
        <ul>{sources[item.slug].map((source) => <li key={source.url}><a href={source.url}>{source.name}</a></li>)}</ul>
      </section>
    </>
  );
}
