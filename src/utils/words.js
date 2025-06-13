export const WORDS = [
  'BRICK',
  'DREAM',
  'CLOUD',
  'FAITH',
  'HOUSE',
  'JELLY',
  'LUNCH',
  'MOUSE',
  'NIGHT',
  'OLIVE',
  'PARTY',
  'MONEY',
  'QUICK',
  'ROAST',
  'SHINE',
  'QUEEN',
  'RADIO',
  'SMILE',
  'TRAIN',
  'UNITY',
  'VOWEL',
  'WRIST',
  'YIELD'
];

export const getRandomWord = () => {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}; 