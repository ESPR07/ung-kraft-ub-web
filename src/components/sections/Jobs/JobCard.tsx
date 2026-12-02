import type { Bid, Job } from '../../../types';
import { Button } from '../../ui';
import styles from './JobCard.module.css';

interface JobCardProps {
  job: Job;
  bids: Bid[];
  onBid: (job: Job) => void;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long' });

export function JobCard({ job, bids, onBid }: JobCardProps) {
  const lowest = bids.length > 0 ? Math.min(...bids.map((b) => b.price)) : null;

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

      <div className={styles.bidBar}>
        <p className={styles.bidSummary}>
          <strong>
            {bids.length === 0 ? 'Ingen bud ennå' : bids.length === 1 ? '1 bud' : `${bids.length} bud`}
          </strong>
          {lowest !== null && <span>Laveste: {lowest} kr</span>}
        </p>
        <Button onClick={() => onBid(job)}>Gi bud</Button>
      </div>

      {bids.length > 0 && (
        <details className={styles.bids}>
          <summary className={styles.bidsSummary}>Se bud</summary>
          <ul className={styles.bidList}>
            {bids.map((bid) => (
              <li key={bid.id} className={styles.bid}>
                <div className={styles.bidHead}>
                  <strong>{bid.name}</strong>
                  <strong>{bid.price} kr</strong>
                </div>
                <p className={styles.bidMessage}>{bid.message}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </li>
  );
}