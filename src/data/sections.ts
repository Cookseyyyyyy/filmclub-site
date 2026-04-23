export type Reveal = { label?: string; value: string };

export type FoleyPair = { object: string; emoji: string; sound: string };

export type IdeaBank = { label: string; values: string[] };

export type Section =
  | {
      id: string;
      number: number;
      kind: 'title';
      title: string;
      subtitle?: string;
      tagline?: string;
    }
  | {
      id: string;
      number: number;
      kind: 'reveal';
      eyebrow?: string;
      question: string;
      lead?: string;
      reveals: Reveal[];
      revealLabel?: string;
    }
  | {
      id: string;
      number: number;
      kind: 'chips';
      eyebrow?: string;
      question: string;
      chips: string[];
      footer?: string;
    }
  | {
      id: string;
      number: number;
      kind: 'video';
      eyebrow?: string;
      title: string;
      src: string;
      credit: string;
    }
  | {
      id: string;
      number: number;
      kind: 'numberGuess';
      eyebrow?: string;
      question: string;
      lead?: string;
      answer: string;
      caption?: string;
      comparison?: string;
    }
  | {
      id: string;
      number: number;
      kind: 'stages';
      eyebrow?: string;
      title: string;
      lead: string;
    }
  | {
      id: string;
      number: number;
      kind: 'roles';
      eyebrow?: string;
      title: string;
      lead: string;
    }
  | {
      id: string;
      number: number;
      kind: 'idea';
      eyebrow?: string;
      title: string;
      banks: IdeaBank[];
      reveal: string;
    }
  | {
      id: string;
      number: number;
      kind: 'foley';
      eyebrow?: string;
      title: string;
      lead: string;
      pairs: FoleyPair[];
    }
  | {
      id: string;
      number: number;
      kind: 'posters';
      eyebrow?: string;
      title: string;
      items: { src: string; caption: string; credit: string }[];
    }
  | {
      id: string;
      number: number;
      kind: 'discussion';
      eyebrow?: string;
      title: string;
      prompts: string[];
    }
  | {
      id: string;
      number: number;
      kind: 'closing';
      eyebrow?: string;
      title: string;
      src: string;
      credit: string;
      thanks?: string;
    };

export const sections: Section[] = [
  {
    id: 'title',
    number: 1,
    kind: 'title',
    title: 'Careers in Film',
    subtitle: 'Film Club',
    tagline: 'A look behind the camera, beside it, and miles away from it.',
  },
  {
    id: 'what-do-you-want-to-be',
    number: 2,
    kind: 'reveal',
    eyebrow: 'Question 01',
    question: 'What do you want to be when you grow up?',
    lead: 'These are the most popular career choices for kids your age in the UK. Have a guess at the top one before clicking.',
    reveals: [
      { label: '01', value: 'Computer Game Designer  —  15%' },
      { label: '02', value: 'Scientist  —  12%' },
      { label: '03', value: 'Vet  —  12%' },
      { label: '04', value: 'Emergency Services  —  10%' },
      { label: '05', value: 'Actor / Actress  —  9%' },
    ],
    revealLabel: 'Reveal the list',
  },
  {
    id: 'your-skills',
    number: 3,
    kind: 'chips',
    eyebrow: 'Question 02',
    question: 'What are you actually good at?',
    chips: ['Maths', 'Art & Design', 'Acting', 'Writing', 'Building things', 'Music', 'Solving puzzles', 'Being organised'],
    footer: 'Pick the skills that sound like you. Every single one is used by somebody on a film set — see the matching jobs below.',
  },
  {
    id: 'how-many-people',
    number: 4,
    kind: 'numberGuess',
    eyebrow: 'Question 03',
    question: 'How many people worked on Muppets Most Wanted?',
    lead: 'Estimate first. Bigger than you think? Smaller?',
    answer: '1,200',
    caption: 'One thousand two hundred people. From writers and stunt riggers to caterers and accountants.',
    comparison: "That's roughly 40 classrooms of you — or about half your whole school filling up the cinema, twice over.",
  },
  {
    id: 'video-big-house',
    number: 5,
    kind: 'video',
    eyebrow: 'Watch',
    title: 'Welcome to the Big House',
    src: '/media/big-house.mp4',
    credit: 'Property of Disney © 2014. All rights reserved.',
  },
  {
    id: 'stages',
    number: 6,
    kind: 'stages',
    eyebrow: 'How it works',
    title: 'The five stages of making a film',
    lead: 'Every film moves through these stages. Click each one to see who turns up to work.',
  },
  {
    id: 'roles',
    number: 7,
    kind: 'roles',
    eyebrow: 'The good stuff',
    title: "Jobs you've probably never heard of",
    lead: 'Real jobs on real films. Tap a card to find out what they actually do.',
  },
  {
    id: 'idea',
    number: 8,
    kind: 'idea',
    eyebrow: 'Question 04',
    title: 'It all starts with an idea',
    banks: [
      {
        label: 'Who?',
        values: ['A zombie', 'A wizard', 'A detective', 'A dragon', 'A babysitter', 'A werewolf', 'A robot', 'A grumpy chef'],
      },
      {
        label: 'Meets?',
        values: [
          'a donkey',
          'a chicken',
          'an alien',
          'a superhero',
          'a talking cat',
          'a pirate',
          'a ghost',
          'a tiny dinosaur',
        ],
      },
      {
        label: 'Where?',
        values: [
          'in a forest',
          'in a swimming pool',
          'on the moon',
          'in a haunted school',
          'on a pirate ship',
          'in a library',
          'inside a video game',
          'on a runaway train',
        ],
      },
      {
        label: 'When?',
        values: [
          'on a sunny day',
          'at midnight',
          'during a thunderstorm',
          'on the last day of school',
          'in the year 3024',
          'on Christmas morning',
          'on a school trip',
        ],
      },
    ],
    reveal: 'Would you laugh, or would you scream? Every great film begins with a "what if?".',
  },
  {
    id: 'video-foley',
    number: 9,
    kind: 'video',
    eyebrow: 'Watch',
    title: 'The Secret World of Foley',
    src: '/media/foley.mp4',
    credit: 'Property of Third Man Films © 2014. All rights reserved.',
  },
  {
    id: 'foley-grid',
    number: 10,
    kind: 'foley',
    eyebrow: 'Question 05',
    title: 'Guess the sound from the everyday object',
    lead: 'Foley artists make almost every sound in a film using bits and bobs from a shed. Tap each card to flip it and see what each object actually sounds like on screen.',
    pairs: [
      { object: 'A pair of jeans', emoji: '👖', sound: 'Sails on a boat / washing on a line / a flag in the wind' },
      { object: 'Coconut shells', emoji: '🥥', sound: 'A horse galloping' },
      { object: 'A stick of celery', emoji: '🥬', sound: 'Bones breaking (yikes)' },
      { object: 'Cornflour in a leather pouch', emoji: '👞', sound: 'Footsteps crunching in fresh snow' },
      { object: 'Cellophane wrappers', emoji: '🔥', sound: 'A roaring fire crackling' },
      { object: 'A watermelon', emoji: '🍉', sound: 'A heavy punch landing (ouch)' },
      { object: 'A pair of leather gloves', emoji: '🧤', sound: 'Bird wings flapping' },
      { object: 'An umbrella, opened slowly', emoji: '☂️', sound: 'A bow being drawn / an arrow flying' },
    ],
  },
  {
    id: 'posters-trad',
    number: 11,
    kind: 'posters',
    eyebrow: 'Animation',
    title: 'Traditional animation — drawn frame by frame',
    items: [
      {
        src: '/media/posters/spirited-away.jpg',
        caption: 'Spirited Away',
        credit: 'Property of Buena Vista © 2001. All rights reserved.',
      },
      {
        src: '/media/posters/fantasia.jpg',
        caption: 'Fantasia',
        credit: 'Property of Disney © 1999. All rights reserved.',
      },
    ],
  },
  {
    id: 'posters-stop',
    number: 12,
    kind: 'posters',
    eyebrow: 'Animation',
    title: 'Stop motion — moved a tiny bit, photographed, repeated',
    items: [
      {
        src: '/media/posters/mr-fox.jpg',
        caption: 'Fantastic Mr Fox',
        credit: 'Property of 20th Century Fox © 2009. All rights reserved.',
      },
      {
        src: '/media/posters/boxtrolls.jpg',
        caption: 'The Boxtrolls',
        credit: 'Property of Focus Features © 2014. All rights reserved.',
      },
    ],
  },
  {
    id: 'posters-merida',
    number: 13,
    kind: 'posters',
    eyebrow: 'Costume',
    title: 'Costume — Merida from Brave',
    items: [
      {
        src: '/media/posters/merida.png',
        caption: 'Even an animated character needs a costume designer.',
        credit: 'Property of Buena Vista © 2012. All rights reserved.',
      },
    ],
  },
  {
    id: 'video-wet-dress',
    number: 14,
    kind: 'video',
    eyebrow: 'Watch',
    title: 'Wet dress tailoring',
    src: '/media/wet-dress.mp4',
    credit: 'Property of Buena Vista © 2012. All rights reserved.',
  },
  {
    id: 'discussion',
    number: 15,
    kind: 'discussion',
    eyebrow: 'In pairs',
    title: 'So… what do you reckon?',
    prompts: [
      'Do you think you would like to work in the film industry when you are older?',
      'Which career interests you the most?',
      'What can you do now to work towards your goal?',
    ],
  },
  {
    id: 'closing',
    number: 16,
    kind: 'closing',
    eyebrow: 'And finally',
    title: 'Zombie Fairy',
    src: '/media/zombie-fairy.m4v',
    credit:
      'Commissioned by Into Film, made by Aardman, co-funded by IPO and produced in partnership with the Industry Trust © 2014. All rights reserved.',
    thanks: 'See you next week.',
  },
];
