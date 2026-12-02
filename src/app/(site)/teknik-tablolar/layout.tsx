import styles from './reference.module.css';

export default function TechnicalReferencesLayout({ children }: { children: React.ReactNode }) {
  return <main className={`td-container ${styles.main}`}>{children}</main>;
}
