import type { Stage } from './stages';

export type RoleStageId = Stage['id'];

export type Role = {
  id: string;
  name: string;
  oneLiner: string;
  funFact: string;
  stage: RoleStageId;
};

export const roles: Role[] = [
  {
    id: 'gaffer',
    name: 'Gaffer',
    oneLiner: 'The boss of all the lights on set.',
    funFact:
      'Nothing to do with grandads. The name comes from the long hooked pole — a "gaff" — that gaffers used to use to adjust hot stage lights from below.',
    stage: 'prod',
  },
  {
    id: 'best-boy',
    name: 'Best Boy',
    oneLiner: "The Gaffer's right hand. Runs the lighting crew so the Gaffer can focus on the look.",
    funFact:
      "Can be any age, any gender. The job has been called 'Best Boy' since the silent-film days — and nobody has bothered to change it.",
    stage: 'prod',
  },
  {
    id: 'foley',
    name: 'Foley Artist',
    oneLiner: 'Recreates every footstep, punch, sip and rustle in the entire film, by hand.',
    funFact:
      'Most of the sounds you hear in films were never actually recorded on set. A Foley artist made them later — in a studio, with a pile of weird props.',
    stage: 'post',
  },
  {
    id: 'stunt-coord',
    name: 'Stunt Coordinator',
    oneLiner: 'Designs every fight, fall and car crash so nobody actually gets hurt.',
    funFact:
      'They plan stunts on paper for weeks before anyone moves. The most dangerous thing on set is the thing nobody rehearsed.',
    stage: 'prod',
  },
  {
    id: 'storyboard',
    name: 'Storyboard Artist',
    oneLiner: 'Draws the entire film as a comic book before a single shot is filmed.',
    funFact:
      'Pixar storyboards every film three or four times before they even start animating. If the comic version is boring, the film will be too.',
    stage: 'pre',
  },
  {
    id: 'colourist',
    name: 'Colourist',
    oneLiner: 'Repaints every frame of the film to set the mood — warm and golden, or cold and blue.',
    funFact:
      "Two films can use exactly the same camera and look totally different because of the colourist. It's why Wes Anderson films feel like Wes Anderson films.",
    stage: 'post',
  },
  {
    id: 'greensman',
    name: 'Greensman',
    oneLiner: 'In charge of every plant, leaf, hedge and tree the camera sees.',
    funFact:
      "When a film needs a forest in the middle of a car park, the greensman makes the forest. They have to make sure each leaf doesn't move between takes.",
    stage: 'pre',
  },
  {
    id: 'scriptie',
    name: 'Script Supervisor',
    oneLiner: 'Watches every single take and notes if anything moves, changes or goes wrong.',
    funFact:
      "If a character has a half-eaten apple in one shot and a whole apple in the next, the scriptie missed something — and the audience always notices. They almost never miss anything.",
    stage: 'prod',
  },
  {
    id: 'boom',
    name: 'Boom Operator',
    oneLiner: 'Holds a long fluffy microphone above the actors, just out of frame, all day.',
    funFact:
      "It's harder than it looks. They have to keep the mic close enough to record clearly, but never let it dip into the picture. Their arms are absolutely jacked.",
    stage: 'prod',
  },
  {
    id: 'vfx',
    name: 'VFX Compositor',
    oneLiner: 'Takes the green-screen footage and paints in dragons, explosions and entire planets.',
    funFact:
      "The Mandalorian's deserts and snowy mountains are mostly giant LED screens with VFX painted onto them in real time. The actors really are standing on Tatooine — sort of.",
    stage: 'post',
  },
  {
    id: 'casting',
    name: 'Casting Director',
    oneLiner: 'Watches thousands of auditions to find the exact right person for every part.',
    funFact:
      'They sometimes look at 5,000 actors for one role. They are paid to spot the person nobody else has thought of yet.',
    stage: 'pre',
  },
  {
    id: 'distributor',
    name: 'Film Distributor',
    oneLiner: "Decides which cinemas show the film, when, and in which countries — basically the film's manager.",
    funFact:
      "A film can be brilliant and still flop because it came out the same weekend as a Marvel movie. Distributors stare at calendars all day.",
    stage: 'dist',
  },
];
