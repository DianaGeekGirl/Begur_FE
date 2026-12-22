/** Named photo slots. Replace the file under public/photos, or change the path here. Page layout stays the same. */
export const photos = {
  homeBlossom: '/photos/blossom.jpg',
  homeForest: '/photos/forest.jpg',
  homeLand: '/photos/land-pond.jpg',
  homePeople: '/photos/people.jpg',
  homeGreen: '/photos/green-coffee.png',
  homeYields: '/photos/yields-card.jpg',
  landHero: '/photos/land.jpg',
  landFalls: '/photos/land-falls.jpg',
  landGathering: '/photos/land-gathering.jpg',
  landPath: '/photos/land-path.jpg',
  peopleHero: '/photos/people.jpg',
  peopleHall: '/photos/people-hall.jpg',
  peopleCourtyard: '/photos/people-courtyard.jpg',
  peopleTheyyamLeft: '/photos/people-theyyam-a.jpg',
  peopleTheyyamRight: '/photos/people-theyyam-b.jpg',
  peopleDance: '/photos/people-dance.jpg',
  storyHero: '/photos/story.jpg',
  storyStore: '/photos/story-store.jpg',
  storyMill: '/photos/story-mill.jpg',
  green: '/photos/green-coffee.png',
  yields: '/photos/yields-interior.jpg',
  roasted: '/photos/roasted.jpg',
  sacks: '/photos/sacks.jpg',
  training: '/photos/training.jpg',
  lab: '/photos/lab.jpg',
  grove: '/photos/summersky-estate.jpg',
  groveCanopy: '/photos/grove-canopy.jpg',
  contact: '/photos/contact.jpg',
} as const

export function photoBackground(src: string) {
  return `url("${src}")`
}
