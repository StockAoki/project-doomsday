/* Datos de los seis Avengers originales (compartidos por varias escenas). */

export type HeroId = 'iron-man' | 'cap' | 'thor' | 'hulk' | 'widow' | 'hawkeye'

export interface Hero {
  id: HeroId
  alias: string
  name: string
  color: string
}

export const HEROES: Record<HeroId, Hero> = {
  'iron-man': { id: 'iron-man', alias: 'Iron Man', name: 'Tony Stark', color: '#E0A42B' },
  cap: { id: 'cap', alias: 'Capitán América', name: 'Steve Rogers', color: '#5B8CFF' },
  thor: { id: 'thor', alias: 'Thor', name: 'Hijo de Odín', color: '#9FD3FF' },
  hulk: { id: 'hulk', alias: 'Hulk', name: 'Bruce Banner', color: '#7CFF4F' },
  widow: { id: 'widow', alias: 'Black Widow', name: 'Natasha Romanoff', color: '#FF5A5F' },
  hawkeye: { id: 'hawkeye', alias: 'Hawkeye', name: 'Clint Barton', color: '#B48CFF' },
}

export const HERO_ORDER: HeroId[] = ['iron-man', 'cap', 'thor', 'hulk', 'widow', 'hawkeye']
