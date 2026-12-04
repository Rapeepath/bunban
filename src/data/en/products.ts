import type { ProductText } from '../../lib/types'

/** English text for each product, keyed by slug. Same rules as the Thai: sato copy stays factual. */
export const PRODUCTS_EN: Record<string, ProductText> = {
  'sato-rd6': {
    name: 'Sato RD6',
    summary: 'Sato (Isan fermented rice liquor) made from RD6 sticky rice with a family-recipe look-pang starter, left unfiltered.',
    style: 'Naturally fermented sato, unfiltered',
    facts: [
      { label: 'Type', value: 'Fermented liquor (sato type)' },
      { label: 'Alcohol', value: '8% ABV' },
      { label: 'Net volume', value: '500 ml' },
      { label: 'Rice', value: 'RD6 sticky rice from a network of rice farmers in Khon Kaen province' },
      { label: 'Fermentation', value: 'About 21 days' },
      { label: 'Appearance', value: 'Cloudy white, with rice sediment settled at the bottom of the bottle' },
    ],
    ingredients: ['RD6 sticky rice', 'Look-pang (rice-flour starter cake)', 'Water'],
    serve: 'Keep refrigerated at 2–6 °C, away from sunlight. Rice sediment is natural in unfiltered sato. Once opened, keep in the fridge and use within 3 days.',
    story: [
      'RD6 is the sticky rice most widely grown in Isan (north-east Thailand), and the rice Isan households steam and eat every day. So this bottle starts with the same rice that goes into the kratip, the woven sticky-rice basket.',
      'The steamed rice is spread out to cool, mixed with look-pang and left to ferment in earthenware jars before the liquid is pressed out. We do not filter out the sediment, so the sato is naturally cloudy.',
    ],
  },
  'sato-khao-kam': {
    name: 'Sato Khao Kam',
    summary: 'Sato (fermented rice liquor) made from khao kam, a black sticky rice. Its deep purple comes from the outer layer of the grain.',
    style: 'Naturally fermented sato, unfiltered',
    facts: [
      { label: 'Type', value: 'Fermented liquor (sato type)' },
      { label: 'Alcohol', value: '9% ABV' },
      { label: 'Net volume', value: '500 ml' },
      { label: 'Rice', value: 'Khao kam (black sticky rice) blended with RD6 sticky rice' },
      { label: 'Fermentation', value: 'About 28 days' },
      { label: 'Appearance', value: 'Deep reddish purple, cloudy, with sediment' },
    ],
    ingredients: ['Khao kam (black sticky rice)', 'RD6 sticky rice', 'Look-pang (rice-flour starter cake)', 'Water'],
    serve: 'Keep refrigerated at 2–6 °C, away from sunlight. The colour may deepen over time. Once opened, use within 3 days.',
    story: [
      'Khao kam is a sticky rice with a purple-black outer layer. The colour of this sato comes entirely from that layer; no colouring is added.',
      'Khao kam is harder to steam than white rice, so we soak it for longer and ferment it about a week longer than the RD6 bottle.',
    ],
  },
  'sato-bottle-ferment': {
    name: 'Sato Bottle-Fermented',
    summary: 'RD6 sticky-rice sato (fermented rice liquor), bottled before fermentation ends, so the bubbles form in the bottle.',
    style: 'Fermentation finished in the bottle, naturally sparkling',
    facts: [
      { label: 'Type', value: 'Fermented liquor (sato type)' },
      { label: 'Alcohol', value: '6% ABV' },
      { label: 'Net volume', value: '330 ml' },
      { label: 'Rice', value: 'RD6 sticky rice' },
      { label: 'Fermentation', value: '14 days in the jar, then a further 14 days in the bottle' },
      { label: 'Appearance', value: 'Cloudy white, sparkling, high pressure in the bottle' },
    ],
    ingredients: ['RD6 sticky rice', 'Look-pang (rice-flour starter cake)', 'Water'],
    serve: 'Chill for at least 6 hours before opening. Stand the bottle upright so the sediment settles at the bottom. Open the cap slowly, pointing the neck away from yourself and others.',
    story: [
      'Bottle-fermented sato is bottled before the yeast has finished working, so the gas it produces is trapped in the bottle as bubbles.',
      'This means each batch differs slightly. We note the temperature and the bottling date on the label of every bottle.',
    ],
  },
  'sato-mak-mao': {
    name: 'Sato Mak Mao',
    summary: 'RD6 sticky-rice sato (fermented rice liquor), fermented together with ripe mak mao berries.',
    style: 'Sato fermented with fruit',
    facts: [
      { label: 'Type', value: 'Fermented liquor (sato type)' },
      { label: 'Alcohol', value: '7% ABV' },
      { label: 'Net volume', value: '330 ml' },
      { label: 'Main ingredients', value: 'RD6 sticky rice and ripe mak mao berries' },
      { label: 'Fermentation', value: 'About 21 days' },
      { label: 'Appearance', value: 'Ruby red, slightly cloudy' },
    ],
    ingredients: ['RD6 sticky rice', 'Mak mao (wild berry)', 'Look-pang (rice-flour starter cake)', 'Water'],
    serve: 'Keep refrigerated at 2–6 °C, away from sunlight. Once opened, use within 3 days.',
    story: [
      'Mak mao is a wild fruit that ripens at the end of the rainy season, as the cool season begins. The ripe berries are purple-black, sour and slightly astringent.',
      'We add the berries with the rice on the first day of fermentation. The red colour comes from the berry skins.',
    ],
  },

  // Thung Hom: the alcohol-free line
  'mak-mao-soda': {
    name: 'Mak Mao Soda',
    summary: 'Mak mao berry juice topped up with soda. Alcohol-free.',
    style: 'Sparkling fruit juice',
    facts: [
      { label: 'Brand', value: 'Thung Hom' },
      { label: 'Net volume', value: '330 ml (can)' },
      { label: 'Alcohol', value: 'None (0%)' },
      { label: 'Fruit juice', value: '20% mak mao juice' },
      { label: 'Sugar', value: '12 g per can' },
    ],
    ingredients: ['Water', 'Mak mao juice', 'Cane sugar', 'Carbon dioxide'],
    serve: 'Chill and drink from the can, or pour into a glass over ice.',
    story: [
      'Mak mao is a wild berry of the Phu Phan hills in Isan (north-east Thailand). The ripe fruit is sour and slightly astringent, with a deep reddish-purple colour.',
      'We press the berries for their juice and add soda, for a sour, fizzy drink that holds its own beside strongly flavoured Isan food.',
    ],
  },
  'lemongrass-pandan-soda': {
    name: 'Lemongrass Pandan Soda',
    summary: 'Lemongrass and pandan leaves boiled together, then topped up with soda. Lightly sweetened.',
    style: 'Sparkling herbal drink',
    facts: [
      { label: 'Brand', value: 'Thung Hom' },
      { label: 'Net volume', value: '330 ml (can)' },
      { label: 'Alcohol', value: 'None (0%)' },
      { label: 'Sugar', value: '8 g per can' },
    ],
    ingredients: ['Water', 'Lemongrass', 'Pandan leaves', 'Cane sugar', 'Carbon dioxide'],
    serve: 'Serve chilled, or pour into a glass over ice with a thin slice of lime.',
    story: [
      'Nearly every home in Isan (north-east Thailand) grows lemongrass and pandan beside the kitchen. Boiled together, they give a familiar, fragrant scent.',
      'We boil fresh herbs for every batch, then add just enough soda for a light fizz. It is not too sweet.',
    ],
  },
  'germinated-rice-drink': {
    name: 'Germinated Rice Drink',
    summary: 'A drink of germinated jasmine brown rice, silky in texture, with its sweetness from the rice.',
    style: 'Grain drink',
    facts: [
      { label: 'Brand', value: 'Thung Hom' },
      { label: 'Net volume', value: '250 ml (glass bottle)' },
      { label: 'Alcohol', value: 'None (0%)' },
      { label: 'Rice', value: 'Germinated Hom Mali (jasmine) brown rice' },
      { label: 'Storage', value: 'Keep refrigerated at all times; keeps for 7 days' },
    ],
    ingredients: ['Germinated jasmine brown rice', 'Water', 'Cane sugar', 'A pinch of salt'],
    serve: 'Shake the bottle before drinking. Keep refrigerated at all times.',
    story: [
      'Brown rice soaked until tiny roots begin to sprout turns sweeter and softer. We grind the sprouted rice with water, then boil it until cooked.',
      'Most of the sweetness comes from the rice itself, so we add only a little sugar.',
    ],
  },
  'butterfly-pea-lime': {
    name: 'Butterfly Pea Lime',
    summary: 'Butterfly pea flower and lime. It turns from blue to purple when shaken.',
    style: 'Herbal drink',
    facts: [
      { label: 'Brand', value: 'Thung Hom' },
      { label: 'Net volume', value: '250 ml (glass bottle)' },
      { label: 'Alcohol', value: 'None (0%)' },
      { label: 'Storage', value: 'Refrigerated; keeps for 10 days' },
    ],
    ingredients: ['Water', 'Butterfly pea flowers', 'Lime juice', 'Honey'],
    serve: 'The lime juice sits in a separate layer on top. Shake before drinking and watch the colour change.',
    story: [
      'The blue of butterfly pea flowers turns purple when it meets the acid in lime. We bottle the two as separate layers, so whoever drinks it sees the colour change as they shake it.',
    ],
  },

  // Merchandise
  'khit-tee': {
    name: 'Khit Flower Tee',
    summary: 'Cotton T-shirt with the khit dok kaeo flower pattern screen-printed across the chest.',
    style: 'T-shirt',
    facts: [
      { label: 'Fabric', value: '100% cotton, 180 gsm' },
      { label: 'Sizes', value: 'S, M, L, XL, 2XL' },
      { label: 'Colour', value: 'Dark indigo' },
      { label: 'Print', value: 'Water-based ink in pink and turmeric yellow' },
    ],
    ingredients: [],
    story: [
      'Dok kaeo, the flower, is a basic pattern in khit weaving (the Isan craft of weaving patterns into cloth thread by thread), and one of the first that weavers learn. We enlarged it so every square of the thread grid shows.',
    ],
  },
  'indigo-tote': {
    name: 'Indigo Hook Tote',
    summary: 'Indigo-dyed cotton tote embroidered with the hook pattern, sized to fit a kratip (sticky-rice basket).',
    style: 'Tote bag',
    facts: [
      { label: 'Fabric', value: 'Hand-woven, indigo-dyed cotton' },
      { label: 'Size', value: '36 × 40 cm, 60 cm handles' },
      { label: 'Note', value: 'Indigo cloth may lose some colour in the first wash. Wash separately.' },
    ],
    ingredients: [],
    story: [
      'The indigo-dyed cotton comes from a weaving group in Isan (north-east Thailand). Each bag differs slightly in shade, depending on the dye batch.',
    ],
  },
  'pha-khao-ma': {
    name: 'Pha Khao Ma',
    summary: 'A long, hand-woven pha khao ma (checked cotton cloth) in pink and indigo.',
    style: 'Checked cotton cloth',
    facts: [
      { label: 'Fabric', value: 'Hand-woven cotton' },
      { label: 'Size', value: '80 × 180 cm' },
      { label: 'Colours', value: 'Pink, indigo, turmeric yellow' },
    ],
    ingredients: [],
    story: [
      'A pha khao ma has many uses: a head wrap, a mat to sit on at meals, a cloth for bundling things up. We chose pink and indigo, the main colours of this website.',
    ],
  },
  'khit-stickers': {
    name: 'Khit Sticker Sheet',
    summary: 'Waterproof die-cut stickers in 6 khit patterns.',
    style: 'Stickers',
    facts: [
      { label: 'Sheet size', value: 'A6' },
      { label: 'Material', value: 'Waterproof vinyl' },
      { label: 'Patterns', value: 'Diamond, flower (dok kaeo), heart, naga, hook, rice grain' },
    ],
    ingredients: [],
    story: [
      'Every pattern on this sheet is one used across this website, drawn on the same thread grid as khit weaving, the Isan way of weaving patterns into cloth.',
    ],
  },
}
