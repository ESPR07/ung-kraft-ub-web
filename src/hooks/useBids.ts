import { useCallback, useEffect, useState } from 'react';
import type { Bid, NewBid } from '../types';
import { loadJSON, saveJSON } from '../utils';

const STORAGE_KEY = 'ungkraft:bids';

export function useBids() {
  const [bids, setBids] = useState<Bid[]>(() => loadJSON<Bid[]>(STORAGE_KEY, []));

  useEffect(() => {
    saveJSON(STORAGE_KEY, bids);
  }, [bids]);

  const addBid = useCallback((jobId: string, input: NewBid) => {
    const bid: Bid = { ...input, jobId, id: crypto.randomUUID(), createdAt: Date.now() };
    setBids((prev) => [bid, ...prev]);
  }, []);

  return { bids, addBid };
}