// The touge campaign: thirty nights in five chapters, each one a place, a person and something to prove.
// from: corner number where the run starts, len: metres. kind score = beat a number, battle = beat the person.
const p = (n, car, look, up, pace, skill) => ({ n, car, look, up, pace, skill });
export const RIVALS = {
  nonna: p('Turbo Nonna', 'moka', { paint: 10, fin: 0, liv: 1, livc: 0, wing: 1, rim: 0, rimc: 2, glow: 2 }, {}, 0.86, 0.5),
  gino: p('Gino Freno', 'moka', { paint: 5, fin: 1, liv: 2, livc: 7, wing: 1, rim: 1, glow: 3 }, {}, 0.9, 0.56),
  vespa: p('La Vespa', 'sfoglia', { paint: 3, fin: 0, liv: 6, livc: 13, rim: 2, rimc: 4, glow: 2 }, {}, 0.95, 0.62),
  tonno: p('Il Tonno', 'diavoletto', { paint: 6, fin: 1, liv: 3, livc: 10, wing: 1, wide: 1, rim: 3, rimc: 3, glow: 4 }, {}, 0.98, 0.68),
  zanzara: p('Zanzara', 'sfoglia', { paint: 9, fin: 3, liv: 5, livc: 10, wing: 2, wide: 1, rim: 4, rimc: 5, glow: 7, smoke: 6 }, {}, 1.02, 0.74),
  toro: p('Don Toro', 'bisonte', { paint: 13, fin: 0, liv: 1, livc: 2, wide: 1, rim: 5, rimc: 2, glow: 1 }, {}, 1.04, 0.78),
  neve: p('Neve', 'shogun', { paint: 10, fin: 3, liv: 0, wing: 2, wide: 1, rim: 1, rimc: 3, glow: 4, smoke: 4 }, {}, 1.08, 0.83),
  fumo: p('Fumo', 'shogun', { paint: 12, fin: 2, liv: 2, livc: 8, wing: 3, wide: 1, rim: 5, rimc: 4, glow: 6, smoke: 5 }, {}, 1.12, 0.88),
  lupo: p('Il Lupo', 'fulmine', { paint: 11, fin: 1, liv: 5, livc: 0, wing: 0, rim: 2, rimc: 4, glow: 5 }, {}, 1.16, 0.93),
  conte: p('Il Conte', 'fulmine', { paint: 13, fin: 3, liv: 4, livc: 2, wing: 0, wide: 1, rim: 4, rimc: 2, glow: 1, smoke: 2, flame: 2 }, {}, 1.22, 1),
  foglia: p('Foglia Rossa', 'diavoletto', { paint: 0, fin: 1, liv: 2, livc: 0, wing: 1, wide: 1, rim: 2, rimc: 4, glow: 1 }, {}, 1.06, 0.8),
  ramen: p('Ramen Ryu', 'moka', { paint: 7, fin: 0, liv: 4, livc: 10, wing: 2, wide: 1, rim: 0, rimc: 3, glow: 3, smoke: 2 }, {}, 1.05, 0.8),
  neko: p('Neko', 'sfoglia', { paint: 8, fin: 3, liv: 6, livc: 0, wing: 1, wide: 1, rim: 4, rimc: 2, glow: 7, smoke: 6 }, {}, 1.09, 0.85),
  regina: p('Regina Neon', 'shogun', { paint: 9, fin: 3, liv: 5, livc: 4, wing: 3, wide: 1, rim: 5, rimc: 5, glow: 6, smoke: 6, flame: 1 }, {}, 1.14, 0.92),
  gladia: p('Il Gladiatore', 'bisonte', { paint: 5, fin: 2, liv: 1, livc: 13, wide: 1, rim: 1, rimc: 2, glow: 1 }, {}, 1.1, 0.86),
  nonno: p('Nonno Sandalo', 'moka', { paint: 2, fin: 0, liv: 3, livc: 2, wing: 0, rim: 1, rimc: 0, glow: 2 }, {}, 1.08, 0.84),
  serpe: p('Serpente', 'sfoglia', { paint: 4, fin: 1, liv: 4, livc: 6, wing: 2, wide: 1, rim: 3, rimc: 3, glow: 5, smoke: 3 }, {}, 1.12, 0.89),
  sceriffo: p('Lo Sceriffo', 'bisonte', { paint: 10, fin: 0, liv: 6, livc: 13, wide: 1, rim: 5, rimc: 3, glow: 4 }, {}, 1.12, 0.88),
  gondola: p('Il Gondoliere', 'diavoletto', { paint: 13, fin: 0, liv: 5, livc: 1, wing: 1, wide: 1, rim: 4, rimc: 2, glow: 2, smoke: 1 }, {}, 1.13, 0.9),
  cesare: p('Cesare', 'fulmine', { paint: 0, fin: 1, liv: 1, livc: 2, wing: 0, rim: 1, rimc: 2, glow: 1, flame: 1 }, {}, 1.17, 0.94),
  valanga: p('Valanga', 'shogun', { paint: 10, fin: 1, liv: 4, livc: 6, wing: 2, wide: 1, rim: 2, rimc: 0, glow: 4, smoke: 4 }, {}, 1.15, 0.92),
  orso: p('L’Orso', 'bisonte', { paint: 11, fin: 2, liv: 3, livc: 10, wide: 1, rim: 0, rimc: 4, glow: 4, smoke: 4 }, {}, 1.14, 0.91),
  maschera: p('La Maschera', 'sfoglia', { paint: 13, fin: 2, liv: 2, livc: 2, wing: 3, wide: 1, rim: 3, rimc: 2, glow: 6, smoke: 6 }, {}, 1.16, 0.94),
  doge: p('Il Doge', 'fulmine', { paint: 8, fin: 3, liv: 4, livc: 2, wing: 0, wide: 1, rim: 5, rimc: 2, glow: 6, flame: 2 }, {}, 1.19, 0.97),
  brace: p('Brace', 'diavoletto', { paint: 1, fin: 2, liv: 5, livc: 0, wing: 2, wide: 1, rim: 2, rimc: 4, glow: 1, smoke: 2, flame: 1 }, {}, 1.17, 0.95),
  cenere: p('Cenere', 'shogun', { paint: 12, fin: 2, liv: 5, livc: 1, wing: 3, wide: 1, rim: 4, rimc: 4, glow: 1, smoke: 5, flame: 1 }, {}, 1.19, 0.97),
  diavolo: p('Il Diavolo', 'fulmine', { paint: 0, fin: 3, liv: 5, livc: 13, wing: 0, wide: 1, rim: 4, rimc: 4, glow: 1, smoke: 2, flame: 2 }, {}, 1.25, 1),
};
export const STAGES = [
  { n: ['First snow on the tyres', 'Prima neve sulle gomme'], map: 'ciliegio', time: 'sunset', from: 0.4, len: 1150, kind: 'score', goal: 8000, clips: 1, st: [4000, 1], cash: 900, q: ['Show me you can get it sideways and I will let you up the hill.', 'Fammi vedere che la metti di traverso e ti lascio salire.'], who: 'nonna' },
  { n: ['Harbour rent', 'L’affitto del porto'], map: 'porto', time: 'sunset', from: 0.3, len: 1500, kind: 'battle', st: 0.55, cash: 1300, q: ['These containers have eaten better cars than yours.', 'Questi container hanno mangiato auto migliori della tua.'], who: 'gino' },
  { n: ['Seafront sting', 'Puntura sul lungomare'], map: 'neon', time: 'sunset', from: 0.25, len: 1400, kind: 'battle', gain: 1.4, st: 0.55, cash: 1800, q: ['You are loud. I am quick.', 'Tu fai rumore. Io vado forte.'], who: 'vespa' },
  { n: ['Hairpin tax', 'La tassa dei tornanti'], map: 'stelvino', time: 'dawn', from: 1, len: 1500, kind: 'score', goal: 28000, clips: 4, st: [18000, 3], cash: 2400, q: ['Every red mark on that road is a toll. Pay four.', 'Ogni segno rosso su quella strada è un pedaggio. Pagane quattro.'], who: 'tonno' },
  { n: ['Blossom flick', 'Colpo di ciliegio'], map: 'ciliegio', time: 'dawn', from: 7.4, len: 1500, kind: 'battle', gain: 0.36, st: 1.5, cash: 3200, q: ['Across the bridge, no brakes. Keep up.', 'Oltre il ponte, senza freni. Stammi dietro.'], who: 'zanzara' },
  { n: ['The roof deck', 'Il tetto'], map: 'neon', time: 'sunset', from: 5, len: 1700, kind: 'battle', gain: 2.4, st: 0.16, cash: 4200, q: ['Seven litres. I do not need corners, but I like them.', 'Sette litri. Le curve non mi servono, però mi piacciono.'], who: 'toro' },
  { n: ['White line', 'Linea bianca'], map: 'stelvino', time: 'night', from: 12, len: 1700, kind: 'battle', gain: 1.3, st: 0.36, cash: 5500, q: ['Through the tunnel and down the far side. Quietly.', 'Dentro la galleria e giù dall’altra parte. In silenzio.'], who: 'neve' },
  { n: ['Ghost ship', 'Nave fantasma'], map: 'porto', time: 'dawn', from: 6, len: 1789, kind: 'score', goal: 60000, clips: 6, st: [22000, 4], cash: 7000, q: ['Nobody sees me coming. Try leaving some smoke for yourself.', 'Nessuno mi vede arrivare. Prova a lasciare un po’ di fumo anche tu.'], who: 'fumo' },
  { n: ['The wolf downhill', 'Il lupo in discesa'], map: 'stelvino', time: 'sunset', from: 15, len: 1900, kind: 'battle', st: 0.56, cash: 9000, q: ['The mountain is mine from here to the river.', 'La montagna è mia da qui al fiume.'], who: 'lupo' },
  { n: ['One last lap', 'Un ultimo giro'], map: 'ciliegio', time: 'night', from: 0.4, len: 2479, kind: 'battle', gain: 0.85, st: 0.6, cash: 15000, q: ['I have never lost up here. Do not make a habit of it.', 'Quassù non ho mai perso. Non farci l’abitudine.'], who: 'conte' },
  // From here a rival's strength is written as the points it should finish with, par: [drift handling, street handling].
  // The run measures how the rival drives that road before the lights go green, so the number holds on any road.
  // kind race = a full grid. with: the others on it, top: the place that is good enough.
  { n: ['Leaves on the line', 'Foglie sulla linea'], map: 'autunno', time: 'sunset', from: 0.4, len: 1500, kind: 'battle', par: [32000, 28000], cash: 9500, q: ['The leaves are wet and the corners are long. Lovely, isn’t it?', 'Le foglie sono bagnate e le curve lunghe. Bello, vero?'], who: 'foglia' },
  { n: ['Scramble', 'L’incrocio'], map: 'tokyo', time: 'night', from: 17.6, len: 1500, kind: 'race', top: 2, with: ['zanzara', 'gino'], par: [39000, 34000], cash: 11000, q: ['Three cars, one crossing, two hundred umbrellas. First two eat free.', 'Tre auto, un incrocio, duecento ombrelli. I primi due mangiano gratis.'], who: 'ramen' },
  { n: ['Lantern alley', 'Il vicolo delle lanterne'], map: 'tokyo', time: 'sunset', from: 2.4, len: 1300, kind: 'score', goal: 34000, clips: 4, st: [30000, 3], cash: 11500, q: ['Two cars wide and somebody’s noodles on every corner. Do not spill any.', 'Largo due auto e una ciotola di ramen a ogni angolo. Non versarne.'], who: 'ramen' },
  { n: ['Nine lives', 'Nove vite'], map: 'tokyo', time: 'night', from: 6.5, len: 1700, kind: 'battle', par: [44000, 38000], cash: 12500, q: ['I have crashed here eight times. Tonight I feel lucky.', 'Qui mi sono schiantata otto volte. Stasera mi sento fortunata.'], who: 'neko' },
  { n: ['Queen of the C1', 'La regina della C1'], map: 'tokyo', time: 'night', from: 0.4, len: 2100, kind: 'race', top: 1, with: ['neko', 'fumo', 'ramen'], par: [67000, 58000], cash: 18000, q: ['The expressway closes for me. Not for you.', 'La sopraelevata chiude per me. Non per te.'], who: 'regina' },
  { n: ['Thumbs down', 'Pollice verso'], map: 'roma', time: 'sunset', from: 19.3, len: 1500, kind: 'battle', par: [44000, 38000], cash: 14000, q: ['Twice round the arena. The crowd decides who walks home.', 'Attorno all’arena. Decide il pubblico chi torna a piedi.'], who: 'gladia' },
  { n: ['Cobblestones', 'Sampietrini'], map: 'roma', time: 'dawn', from: 7.3, len: 1500, kind: 'score', goal: 48000, clips: 6, st: [44000, 5], cash: 14500, q: ['I delivered bread on these stones for forty years. Sideways.', 'Su questi sassi ho consegnato il pane per quarant’anni. Di traverso.'], who: 'nonno' },
  { n: ['Rattlesnake', 'Serpente a sonagli'], map: 'canyon', time: 'sunset', from: 0.4, len: 1700, kind: 'battle', par: [53000, 46000], cash: 15500, q: ['You will hear me before you see me.', 'Mi sentirai prima di vedermi.'], who: 'serpe' },
  { n: ['High noon, sort of', 'Mezzogiorno di fuoco'], map: 'canyon', time: 'dawn', from: 7.6, len: 1800, kind: 'race', top: 2, with: ['serpe', 'toro', 'foglia'], par: [62000, 54000], cash: 17000, q: ['This canyon is big enough for four of us. The podium is not.', 'Questa gola è abbastanza grande per quattro. Il podio no.'], who: 'sceriffo' },
  { n: ['All roads lead here', 'Tutte le strade portano qui'], map: 'roma', time: 'night', from: 5.4, len: 2000, kind: 'race', top: 1, with: ['gladia', 'conte', 'nonno'], par: [90000, 78000], cash: 23000, q: ['I came, I saw, I went in backwards.', 'Venni, vidi, entrai di traverso.'], who: 'cesare' },
  { n: ['Black ice', 'Ghiaccio nero'], map: 'gelo', time: 'dawn', from: 0.4, len: 1700, kind: 'score', goal: 60000, clips: 7, st: [54000, 6], cash: 17500, q: ['Brake early up here. Then do not brake at all.', 'Quassù frena presto. Poi non frenare più.'], who: 'orso' },
  { n: ['Avalanche', 'Valanga'], map: 'gelo', time: 'night', from: 8.4, len: 1800, kind: 'battle', par: [71000, 62000], cash: 19000, q: ['I start slow. Then I bring the whole mountain with me.', 'Parto piano. Poi mi porto dietro tutta la montagna.'], who: 'valanga' },
  { n: ['Seven bridges', 'Sette ponti'], map: 'venezia', time: 'sunset', from: 1.4, len: 1500, kind: 'battle', par: [74000, 64000], cash: 20000, q: ['Fall in the canal and I charge you for the ride.', 'Se cadi nel canale ti faccio pagare la corsa.'], who: 'gondola' },
  { n: ['Masked ball', 'Ballo in maschera'], map: 'venezia', time: 'night', from: 5.4, len: 1700, kind: 'race', top: 2, with: ['gondola', 'neve', 'vespa', 'zanzara'], par: [78000, 68000], cash: 22000, q: ['Nobody knows my face. Everybody knows my rear bumper.', 'Nessuno conosce la mia faccia. Tutti conoscono il mio paraurti.'], who: 'maschera' },
  { n: ['The Doge’s lagoon', 'La laguna del Doge'], map: 'venezia', time: 'dawn', from: 14.45, len: 1760, kind: 'race', top: 1, with: ['maschera', 'cesare', 'valanga'], par: [101000, 88000], cash: 30000, q: ['The city is sinking. I intend to be the last thing on it.', 'La città affonda. Io voglio essere l’ultima cosa a galla.'], who: 'doge' },
  { n: ['Hot rubber', 'Gomma bollente'], map: 'vulcano', time: 'sunset', from: 0.4, len: 1700, kind: 'battle', par: [78000, 68000], cash: 23000, q: ['The road melts a little every night. So do the slow ones.', 'La strada si scioglie un po’ ogni notte. Anche i lenti.'], who: 'brace' },
  { n: ['Old friends', 'Vecchi amici'], map: 'stelvino', time: 'dawn', from: 0.4, len: 1900, kind: 'race', top: 1, with: ['neve', 'conte', 'tonno', 'nonna'], par: [97000, 84000], cash: 25000, q: ['We all came back for you. That is not a compliment.', 'Siamo tornati tutti per te. Non è un complimento.'], who: 'lupo' },
  { n: ['Ash Wednesday', 'Mercoledì delle ceneri'], map: 'vulcano', time: 'dawn', from: 8.4, len: 1800, kind: 'score', goal: 70000, clips: 7, st: [54000, 6], cash: 26000, q: ['Red marks between the lava. Miss them and warm your hands.', 'Segni rossi in mezzo alla lava. Mancali e scaldati le mani.'], who: 'cenere' },
  { n: ['Everyone in Tokyo', 'Tutti a Tokyo'], map: 'tokyo', time: 'night', from: 12.4, len: 2100, kind: 'race', top: 1, with: ['cenere', 'neko', 'doge', 'brace'], par: [108000, 94000], cash: 32000, q: ['You took my crown. I took the liberty of inviting everyone.', 'Mi hai preso la corona. Mi sono permessa di invitare tutti.'], who: 'regina' },
  { n: ['Hell of a night', 'Una notte d’inferno'], map: 'vulcano', time: 'night', from: 0.4, len: 2200, kind: 'race', top: 1, with: ['conte', 'cesare', 'doge', 'regina'], par: [132000, 115000], cash: 60000, q: ['Every one of them lost to me first. Now it is your turn.', 'Hanno perso tutti contro di me. Adesso tocca a te.'], who: 'diavolo' },
];
export const CHAP = { 0: ['The old roads', 'Le vecchie strade'], 10: ['Neon and noodles', 'Neon e noodles'], 15: ['Stone and dust', 'Pietra e polvere'], 20: ['Ice and water', 'Ghiaccio e acqua'], 25: ['Fire', 'Fuoco'] };
// Everyone on the grid of a stage, best last. The named rival is worth the full par, the others a little less each.
export function grid(s, help) { if (s.kind === 'score') return []; const m = help ? 0 : 1, L = [s.who, ...(s.with || [])].map((k, i) => ({ ...RIVALS[k], ...(s.par ? { par: s.par[m] * [1, 0.9, 0.8, 0.68, 0.56][i] } : { gain: s.gain, worth: help ? 1 : s.st }) })); return L; }
// st is the same stage on street handling: [points, zones], or how much of the rival's score counts
export const aim = (s, help) => (help || !Array.isArray(s.st) ? { goal: s.goal, clips: s.clips } : { goal: s.st[0], clips: s.st[1] });
export const NEED = { moka: 0, sfoglia: 0, diavoletto: 2, bisonte: 4, shogun: 6, fulmine: 8 }; // stages won before a car can be bought
export const PARTNEED = [0, 0, 3, 6]; // and before the third and fourth level of a part
