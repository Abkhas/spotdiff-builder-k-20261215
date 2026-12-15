// THE TWO AQUARIUMS — data. Every count shown in the game is computed
// from these tables, never typed twice: 6 halls x 3 tanks = 18 tanks,
// 12 changed details a tank + 16 finale lies = 232, 10 honest lookalike
// fish a tank = 180 lookalikes, 20 change classes.
export const HALLS = [
  { name: 'Coral Court',  icon: 'coral',  water: ['#7fd4e8', '#1b7fa8'], sand: '#f2dfae', accent: '#ff7a59' },
  { name: 'Turtle Bay',   icon: 'turtle', water: ['#8fe3c0', '#178a6b'], sand: '#f4e3b2', accent: '#ffb84d' },
  { name: 'Jelly Drift',  icon: 'jelly',  water: ['#b7a6f2', '#4a3f9e'], sand: '#e8ddc0', accent: '#ff9fd0' },
  { name: 'Wreck Reef',   icon: 'wreck',  water: ['#6fb7d9', '#155e86'], sand: '#ecd9a4', accent: '#e4572e' },
  { name: 'Pearl Grotto', icon: 'pearl',  water: ['#9fd8e0', '#1f7a8c'], sand: '#f6ead0', accent: '#f2c14e' },
  { name: 'Midnight Deep',icon: 'moon',   water: ['#3a5a9e', '#101f4a'], sand: '#cbb98e', accent: '#7fe8d8' },
];
export const TANKS_PER_HALL = 3;
export const FINALE_LIES = 16;
export const LOOKALIKES_PER_TANK = 10;
export const CLASSES = [
  'sign letter', 'turtle shell star', 'diver lamp', 'octopus hat',
  'treasure chest lid', 'seahorse colour', 'jellyfish glow',
  'castle window light', 'wreck flag colour', 'crab claw',
  'water gauge degrees', 'oyster pearl', 'starfish arms',
  'bubble column', 'lantern flame', 'anchor rope', 'coral branch',
  'fish stripe', 'plaque number', 'visitor scarf',
];
// The 12 anchors of a tank. x/y are panel-normalised; the same big
// object sits in both pictures with exactly one detail off.
export const DIFFS = [
  { x: .50, y: .10, r: .11, label: 'the sign',        sentence: 'The sign reads CORAL COURT — in the twin, CORAL COVRT.' },
  { x: .24, y: .30, r: .12, label: 'the turtle',      sentence: 'The turtle lost the gold star on her shell.' },
  { x: .78, y: .26, r: .11, label: 'the diver',       sentence: 'The diver\'s lamp went out in the twin.' },
  { x: .86, y: .72, r: .11, label: 'the octopus',     sentence: 'The octopus is wearing a sailor hat in the twin.' },
  { x: .62, y: .82, r: .11, label: 'the chest',       sentence: 'The treasure chest stands open, pearls spilling.' },
  { x: .12, y: .58, r: .09, label: 'the seahorse',    sentence: 'The seahorse turned from gold to pink.' },
  { x: .40, y: .20, r: .10, label: 'the jellyfish',   sentence: 'One jellyfish stopped glowing.' },
  { x: .50, y: .62, r: .11, label: 'the castle',      sentence: 'The sand-castle window is lit in the twin.' },
  { x: .30, y: .78, r: .11, label: 'the wreck flag',  sentence: 'The wreck\'s flag changed from red to teal.' },
  { x: .08, y: .86, r: .09, label: 'the crab',        sentence: 'The crab raised one claw to wave.' },
  { x: .93, y: .42, r: .08, label: 'the gauge',       sentence: 'The water gauge climbed from 18 to 23 degrees.' },
  { x: .70, y: .55, r: .09, label: 'the oyster',      sentence: 'The oyster\'s pearl is gone in the twin.' },
];
export const COUNTS = {
  halls: HALLS.length,
  tanks: HALLS.length * TANKS_PER_HALL,
  perTank: DIFFS.length,
  changed: HALLS.length * TANKS_PER_HALL * DIFFS.length + FINALE_LIES,
  lookalikes: HALLS.length * TANKS_PER_HALL * LOOKALIKES_PER_TANK,
  classes: CLASSES.length,
};
export const SUSPECTS = [
  { name: 'Mara the keeper', price: 900,  note: 'feeds the turtles at dawn', guilty: false },
  { name: 'Old Fen, night diver', price: 600, note: 'his lamp was dry', guilty: true },
  { name: 'The octopus', price: 300, note: 'already wearing the hat', guilty: false },
];
