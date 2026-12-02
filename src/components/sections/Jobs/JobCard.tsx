import type { Job } from '../../../types';
import styles from './JobCard.module.css';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long' });

export function JobCard({ job }: { job: Job }) {
  return (
    <li className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.tag}>{job.type}</span>
        <span className={styles.timing}>{job.timing.split(' – ')[0]}</span>
      </div>
      <h3 className={styles.title}>{job.title}</h3>
      <p className={styles.description}>{job.description}</p>
      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>Område</dt>
          <dd>{job.area}</dd>
        </div>
        <div className={styles.fact}>
          <dt>Budsjett</dt>
          <dd>{job.budget ? `${job.budget} kr` : 'Ikke oppgitt'}</dd>
        </div>
        {job.deadline && (
          <div className={styles.fact}>
            <dt>Budfrist</dt>
            <dd>{formatDate(job.deadline)}</dd>
          </div>
        )}
      </dl>
    </li>
  );
}