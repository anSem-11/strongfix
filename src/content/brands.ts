export type Brand = {
  id: string
  name: string
  logoSrc: string | null // TODO: заменить на реальный логотип
  category: 'cardio' | 'strength' | 'functional'
}

export const BRANDS: Brand[] = [
  { id: 'technogym',      name: 'Technogym',       logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'matrix',         name: 'Matrix',          logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'precor',         name: 'Precor',          logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'life-fitness',   name: 'Life Fitness',    logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'hammer',         name: 'Hammer Strength', logoSrc: null, category: 'strength' },    // TODO: заменить на реальный логотип
  { id: 'cybex',          name: 'Cybex',           logoSrc: null, category: 'strength' },    // TODO: заменить на реальный логотип
  { id: 'stairmaster',    name: 'StairMaster',     logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'star-trac',      name: 'Star Trac',       logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'sole',           name: 'Sole',            logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'true-fitness',   name: 'True Fitness',    logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'nautilus',       name: 'Nautilus',        logoSrc: null, category: 'strength' },    // TODO: заменить на реальный логотип
  { id: 'body-solid',     name: 'Body-Solid',      logoSrc: null, category: 'strength' },    // TODO: заменить на реальный логотип
  { id: 'vasil',          name: 'Vasil',           logoSrc: null, category: 'strength' },    // TODO: заменить на реальный логотип
  { id: 'bh-fitness',     name: 'BH Fitness',      logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'spirit',         name: 'Spirit Fitness',  logoSrc: null, category: 'cardio' },      // TODO: заменить на реальный логотип
  { id: 'impulse',        name: 'Impulse',         logoSrc: null, category: 'strength' },    // TODO: заменить на реальный логотип
  { id: 'freemotion',     name: 'Freemotion',      logoSrc: null, category: 'functional' },  // TODO: заменить на реальный логотип
]
