'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import styles from '../reference.module.css';
import { referencePath, references, type ReferenceSlug } from './reference-data';

const key = 'tooldur-technical-reference-favorites';
const changeEvent = 'tooldur-reference-favorites-change';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(changeEvent, callback);
  };
}

function readFavorites() {
  try {
    return window.localStorage.getItem(key) || '[]';
  } catch {
    return '[]';
  }
}

function useFavorites(): ReferenceSlug[] {
  const value = useSyncExternalStore(subscribe, readFavorites, () => '[]');
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? references.filter(({ slug }) => parsed.includes(slug)).map(({ slug }) => slug) : [];
  } catch {
    return [];
  }
}

export function FavoriteButton({ slug }: { slug: ReferenceSlug }) {
  const favorites = useFavorites();
  const selected = favorites.includes(slug);
  const [error, setError] = useState(false);

  function toggle() {
    try {
      const updated = selected ? favorites.filter((item) => item !== slug) : [...favorites, slug];
      window.localStorage.setItem(key, JSON.stringify(updated));
      window.dispatchEvent(new Event(changeEvent));
      setError(false);
    } catch {
      setError(true);
    }
  }

  return (
    <div className={styles.favoriteControl}>
      <button type="button" className={styles.favoriteButton} onClick={toggle} aria-pressed={selected}>
        <Star size={17} fill={selected ? 'currentColor' : 'none'} aria-hidden="true" />
        {selected ? 'Favorilerde' : 'Favoriye ekle'}
      </button>
      {error && <small role="status">Tarayıcı bu favoriyi kaydedemedi.</small>}
    </div>
  );
}

export function Favorites() {
  const favorites = useFavorites();
  if (favorites.length === 0) return null;
  return (
    <section className={styles.favorites} aria-labelledby="favorites-title">
      <h2 id="favorites-title"><Star size={17} aria-hidden="true" /> Favorilerim</h2>
      <ul>
        {references.filter(({ slug }) => favorites.includes(slug)).map(({ slug, title }) => (
          <li key={slug}><Link href={`${referencePath}/${slug}`}>{title}</Link></li>
        ))}
      </ul>
    </section>
  );
}
