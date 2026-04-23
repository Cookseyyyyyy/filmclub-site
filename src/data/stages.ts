export type Stage = {
  id: string;
  number: number;
  title: string;
  blurb: string;
  jobs: string[];
};

export const stages: Stage[] = [
  {
    id: 'rd',
    number: 1,
    title: 'Research & Development',
    blurb: 'Where the idea is born. People work out what the film could be and whether it can be made at all.',
    jobs: ['Screenwriter', 'Producer', 'Script Editor'],
  },
  {
    id: 'pre',
    number: 2,
    title: 'Pre-production',
    blurb: 'Planning everything before a single frame is shot — locations, sets, costumes, casting, schedules.',
    jobs: [
      'Director',
      'Producer',
      'Location Manager',
      'Art Designer',
      'Costume Supervisor',
      'Casting Director',
      'Storyboard Artist',
    ],
  },
  {
    id: 'prod',
    number: 3,
    title: 'Production',
    blurb: 'Filming! The on-set crew make the shots happen, day after day.',
    jobs: [
      'Director',
      'Director of Photography (DoP)',
      'Camera Assistant',
      'Gaffer',
      'Boom Operator',
      'Carpenter',
      'Prop Master',
      'Script Supervisor',
      'Actors',
    ],
  },
  {
    id: 'post',
    number: 4,
    title: 'Post-production',
    blurb: 'After filming, the footage is edited, sound is added, and visual effects bring everything to life.',
    jobs: [
      'Editor',
      'Sound Designer',
      'Foley Artist',
      'Composer',
      'Colour Grader',
      'VFX Compositor',
    ],
  },
  {
    id: 'dist',
    number: 5,
    title: 'Distribution & Exhibition',
    blurb: 'Getting the finished film to audiences — cinemas, streaming, marketing, and press.',
    jobs: ['Film Distributor', 'Press Manager', 'Marketing Manager', 'Cinema Programmer'],
  },
];
