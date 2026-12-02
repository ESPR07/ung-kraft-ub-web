import { useCallback, useEffect, useState } from 'react';
import { SEED_JOBS } from '../data';
import type { Job, NewJob } from '../types';
import { loadJSON, saveJSON } from '../utils';

const STORAGE_KEY = 'ungkraft:jobs';

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>(() => loadJSON(STORAGE_KEY, SEED_JOBS));

  useEffect(() => {
    saveJSON(STORAGE_KEY, jobs);
  }, [jobs]);

  const addJob = useCallback((input: NewJob) => {
    const job: Job = { ...input, id: crypto.randomUUID(), createdAt: Date.now() };
    setJobs((prev) => [job, ...prev]);
  }, []);

  return { jobs, addJob };
}