export const NAV_LINKS = [
  { label: 'Hva kan vi hjelpe med?', href: '#tjenester' },
  { label: 'Slik fungerer det', href: '#slik' },
  { label: 'For hvem?', href: '#for-hvem' },
] as const;

export const SERVICES = [
  'Hagearbeid',
  'Dekkskift',
  'Bæring og flytting',
  'Snømåking',
  'Småfiks',
  'Handling og ærender',
] as const;

export const STEPS = [
  {
    title: 'Fortell hva du trenger',
    text: 'Beskriv oppgaven, området, budsjettet og når budrunden skal avsluttes.',
  },
  {
    title: 'Få tilbud fra hjelpere',
    text: 'Interesserte hjelpere sender en pris og en melding om hvordan de kan hjelpe.',
  },
  {
    title: 'Velg et bud',
    text: 'Sammenlign tilbudene og velg selv. Avtal tidspunkt og praktiske detaljer før jobben starter.',
  },
] as const;

export const TIME_SLOTS = [
  { icon: '⚡', title: 'Akutthjelp', text: 'Hjelp med en gang' },
  { icon: '↗', title: 'Snarest', text: 'Så fort som mulig' },
  { icon: '◷', title: 'Planlagt', text: 'På et avtalt tidspunkt' },
  { icon: '↻', title: 'Fast', text: 'Hjelp som gjentas' },
] as const;

export const JOB_TYPES = ['Alle jobbtyper', ...SERVICES] as const;

export const FAQ = [
  {
    q: 'Hva betyr de fire kategoriene?',
    a: 'Akutthjelp er for oppgaver som haster med en gang. Snarest er for hjelp så fort som mulig. Planlagt er for jobber på et avtalt tidspunkt. Fast er for oppgaver som gjentas, for eksempel ukentlig gressklipping. Kategorien er et ønske om tidspunkt, ikke en garanti for at en hjelper er tilgjengelig.',
  },
  {
    q: 'Trenger jeg en konto?',
    a: 'Nei. Du kan legge ut jobber og gi bud uten innlogging. Mine jobber og bud gjenkjennes i nettleseren du bruker. Hvis du sletter nettleserdata eller bruker en annen enhet, har du ikke tilgang til å administrere dem der.',
  },
  {
    q: 'Hvordan fungerer budrunden?',
    a: 'Du legger ut en jobb med budsjett og budfrist. Hjelpere sender tilbud med pris og melding. Du velger selv hvilket bud du vil akseptere – det trenger ikke være det billigste.',
  },
  {
    q: 'Hvilke jobber kan jeg legge ut?',
    a: 'Hagearbeid, gressklipping, dekkskift, bæring, snømåking, handling og enkle småjobber. Beskriv utstyr og erfaring som kreves, slik at en passende hjelper kan gi bud.',
  },
  {
    q: 'Hvordan avtaler vi betaling og tidspunkt?',
    a: 'Avtal tidspunkt, oppgavens omfang, kontaktmåte og betaling direkte før jobben starter. Nettsiden håndterer oppdrag og bud, men tar ikke imot betaling. Del ikke privat adresse eller telefonnummer i den åpne jobbteksten.',
  },
  {
    q: 'Hva bør en ung hjelper tenke på?',
    a: 'Velg oppgaver du har erfaring og riktig utstyr til. Avklar med en foresatt når det er relevant. Oppgaver som dekkskift må utføres av noen med nødvendig kompetanse.',
  },
] as const;
