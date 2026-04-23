// Maps a skill chip label to a list of role ids from src/data/roles.ts.
// Used by ChipsSection to surface real film jobs that match the kid's skills.

export const skillsToRoles: Record<string, string[]> = {
  Maths: ['vfx', 'colourist', 'distributor'],
  'Art & Design': ['storyboard', 'greensman', 'colourist'],
  Acting: ['casting', 'stunt-coord'],
  Writing: ['storyboard', 'scriptie'],
  'Building things': ['greensman', 'gaffer', 'best-boy'],
  Music: ['foley', 'boom'],
  'Solving puzzles': ['vfx', 'scriptie', 'colourist'],
  'Being organised': ['scriptie', 'best-boy', 'casting', 'distributor'],
};
