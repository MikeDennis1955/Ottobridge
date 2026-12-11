// The home page groups lessons into four menus. Lesson numbers refer to CATALOG in lessons.ts.
// planned: lessons not yet written, shown as "Coming soon". topics: a plain list (Advanced, for now).
export interface Menu { key: string; title: string; goal: string; lessons: number[]; planned?: string[]; topics?: string[] }

export const MENUS: Menu[] = [
  {
    key: 'beginning', title: 'Beginning',
    goal: 'The classic way to bid and play: four-card majors and strong two-bids, the style most of us learned around the kitchen table. When you finish these lessons you should be able to sit down at a party or rubber-bridge game and hold your own. You will count your points, open and respond, find a fit and settle on a sensible contract, and get into the auction when the opponents open. As declarer you will make a plan before you play, count your winners and losers, set up long suits, and take a finesse. No conventions except one, the takeout double: everything else you bid means what it says.',
    lessons: [1, 2, 3, 4, 13],
    planned: ['Card Combinations'],
  },
  {
    key: 'int-bidding', title: 'Intermediate Bidding',
    goal: 'For players who want to try duplicate or play with a regular partner at a club. We add Stayman, switch to five-card majors, and add the other conventions you will see on almost every convention card. Each lesson adds to our system card, and the ☰ menu shows the card as it stands at that lesson. When you finish, you should be able to fill out a standard convention card with a partner, understand the opponents\' bids, and handle the auctions that come up at a club game.',
    lessons: [8, 5, 7, 9, 10],
    planned: ['Conventional Doubles', 'Slam Bidding'],
  },
  {
    key: 'int-play', title: 'Intermediate Play',
    goal: 'Better declarer play and defense: handling the trump suit, choosing an opening lead, and defending as a partnership. These lessons assume the full intermediate system, so you can take them in any order, whenever you like. If a hand uses a bid you haven\'t studied yet, a note explains it. When you finish, you should be able to look at the whole hand before you play to the first trick, as declarer or defender, and choose a line rather than just the next card.',
    lessons: [6, 11, 12],
    planned: ['Defensive Card Play'],
  },
  {
    key: 'advanced', title: 'Advanced Topics',
    goal: 'For players comfortable with everything above. These lessons are not written yet; here is what we have in mind.',
    lessons: [],
    topics: ['Limit raises and Jacoby 2NT', 'Double Trouble: negative, responsive and support doubles', 'The Compleat Notrump: Texas transfers and Smolen', 'Two-suited hands: Michaels, Unusual Notrump, Cappelletti', 'Artificial forcing bids: new minor forcing, fourth suit forcing', 'Inverted minors', 'Lebensohl', 'The weak no-trump', 'A survey of bidding systems: Standard American, 2/1, strong club, Acol', 'Advanced play: strip and throw-in, squeezes, trump coups'],
  },
];
