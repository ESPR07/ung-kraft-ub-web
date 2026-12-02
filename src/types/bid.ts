export interface Bid {
  id: string;
  jobId: string;
  price: number;
  name: string;
  message: string;
  createdAt: number;
}

export type NewBid = Omit<Bid, 'id' | 'jobId' | 'createdAt'>;