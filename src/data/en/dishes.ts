import type { DishText } from '../../lib/types'

/** English text for each dish, keyed by dish id */
export const DISHES_EN: Record<string, DishText> = {
  'som-tam': {
    name: 'Som tam',
    taste: ['Hot', 'Sour', 'Salty'],
    note: 'Green papaya salad pounded in a mortar: tam pu (with salted crab), tam pla ra (with fermented fish) or tam Thai. Chilli heat and sourness lead.',
    why: {
      'mak-mao-soda': 'Sour meets sour: mak mao goes the same way as the lime in the mortar, and the soda bubbles help rinse away the chilli heat.',
      'butterfly-pea-lime': 'The sweetness of the honey rests the tongue between hot mouthfuls.',
      'sato-rd6': 'The same principle as a sweet drink beside hot food: the sweetness of the rice rests the tongue from the chilli.',
    },
  },
  larb: {
    name: 'Larb moo',
    taste: ['Hot', 'Toasted rice', 'Sour'],
    note: 'Minced pork salad. Toasted ground rice and chilli flakes give the charred, toasty aroma at the heart of the dish.',
    why: {
      'mak-mao-soda': 'The astringency of mak mao cuts through the pork fat, and its sourness matches the lime.',
      'sato-rd6': 'The rice aroma of the sato belongs to the same family as the toasted rice in the larb.',
      'sato-mak-mao': 'Sour matches sour, and the astringency offsets the richness.',
    },
  },
  'gai-yang': {
    name: 'Gai yang',
    taste: ['Smoky', 'Rich', 'Lightly salty'],
    note: 'Grilled chicken with crackling skin and the scent of charcoal smoke, dipped in a sweet-sour jaew (dipping sauce).',
    why: {
      'lemongrass-pandan-soda': 'Lemongrass and pandan are already in the chicken marinade, and the bubbles help with the fatty skin.',
      'germinated-rice-drink': 'The gentle rice flavour suits chicken that is not chilli-hot, and anyone who can\'t take chilli.',
      'sato-khao-kam': 'The heavier body of the khao kam sato meets the smokiness and the fat.',
      'sato-bottle-ferment': 'The bubbles help rinse the fat of the chicken skin from the mouth.',
    },
  },
  'sai-krok': {
    name: 'Sai krok Isan',
    taste: ['Sour', 'Rich', 'Garlicky'],
    note: 'Isan fermented pork sausage, sour from fermentation, eaten with shredded ginger, fresh chillies and cabbage.',
    why: {
      'mak-mao-soda': 'The fizz and the fruit\'s sourness match a sausage fermented until sour.',
      'sato-bottle-ferment': 'Fermented beside fermented, and the bubbles cut through the fat of the minced pork.',
      'sato-khao-kam': 'The deep rice flavour stands up to the garlic and the fat.',
    },
  },
  'nam-tok': {
    name: 'Kor moo yang',
    taste: ['Smoky', 'Rich', 'Hot jaew'],
    note: 'Grilled pork neck: marinated, charcoal-grilled until the edges char, then sliced and dipped in dried-chilli jaew.',
    why: {
      'lemongrass-pandan-soda': 'The lemongrass and the soda bubbles help cut through the fatty pork neck.',
      'sato-khao-kam': 'Its heavier body matches thick slices of grilled pork.',
      'sato-mak-mao': 'The sourness of the mak mao berries matches the sour, hot jaew.',
    },
  },
  jaew: {
    name: 'Jaew with vegetables',
    taste: ['Salty', 'Savoury', 'Hot'],
    note: 'A small bowl of chilli dip with a full plate of fresh vegetables, eaten with sticky rice. The salty, savoury depth comes from pla ra (fermented fish) or kapi (shrimp paste).',
    why: {
      'butterfly-pea-lime': 'Its bright sweet-sour flavour gives a rest from the strong saltiness of the chilli dip.',
      'sato-rd6': 'The sweetness of the rice partners the salty, savoury dip, just as sticky rice does in every mouthful.',
    },
  },
  'tom-saep': {
    name: 'Tom saep',
    taste: ['Hot', 'Sour', 'Steaming'],
    note: 'A clear, boldly seasoned soup, fragrant with galangal, lemongrass, makrut lime leaves and toasted dried chillies.',
    why: {
      'lemongrass-pandan-soda': 'The same herbs as in the pot, but cold and fizzy.',
      'sato-bottle-ferment': 'The bubbles and the cold contrast with the hot, spicy broth.',
    },
  },
  'khao-niao-mamuang': {
    name: 'Khao niao mamuang',
    taste: ['Sweet', 'Rich coconut'],
    note: 'Mango sticky rice, the sweet that ends the meal: ripe mango with sticky rice soaked in sweetened coconut cream.',
    why: {
      'germinated-rice-drink': 'Rice with rice. Its light sweetness doesn\'t compete with the sweetness of the mango.',
      'sato-mak-mao': 'The sour, astringent edge cuts the sweet richness of the coconut cream.',
    },
  },
}

/** English flavour principles, same order as PRINCIPLES in ../dishes.ts */
export const PRINCIPLES_EN: { title: string; text: string }[] = [
  { title: 'Heat needs a rest', text: 'A little sweetness cools a chilli-hot tongue. That is why people in Isan eat sticky rice with som tam.' },
  { title: 'Sour meets sour', text: 'A dish soured with lime or by fermentation sits well with a drink of similar sourness.' },
  { title: 'Bubbles lift fat', text: 'Fizz helps rinse the fat of grilled chicken skin and grilled pork from the mouth.' },
  { title: 'Rice with rice', text: 'The rice aroma in a drink pairs naturally with the toasted rice and sticky rice on the plate.' },
]
