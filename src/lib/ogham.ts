// Ogham letters are groups of one to five strokes along a stem line.
// The word is drawn upright and read from the bottom up, as on the old stones.
// Sides: r = right of the line, l = left of it, x = slanted across it, v = short vowel notch.
type Side = 'r' | 'l' | 'x' | 'v';
const groups: Record<Side, string> = { r: 'blfsn', l: 'hdtcq', x: 'mg?zr', v: 'aouei' };

const strokeGap = 0.34;
const letterGap = 0.8;
const wordGap = 0.9;

/** Strokes for a word. The stem is x = 0, a full stroke is 1 wide, and y runs up from 0 (negative). */
export function oghamStrokes(word: string) {
  const strokes: { x1: number; y1: number; x2: number; y2: number }[] = [];
  let y = 0;
  for (const ch of word) {
    if (ch === ' ') {
      y -= wordGap;
      continue;
    }
    const side = (Object.keys(groups) as Side[]).find((s) => groups[s].includes(ch));
    if (!side) throw new Error(`No Ogham letter for "${ch}"`);
    const count = groups[side].indexOf(ch) + 1;
    for (let i = 0; i < count; i++) {
      const [x1, dy1, x2, dy2] = {
        r: [0, 0, 1, 0],
        l: [-1, 0, 0, 0],
        x: [-1, -0.28, 1, 0.28],
        v: [-0.3, 0, 0.3, 0],
      }[side];
      strokes.push({ x1, y1: y + dy1, x2, y2: y + dy2 });
      y -= strokeGap;
    }
    y -= letterGap - strokeGap;
  }
  return { strokes, length: -y - letterGap };
}
