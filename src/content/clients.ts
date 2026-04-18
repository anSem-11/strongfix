export type Client = {
  id: string
  name: string
  logoSrc: string | null // TODO: заменить на реальный логотип
}

export const CLIENTS: Client[] = [
  { id: 'client-01', name: 'FitZone СПб',         logoSrc: null }, // TODO: заменить на реальный логотип
  { id: 'client-02', name: 'SportLife',            logoSrc: null }, // TODO: заменить на реальный логотип
  { id: 'client-03', name: 'GymHub',               logoSrc: null }, // TODO: заменить на реальный логотип
  { id: 'client-04', name: 'Клуб Атлет',           logoSrc: null }, // TODO: заменить на реальный логотип
  { id: 'client-05', name: 'ProFitness',           logoSrc: null }, // TODO: заменить на реальный логотип
  { id: 'client-06', name: 'SportsWorld',          logoSrc: null }, // TODO: заменить на реальный логотип
]
