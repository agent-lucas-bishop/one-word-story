// Parts of speech tagging + word generation engine

export type POS = 'noun' | 'verb' | 'adj' | 'adv' | 'det' | 'prep' | 'conj' | 'pron' | 'intj'

// Transition probabilities: after POS X, what POS is likely next?
const transitions: Record<POS, { pos: POS; weight: number }[]> = {
  noun: [
    { pos: 'verb', weight: 40 },
    { pos: 'conj', weight: 15 },
    { pos: 'prep', weight: 20 },
    { pos: 'adv', weight: 5 },
    { pos: 'noun', weight: 10 },
    { pos: 'adj', weight: 10 },
  ],
  verb: [
    { pos: 'det', weight: 20 },
    { pos: 'adv', weight: 15 },
    { pos: 'adj', weight: 15 },
    { pos: 'noun', weight: 15 },
    { pos: 'prep', weight: 15 },
    { pos: 'pron', weight: 10 },
    { pos: 'conj', weight: 10 },
  ],
  adj: [
    { pos: 'noun', weight: 60 },
    { pos: 'adj', weight: 15 },
    { pos: 'conj', weight: 10 },
    { pos: 'verb', weight: 15 },
  ],
  adv: [
    { pos: 'verb', weight: 50 },
    { pos: 'adj', weight: 25 },
    { pos: 'adv', weight: 10 },
    { pos: 'prep', weight: 15 },
  ],
  det: [
    { pos: 'noun', weight: 50 },
    { pos: 'adj', weight: 45 },
    { pos: 'adv', weight: 5 },
  ],
  prep: [
    { pos: 'det', weight: 35 },
    { pos: 'noun', weight: 25 },
    { pos: 'adj', weight: 15 },
    { pos: 'pron', weight: 15 },
    { pos: 'adv', weight: 10 },
  ],
  conj: [
    { pos: 'det', weight: 25 },
    { pos: 'pron', weight: 20 },
    { pos: 'noun', weight: 20 },
    { pos: 'adj', weight: 15 },
    { pos: 'adv', weight: 10 },
    { pos: 'verb', weight: 10 },
  ],
  pron: [
    { pos: 'verb', weight: 60 },
    { pos: 'adv', weight: 15 },
    { pos: 'conj', weight: 10 },
    { pos: 'prep', weight: 15 },
  ],
  intj: [
    { pos: 'det', weight: 20 },
    { pos: 'pron', weight: 25 },
    { pos: 'noun', weight: 20 },
    { pos: 'adj', weight: 15 },
    { pos: 'verb', weight: 20 },
  ],
}

// Word lists by POS
const words: Record<POS, string[]> = {
  noun: [
    'dragon', 'cat', 'wizard', 'moon', 'banana', 'ghost', 'pirate', 'robot',
    'unicorn', 'potato', 'sword', 'castle', 'ocean', 'mountain', 'pizza',
    'dinosaur', 'spaceship', 'garden', 'library', 'shadow', 'thunder',
    'pickle', 'penguin', 'volcano', 'forest', 'cookie', 'skeleton',
    'detective', 'sandwich', 'tornado', 'treasure', 'goblin', 'prince',
    'queen', 'kingdom', 'bridge', 'river', 'secret', 'monster', 'dream',
    'chicken', 'wizard', 'storm', 'island', 'clock', 'mirror', 'candle',
    'shoes', 'breakfast', 'hamster', 'galaxy', 'darkness', 'destiny',
    'cheese', 'adventure', 'nightmare', 'music', 'warrior', 'flame',
    'truth', 'legend', 'chaos', 'journey', 'mystery', 'power', 'battle',
    'friendship', 'dog', 'time', 'world', 'story', 'door', 'heart',
    'voice', 'hand', 'eye', 'road', 'light', 'house', 'thing', 'nothing',
  ],
  verb: [
    'exploded', 'danced', 'whispered', 'flew', 'screamed', 'vanished',
    'discovered', 'attacked', 'summoned', 'devoured', 'transformed',
    'juggled', 'questioned', 'loved', 'destroyed', 'created', 'forgot',
    'remembered', 'chased', 'escaped', 'found', 'lost', 'became',
    'fought', 'sang', 'cried', 'laughed', 'ran', 'jumped', 'fell',
    'opened', 'closed', 'began', 'ended', 'wanted', 'needed', 'knew',
    'believed', 'feared', 'hoped', 'tried', 'failed', 'succeeded',
    'ate', 'slept', 'woke', 'grabbed', 'threw', 'caught', 'built',
    'burned', 'melted', 'froze', 'grew', 'shrank', 'appeared',
    'is', 'was', 'were', 'has', 'had', 'could', 'would', 'should',
    'might', 'will', 'can', 'must', 'decided', 'started', 'stopped',
  ],
  adj: [
    'enormous', 'tiny', 'mysterious', 'ancient', 'cursed', 'magical',
    'dangerous', 'invisible', 'ridiculous', 'beautiful', 'terrible',
    'haunted', 'legendary', 'forbidden', 'cosmic', 'spicy', 'soggy',
    'electric', 'furious', 'gentle', 'brave', 'dark', 'bright',
    'silent', 'loud', 'strange', 'normal', 'wild', 'calm', 'frozen',
    'burning', 'golden', 'silver', 'broken', 'perfect', 'last',
    'first', 'great', 'small', 'old', 'new', 'good', 'bad', 'long',
    'every', 'other', 'whole', 'certain', 'final', 'ultimate',
  ],
  adv: [
    'suddenly', 'quietly', 'violently', 'gracefully', 'unfortunately',
    'heroically', 'suspiciously', 'dramatically', 'accidentally',
    'desperately', 'majestically', 'chaotically', 'probably', 'never',
    'always', 'sometimes', 'very', 'really', 'almost', 'completely',
    'exactly', 'finally', 'slowly', 'quickly', 'gently', 'badly',
    'well', 'just', 'still', 'even', 'only', 'also', 'then', 'now',
    'here', 'there', 'already', 'soon', 'forever', 'absolutely',
  ],
  det: [
    'the', 'a', 'an', 'the', 'the', 'a', 'this', 'that', 'every',
    'no', 'some', 'my', 'your', 'his', 'her', 'their', 'our', 'one',
  ],
  prep: [
    'in', 'on', 'under', 'behind', 'above', 'through', 'with',
    'without', 'between', 'beyond', 'inside', 'outside', 'near',
    'across', 'into', 'from', 'toward', 'against', 'of', 'for',
    'about', 'after', 'before', 'during', 'until', 'around', 'upon',
    'like', 'over', 'to', 'at', 'by',
  ],
  conj: [
    'and', 'but', 'so', 'yet', 'because', 'although', 'while',
    'when', 'before', 'after', 'if', 'unless', 'until', 'or', 'then',
  ],
  pron: [
    'he', 'she', 'it', 'they', 'we', 'I', 'you', 'someone',
    'nobody', 'everyone', 'something', 'nothing', 'everything',
    'who', 'what', 'that', 'this', 'himself', 'herself', 'itself',
  ],
  intj: [
    'suddenly', 'meanwhile', 'alas', 'behold', 'wait', 'oh', 'well',
  ],
}

// Simple lookup: try to guess POS of a user-typed word
const knownWords: Map<string, POS> = new Map()
for (const [pos, list] of Object.entries(words)) {
  for (const w of list) {
    knownWords.set(w.toLowerCase(), pos as POS)
  }
}

// Common words POS hints
const commonPOS: [RegExp, POS][] = [
  [/^(the|a|an|this|that|these|those|my|your|his|her|its|our|their|some|any|no|every|each|all|both|few|many|much|most|several|enough)$/i, 'det'],
  [/^(i|me|you|he|him|she|her|it|we|us|they|them|who|whom|what|which|that|myself|yourself|himself|herself|itself|ourselves|themselves|someone|anyone|everyone|nobody|something|anything|everything|nothing)$/i, 'pron'],
  [/^(is|am|are|was|were|be|been|being|have|has|had|do|does|did|will|would|shall|should|can|could|may|might|must|need|dare|ought|go|goes|went|gone|come|came|say|said|get|got|make|made|know|knew|think|thought|take|took|see|saw|want|wanted|give|gave|find|found|tell|told|ask|asked|seem|seemed|feel|felt|try|tried|leave|left|call|called|run|ran|keep|kept|let|put|begin|began|show|showed|hear|heard|play|played|move|moved|live|lived|believe|believed|bring|brought|happen|happened|write|wrote|sit|sat|stand|stood|lose|lost|pay|paid|meet|met|include|included|continue|continued|set|learn|learned|change|changed|lead|led|understand|understood|watch|watched|follow|followed|stop|stopped|create|created|speak|spoke|read|allow|allowed|add|added|grow|grew|open|opened|walk|walked|win|won|offer|offered|remember|remembered|love|loved|consider|considered|appear|appeared|buy|bought|wait|waited|serve|served|die|died|send|sent|expect|expected|build|built|stay|stayed|fall|fell|cut|reach|reached|kill|killed|remain|remained|suggest|suggested|raise|raised|pass|passed|sell|sold|require|required|report|reported|decide|decided|pull|pulled|eat|ate|fought|fight|sang|sing|danced|dance|jumped|jump|screamed|scream|exploded|explode|vanished|vanish|discovered|discover|attacked|attack|summoned|summon|devoured|devour|transformed|transform|destroyed|destroy|escaped|escape|laughed|laugh|cried|cry)$/i, 'verb'],
  [/^(in|on|at|to|for|with|from|by|about|into|through|during|before|after|above|below|between|under|over|against|along|around|behind|beside|beyond|down|inside|near|off|onto|out|outside|past|toward|towards|up|upon|within|without|across|among|except|like|of|until|since|than)$/i, 'prep'],
  [/^(and|but|or|nor|so|yet|for|because|although|though|while|whereas|if|unless|until|when|whenever|where|wherever|since|after|before|as|once|than|that|whether)$/i, 'conj'],
  [/ly$/i, 'adv'],
  [/ing$/i, 'verb'],
  [/ed$/i, 'verb'],
  [/(tion|sion|ment|ness|ity|ence|ance|ism|ist|er|or|ar|ure|age|dom|ship|hood|ling|let)$/i, 'noun'],
  [/(ous|ful|less|ive|able|ible|al|ial|ical|ish|like|ly|ant|ent|ary|ory)$/i, 'adj'],
]

export function guessPOS(word: string): POS {
  const lower = word.toLowerCase().trim()
  const known = knownWords.get(lower)
  if (known) return known
  for (const [re, pos] of commonPOS) {
    if (re.test(lower)) return pos
  }
  return 'noun' // default assumption
}

function weightedRandom<T extends { weight: number }>(items: T[]): T {
  const total = items.reduce((s, i) => s + i.weight, 0)
  let r = Math.random() * total
  for (const item of items) {
    r -= item.weight
    if (r <= 0) return item
  }
  return items[items.length - 1]
}

function pickWord(pos: POS, avoid: Set<string>): string {
  const list = words[pos]
  // Try to avoid recent words
  const filtered = list.filter(w => !avoid.has(w.toLowerCase()))
  const pool = filtered.length > 0 ? filtered : list
  return pool[Math.floor(Math.random() * pool.length)]
}

export function generateWord(previousWords: { word: string; pos: POS }[]): string {
  const lastPOS = previousWords.length > 0
    ? previousWords[previousWords.length - 1].pos
    : 'intj'

  const trans = transitions[lastPOS] || transitions.noun
  const nextPOS = weightedRandom(trans).pos

  // Avoid repeating last 5 words
  const recent = new Set(previousWords.slice(-5).map(w => w.word.toLowerCase()))
  return pickWord(nextPOS, recent)
}

export function generateNudges(previousWords: { word: string; pos: POS }[]): string[] {
  const suggestions: string[] = []
  const used = new Set<string>()
  while (suggestions.length < 3) {
    const w = generateWord(previousWords)
    if (!used.has(w)) {
      used.add(w)
      suggestions.push(w)
    }
  }
  return suggestions
}
