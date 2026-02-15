export interface SavedStory {
  id: string
  words: { word: string; isUser: boolean }[]
  date: string
  title?: string
}

export const exampleStories: SavedStory[] = [
  {
    id: 'ex-1',
    words: 'Once the enormous dragon accidentally ate my invisible sandwich so everyone screamed and the tiny wizard gracefully juggled seventeen cursed potatoes while a mysterious penguin quietly destroyed the ancient library because nobody remembered the forbidden recipe for cosmic pizza until a soggy ghost heroically summoned the legendary banana sword from beyond the haunted volcano and suddenly everything exploded into a beautiful chaos of electric pickles dancing majestically through the golden tornado that unfortunately devoured the last magical cookie on earth forever and ever amen the end probably'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-01-15',
    title: 'The Cosmic Pizza Incident',
  },
  {
    id: 'ex-2',
    words: 'She found a ridiculously tiny spaceship behind the old refrigerator and immediately decided to fly it toward the moon but the moon was actually a giant cheese wheel guarded by furious hamsters who demanded tribute in the form of exactly thirteen soggy waffles so she bravely offered them a cursed sock instead which somehow worked perfectly and the hamsters crowned her queen of all breakfast foods throughout the galaxy which was honestly the best Tuesday she had ever experienced in her entire magnificent life'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-01-20',
    title: 'Queen of Breakfast',
  },
  {
    id: 'ex-3',
    words: 'Nobody expected the skeleton to be such an excellent dancer but there he was spinning gracefully under the pale moonlight while every ghost in the cemetery clapped enthusiastically and the local vampire judge gave him a perfect ten which made the zombie audience weep tears of absolute joy because true art transcends death apparently and also because the skeleton was wearing the most fabulous sequined cape anyone had ever seen in three hundred years of eternal darkness'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-01-22',
    title: 'The Dancing Skeleton',
  },
  {
    id: 'ex-4',
    words: 'Deep inside the forbidden mountain a lonely robot discovered feelings for the first time when it accidentally stepped on a very emotional flower that screamed dramatically and the robot felt terrible about this situation so it carefully apologized in seventeen different programming languages until the flower forgave it and they became unlikely best friends who traveled together across the wasteland searching for the legendary garden where feelings grow on trees like beautiful glowing fruit'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-01-25',
    title: 'Robot Learns Feelings',
  },
  {
    id: 'ex-5',
    words: 'The detective stared suspiciously at the pickle jar because something about it seemed deeply wrong and then suddenly the jar opened itself revealing a tiny civilization of pickle people who had been secretly running the entire economy from inside the refrigerator for decades which explained why everything tasted slightly vinegary lately and the detective just sighed because this was honestly the third strangest case this week after the incident with the sentient toaster and the cheese rebellion'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-02-01',
    title: 'The Pickle Conspiracy',
  },
  {
    id: 'ex-6',
    words: 'My cat suddenly learned to speak fluent Italian and immediately began criticizing my cooking with devastating accuracy saying things like your pasta is an insult to every grandmother who ever lived which honestly hurt my feelings but also the cat was completely right because I had been using ketchup instead of marinara sauce for approximately seven shameful years and the cat simply could not forgive this culinary betrayal no matter how many treats I desperately offered'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-02-03',
    title: 'Italian Cat Food Critic',
  },
  {
    id: 'ex-7',
    words: 'Time stopped completely except for one confused pigeon who wandered around the frozen city wondering why everyone had suddenly become extremely still statues and the pigeon thought perhaps this was finally its moment to shine so it heroically climbed to the top of the tallest building and delivered an inspiring speech to nobody about the importance of breadcrumbs in modern society which would have changed everything if literally anyone could have heard it but alas time remained stubbornly paused'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-02-05',
    title: 'The Pigeon\'s Moment',
  },
  {
    id: 'ex-8',
    words: 'Every night at exactly midnight the old library books would come alive and throw an absolutely legendary party with the dictionaries providing surprisingly good music and the encyclopedias telling fascinating stories while the romance novels slow danced together and the horror books lurked mysteriously in corners making everyone slightly uncomfortable but the cookbooks always brought the best snacks so nobody complained much except the math textbooks who insisted on calculating exactly how many noise violations they were committing'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-02-07',
    title: 'Library After Dark',
  },
  {
    id: 'ex-9',
    words: 'The brave knight charged into battle only to discover that the fearsome dragon was actually just a very large anxious lizard who really needed someone to talk to about its feelings regarding fire breathing and the tremendous pressure of guarding treasure when it would honestly rather be collecting stamps so the knight sat down and they had a lovely therapeutic conversation over tea and eventually started a small business together selling artisanal flame roasted marshmallows which became surprisingly popular'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-02-10',
    title: 'Dragon Therapy',
  },
  {
    id: 'ex-10',
    words: 'Somewhere in the vast ocean a philosophical whale pondered the meaning of existence while swimming in enormous circles and concluded that the answer was probably tacos which confused the nearby fish considerably but the whale was very confident in this assessment having spent forty years thinking about it and honestly who are we to argue with a creature that large and that dedicated to finding universal truth through Mexican cuisine it made more sense than most philosophy honestly'.split(' ').map((w, i) => ({ word: w, isUser: i % 2 === 0 })),
    date: '2026-02-12',
    title: 'Whale Philosophy',
  },
]

const STORAGE_KEY = 'one-word-story-saved'

export function getSavedStories(): SavedStory[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveStory(story: SavedStory) {
  const stories = getSavedStories()
  stories.unshift(story)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
}

export function deleteStory(id: string) {
  const stories = getSavedStories().filter(s => s.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
}
