export type Brand = {
  id: string
  name: string
  logoSrc: string | null // TODO: заменить на реальный логотип
  category: 'cardio' | 'strength' | 'functional'
}

export const BRANDS: Brand[] = [
  { id: 'technogym',      name: 'Technogym',       logoSrc: '/images/brands/technogym.svg',       category: 'cardio' },
  { id: 'matrix',         name: 'Matrix',          logoSrc: '/images/brands/matrix.avif',          category: 'cardio' },
  { id: 'precor',         name: 'Precor',          logoSrc: '/images/brands/precor.svg',           category: 'cardio' },
  { id: 'life-fitness',   name: 'Life Fitness',    logoSrc: '/images/brands/life-fitness.svg',     category: 'cardio' },
  { id: 'hammer',         name: 'Hammer Strength', logoSrc: '/images/brands/hammer-strength.svg',  category: 'strength' },
  { id: 'cybex',          name: 'Cybex',           logoSrc: '/images/brands/cybex.png',            category: 'strength' },
  { id: 'stairmaster',    name: 'StairMaster',     logoSrc: '/images/brands/stair-master.png',      category: 'cardio' },
  { id: 'star-trac',      name: 'Star Trac',       logoSrc: '/images/brands/startrac.png',         category: 'cardio' },
  { id: 'sole',           name: 'Sole',            logoSrc: '/images/brands/sole.svg',             category: 'cardio' },
  { id: 'true-fitness',   name: 'True Fitness',    logoSrc: '/images/brands/true-fitness.png',     category: 'cardio' },
  { id: 'nautilus',       name: 'Nautilus',        logoSrc: '/images/brands/nautilus.svg',         category: 'strength' },
  { id: 'body-solid',     name: 'Body-Solid',      logoSrc: '/images/brands/body-solid.webp',      category: 'strength' },
  { id: 'vasil',          name: 'Vasil',           logoSrc: '/images/brands/vasil.png',            category: 'strength' },
  { id: 'bh-fitness',     name: 'BH Fitness',      logoSrc: '/images/brands/bh-fitness.png',       category: 'cardio' },
  { id: 'spirit',         name: 'Spirit Fitness',  logoSrc: '/images/brands/spirit.png',           category: 'cardio' },
  { id: 'impulse',        name: 'Impulse',         logoSrc: '/images/brands/impulse.webp',         category: 'strength' },
  { id: 'freemotion',     name: 'Freemotion',      logoSrc: '/images/brands/freemotion.png',       category: 'functional' },
]
