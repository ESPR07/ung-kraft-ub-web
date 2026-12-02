import type { Job } from '../types';

export const SEED_JOBS: Job[] = [
  {
    id: 'seed-1',
    title: 'Klippe plenen i helgen',
    timing: 'Planlagt – På et avtalt tidspunkt',
    type: 'Hagearbeid',
    area: 'Fredrikstad sentrum',
    description: 'Ca. 200 m² plen. Gressklipper finnes, men trenger noen som kan kjøre den.',
    budget: 400,
    deadline: '2026-12-20',
    createdAt: 1,
  },
  {
    id: 'seed-2',
    title: 'Bære flyttekasser til 3. etasje',
    timing: 'Snarest – Så fort som mulig',
    type: 'Bæring og flytting',
    area: 'Gamlebyen',
    description: 'Rundt 20 kasser og noen småmøbler. Ingen heis.',
    budget: 600,
    deadline: '2026-12-12',
    createdAt: 2,
  },
  {
    id: 'seed-3',
    title: 'Måke oppkjørselen hver snøvær',
    timing: 'Fast – Hjelp som gjentas',
    type: 'Snømåking',
    area: 'Torsnes',
    description: 'Vinteren ut. Spade og strøsand finnes.',
    budget: 150,
    deadline: '',
    createdAt: 3,
  },
];