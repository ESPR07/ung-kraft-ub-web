import type { FormEvent } from 'react';
import { SERVICES, TIME_SLOTS } from '../../../data';
import type { NewJob } from '../../../types';
import { Button, Field, Modal, Notice } from '../../ui';
import styles from './PostJobModal.module.css';

interface PostJobModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (job: NewJob) => void;
}

export function PostJobModal({ open, onClose, onSubmit }: PostJobModalProps) {
  
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const budget = Number(data.get('budget'));

    onSubmit({
      title: String(data.get('title')).trim(),
      timing: String(data.get('timing')),
      type: String(data.get('type')),
      area: String(data.get('area')).trim(),
      description: String(data.get('description')).trim(),
      budget: budget > 0 ? budget : null,
      deadline: String(data.get('deadline')),
    });
    onClose();
  }


  return (
    <Modal open={open} onClose={onClose} eyebrow="En ny mulighet" title="Hva trenger du hjelp med?">
      <form className={styles.form} onSubmit={handleSubmit}>
        <Notice>
          Ingen innlogging nødvendig. Du administrerer jobben i denne nettleseren. Behold
          nettleserdata for å beholde tilgangen.
        </Notice>

        <Field label="Overskrift">
          <input type="text" name="title" placeholder="F.eks. klippe plenen i helgen" required />
        </Field>

        <div className={styles.row}>
          <Field label="Når trenger du hjelp?">
            <select name="timing" defaultValue="Planlagt – På et avtalt tidspunkt">
              {TIME_SLOTS.map((slot) => {
                const label = `${slot.title} – ${slot.text}`;
                return <option key={slot.title}>{label}</option>;
              })}
            </select>
          </Field>

          <Field label="Jobbtype">
            <select name="type" defaultValue={SERVICES[0]}>
              {SERVICES.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className={styles.row}>
          <Field label="Område">
            <input type="text" name="area" placeholder="Sted eller bydel" required />
          </Field>
        </div>

        <Field label="Beskriv jobben">
          <textarea
            name="description"
            placeholder="Hva skal gjøres? Når? Har du utstyret som trengs? Ikke del privat kontaktinformasjon her."
            required
          />
        </Field>

        <div className={styles.row}>
          <Field label="Budsjett (kr)">
            <input type="number" name="budget" inputMode="numeric" min={0} />
          </Field>
          <Field label="Budfrist">
            <input type="date" name="deadline" />
          </Field>
        </div>

        <Button type="submit" size="lg" className={styles.submit}>
          Publiser jobb
          <ArrowRightIcon />
        </Button>
      </form>
    </Modal>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}