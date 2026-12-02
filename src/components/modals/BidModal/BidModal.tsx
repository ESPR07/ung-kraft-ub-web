import type { FormEvent } from 'react';
import type { Job, NewBid } from '../../../types';
import { Button, Field, Modal, Notice } from '../../ui';
import styles from './BidModal.module.css';

interface BidModalProps {
  job: Job | null;
  onClose: () => void;
  onSubmit: (jobId: string, bid: NewBid) => void;
}

export function BidModal({ job, onClose, onSubmit }: BidModalProps) {
  if (!job) return null;
  const { id, title, budget } = job;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    onSubmit(id, {
      price: Number(data.get('price')),
      name: String(data.get('name')).trim(),
      message: String(data.get('message')).trim(),
    });
    onClose();
  };

  return (
    <Modal open onClose={onClose} eyebrow="Gi bud" title="Hva er prisen din?">
      <form className={styles.form} onSubmit={handleSubmit}>
        <Notice>
          <strong>{title}</strong>
          <br />
          Budsjett: {budget ? `${budget} kr` : 'ikke oppgitt'}. Del ikke privat adresse eller
          telefonnummer i meldingen.
        </Notice>

        <div className={styles.row}>
          <Field label="Din pris (kr)">
            <input type="number" name="price" inputMode="numeric" min={1} required />
          </Field>
          <Field label="Ditt navn">
            <input type="text" name="name" autoComplete="given-name" required />
          </Field>
        </div>

        <Field label="Melding">
          <textarea
            name="message"
            required
            placeholder="Fortell kort om erfaring og utstyr du har, og når du kan komme."
          />
        </Field>

        <Button type="submit" size="lg" className={styles.submit}>
          Send bud
        </Button>
      </form>
    </Modal>
  );
}