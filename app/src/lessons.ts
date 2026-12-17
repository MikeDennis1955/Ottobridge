// Lesson text for the student's lesson pages. Mike's text, verbatim from the lesson PDFs,
// split at his own headings and assigned to the concept ids used in the .hand files.
// Blocks: a plain string is a paragraph; {list: [...]} is a bullet list; {h: '...'} a small heading.
export type Block = string | { demo: string } | { list: string[] } | { h: string } | { sub: string } | { pre: string } | { auction: string[] } | { note: string } | { ol: string[] } | { aside: string; text: string[] } | { fold: string; text: string[] }; // aside: a boxed sidebar in Mike's text // auction: calls in order, North deals
export interface Concept { id: string; name: string; quote: string; text: Block[]; practice?: Block[]; part?: string; partIntro?: Block[] } // part: a major heading that opens a group of concepts
export interface Lesson { conceptsSub?: boolean; n: number; title: string; date?: string; introFold?: string; intro: Block[]; concepts: Concept[]; outro?: Block[]; practiceIntro?: Block[]; body?: Block[] } // practiceIntro: lead-in above the Practice button at the end

export const LESSONS: Lesson[] = [
  {
    conceptsSub: true, // Tricks and Trumps are subsections of Play of the Hand
    n: 1, title: 'Tricks and Trumps', date: '10 May 2021',
    intro: [
      { h: 'Goal for Today\'s Lesson' },
      'To learn the basic structure of the play of one hand and master the initial vocabulary of the game. At the end of this lesson, you should have learned enough to watch and make general sense of what is happening in a game, although without any real insight about why players have bid and played as they have.',
      { h: 'Intro' },
      'Bridge is a card game for four players who compete in pairs of two to take as many “tricks” as possible. The game takes many forms (e.g., rubber bridge, Chicago, matchpoint duplicate) that differ primarily in the form of scoring. While these differences are significant, they all share the same format in the play of a single hand at a time.',
      { note: '**Note:** In bridge writing, and in this app, the four players are named for the points of the compass: North, East, South and West. North and South are partners, and so are East and West, so we speak of the North-South (NS) and East-West (EW) pairs. Dealing, bidding and play all go clockwise: North, East, South, West, then North again. In the app you usually sit South, at the bottom of the table, with your partner North across from you.' },
      'In a given hand, one player is the “Dealer”, who distributes the 52 cards from a shuffled deck, dealing one card at a time in a clockwise fashion with the cards face-down (in duplicate formats, hands are pre-dealt and the role of dealer is limited to starting the bidding). Each player picks up the 13 cards dealt to them, typically arranging the cards by suit.',
      'Each hand has two phases. The first period is the “auction”, or bidding. During this period the partnerships exchange information about their hands through the language of bidding, and determine whether they have sufficient shared assets to make a “contract”, a commitment to take at least the number of tricks they have bid for. Not incidentally, the bidders are also deciding whether there will be a “trump” suit and if so what suit will serve that role. At the conclusion of the auction, the pair that bid the most becomes the offense, tasked with taking the agreed-upon number of combined tricks, while the other pair seeks to “set” the contract, i.e., to prevent the offense from succeeding at their goal. The second phase is the play of the hand.',
      { h: 'Play of the Hand' },
      'One of the players on offense will be the “declarer” (we will figure out which one during the bidding). The defender to the left of the declarer will start the play by placing one of their cards face-up on the table. Declarer\'s partner will then place all of their cards face-up on the table, becoming the “dummy”. Declarer will play the cards both in their own hand and from the dummy. Play will continue clockwise from the opening leader, declarer playing a card from dummy, followed by a card from the other defender and then a card played from declarer\'s hand.',
      'The only restriction on which cards may be played is that if a player has a card left in his hand of the same suit as the card led, they must “follow suit”, i.e., play a card from the led suit. If they don\'t have a card in that suit, they may play any card they like. The play of these four cards constitutes a trick, which will be awarded to the player who played the “highest” card to the trick. That player will then lead to the next trick, and so forth until all 13 tricks have been played. Note that declarer will actually play the cards in the dummy, but in the same clockwise order. When a trick is won by the card played from the dummy, declarer will next play one of dummy\'s cards. When all of the tricks have been played, we will count up the tricks and award a score based on whether or not declarer fulfilled the contract, and by how much.',
    ],
    concepts: [
      { id: '1.1', name: 'Tricks',
        quote: 'Ignoring for now the possibility of a trump suit, the trick is won by the highest card played in the suit led, and that player gets to lead to the next trick.',
        text: [
          'The foregoing description invoked two terms, “tricks” and “trumps” without a clear foundation. We will remedy that in this and the next section.',
          'As may be more or less apparent, a trick consists of four cards played consecutively, in clockwise order. Ignoring for now the possibility of a trump suit, the trick is won by the highest card played in the suit led, and that player gets to lead to the next trick. Note that in bridge, cards are ranked from the lowest, a two, up to the ten, jack, queen, king and ace. (On the screen, and in most bridge writing, the ten is shown as T.)',
        ],
        practice: ['The button below will open a demonstration of a no-trump hand. Use the “Next” button to step through the bids and plays. For now, don\'t fret about the mechanics of bidding, which will be discussed below.'] },
      { id: '1.2', name: 'Trumps',
        quote: 'The trick will be won by the highest card in the suit led, unless a trump card is played, in which case the highest trump will win the trick.',
        text: [
          'In bridge, as in some other trick-taking games, one suit may be identified as the trump suit. Cards in this suit are privileged, in that they outrank cards in the other three suits. Players must still follow suit during the play, if they can, but players who have no cards in the led suit can, if they wish, play a card in the trump suit. We modify the preceding condition for winning a trick to “the trick will be won by the highest card in the suit led, unless a trump card is played, in which case the highest trump will win the trick”.',
        ],
        practice: ['The button below will open a demonstration of a hand played with hearts as trumps. Step through it with “Next” as before, and watch for the trick that dummy wins by trumping.'] },
    ],
    outro: [
      { h: 'The Auction' },
      'It may be disorienting that we have started our bridge lesson focusing on the second part of each hand, rather than starting with the bidding. But the structural purpose of the auction depends on understanding the basic concepts of tricks and trumps. Hopefully those are clear at this point.',
      'As mentioned earlier, the purpose of the auction is to determine which side will win the right to play a contract, which is an agreement by that side to take a certain number of tricks. This in turn determines the declarer and the dummy as well as the defenders.',
      'While all of that is critical to the game, the other action going on simultaneously is that the two partnerships are using the bidding to exchange information with each other (and not incidentally, with their opponents) about the strength of their hand in terms of high cards and their respective distributions, or allocation of cards to suits. This information, possibly including even more specific information, allows the partnerships to determine how many, if any, tricks they can commit to taking and whether they hold between the two of them a suit of sufficient length to serve as a trump suit. If not, they may decide to play without a trump suit, as in the no-trump demonstration hand above.',
      'The auction begins with the dealer making a “call”, which is either a “bid” or one of the words “pass”, “double”, or “redouble”. The auction then proceeds clockwise, with each player making a call, until either 1) three consecutive passes after a bid or 2) an auction that begins with all four players passing. In the latter case, no score is awarded and we will move on to the next hand.',
      'A bid is a number between one and seven followed by either a suit or the phrase “no-trump”. Some examples would include “one spade” (1S), “three no-trump” (3NT), “five diamonds” (5D), or “seven hearts” (7H). The most important thing to understand about a bid is its dual nature. In general, a bid is an offer to play a contract, i.e., an agreement to take the number of tricks mentioned plus 6, either without trumps or with the named suit as trump. So a bid of 3 no-trump (3NT) is an offer to take 9 tricks without any trumps, while a bid of 7 hearts (7H) is an offer to take all 13 tricks with hearts as the trump suit. During the auction, each bid must be “higher” than the one before it, either numerically or if at the same level, alphabetically (with no trump occupying the highest place on a particular numeric level).',
      'But while each bid is at least nominally an offer for a contract, it also conveys information to your partner, or in some cases requests information from partner. Good partnerships will have agreed upon the meaning of bids in various contexts, and can frequently describe their partner\'s hands with a high degree of precision at the conclusion of the auction.',
      'At any point in the auction when it is a player\'s turn to call, it is legal to “Pass”, in fact that will be by far your most common call. The other two possible calls, double and redouble, function something like a doubling cube in Backgammon: substantially increasing both the reward for making the contract and the penalty for failing to make the contract. When the most recent bid was made by the opponents, at your turn a call of “double” at least nominally reflects confidence that your side can set the proposed contract. If the opponents have doubled your proposed contract, a redouble at your turn says “Oh no you didn\'t”, and likewise increases by much more the associated rewards and penalties. Both double and redouble are canceled by any subsequent bid.',
      'While the foregoing description of the auction is essentially complete as to the rules of the game, it fails to capture the richness of alternatives for describing your hand so that you and your partner can choose, if possible, a contract with a reasonable chance of success. But this is a double-edged sword. In order to describe your hands accurately, you and your partner will have to bid higher and higher. It serves little purpose to have described your hands precisely only to realize that you\'ve committed to a completely unmakable contract. **To bid well is to successfully navigate the tension between accurate description and bidding too high.**',
      { sub: 'Valid auctions' },
      'Here are three legal auctions. In each one North deals and calls first, and the calls go around the table clockwise, one row per round. “P” means Pass and “X” means double, as on the bidding box in the app.',
      { auction: ['P', 'P', '1NT', 'P', '2C', 'P', '2H', 'P', '2NT', 'P', 'P', 'P'] },
      { auction: ['1C', '1S', 'X', 'P', '2H', 'P', '3H', 'P', 'P', 'P'] },
      { auction: ['P', '2S', '3C', 'P', '3NT', 'P', 'P', 'P'] },
      'We have accurately described the “syntax”, or grammatical rules of the bidding. What remains, and will occupy much of our time and study through our engagement with this game, is the “semantics” of bidding, i.e., what is the meaning of each bid in a given sequence, and how does the information thus communicated help us to determine the appropriate contract? We will begin this discussion in our next lesson.',
      'We haven\'t discussed points and scoring yet. Only one side can score points on a given hand. The offense scores only if they make or exceed the contract they bid to. The defense scores by preventing the offense from succeeding, which is called setting the contract. The details of scoring are complex, but the relevant scoring concepts will be presented as you move through the lessons. If you\'re curious now, here\'s [[scoring|a write-up on scoring]].',
    ],
  },
  {
    n: 2, title: 'Intro to Bidding', date: '17 May 2021',
    practiceIntro: ['This lesson is about bidding, so the practice hands focus on the auction: you make every call for your side. When the bidding ends, you\'re welcome to follow the play as well, playing the cards yourself or pressing Autoplay to watch. Or press Claim to skip straight to the result.'],
    intro: [
      { note: '**Note:** This lesson\'s bidding is a first, simplified system. Later lessons change some of it: in the Five-Card Majors lesson an opening bid of 1♥ or 1♠ will promise five cards, not four, and in Preemptive Bidding opening bids at the two level take on a new meaning. For now, bid as this lesson says.' },
    ],
    concepts: [
      { id: '2.1', name: 'Hand evaluation: counting points',
        quote: 'Each Ace is worth 4 pts, each King 3, each Queen 2, each Jack 1.',
        text: [
          'In our description of the auction we said that a primary purpose of the bidding is to communicate to partner something about the strength of your hand. But in order to do this, we need a common frame of reference for what is meant by varying levels of strength. A number of different methods have evolved for doing this, but by far the most common method is point count, based on a schedule of “points” assigned to the face cards in your hand and also considering the distribution of cards by suit. The latter part reflects the trick-taking potential of short suits (i.e., 0, 1 or 2 cards in a suit). Note that this trick-taking potential for short suits only applies to trump contracts.',
          'When you pick up your hand and sort it by suit, count as follows:',
          { list: ['Each Ace is worth 4 pts', 'Each King is worth 3 pts', 'Each Queen is worth 2 pts', 'Each Jack is worth 1 pt'] },
          'These are high-card points (HCP). If you are considering a trump contract, then you can give yourself distribution points as follows:',
          { list: ['Doubleton (2 cards in a suit): 1 pt', 'Singleton (1 card in a suit): 2 pts', 'Void (0 cards in a suit): 3 pts'] },
          'This is the way I learned 50 years ago and if it was good enough for my parents, well then....',
          'Seriously, though, much ink has been shed about the question of how to treat distributional values. One school recommends only counting high-card points and adding in short-suit points when responding to your partner\'s opening bid, and then only when you have a fit in the trump suit. Some authors and teachers recommend counting cards in long suits. Other issues with point count:',
          { list: [
            'It tends to overvalue queens and jacks relative to aces and kings.',
            'It completely ignores high spot cards (e.g., 10s and 9s). Clearly a hand with a lot of those will be better than a hand where the spots are predominantly 2s and 3s.',
            'It gives no consideration to a property known as “texture”, i.e., the way your high cards work with each other and are focused in your longer suits. This is a subjective judgment you will learn to assess with experience.',
          ] },
          'An important feature to understand is that hand evaluation is not static; rather it should change over the course of the auction, depending on how well your hand fits with partner. Your singleton diamond is a drawback if your partner opens 1D, but if your partner later bids a suit in which you happen to have good support, say 4 cards, then that singleton diamond may be just what is needed to score well in the new suit, and you should revalue your assessment upwards as a consequence.',
          { sub: 'Exercise: count the points' },
          'Give the point count for each of these hands (T is the 10 of a suit). Count the high-card points first, then the total with distribution points.',
          { pre: '1. ♠ KQT93  ♥ AJ98    ♦ 74     ♣ 85\n2. ♠ Q7532  ♥ JT63    ♦ K9     ♣ A3\n3. ♠ KJ7    ♥ KT82    ♦ AQ42   ♣ K6\n4. ♠ Q8     ♥ JT43    ♦ 865    ♣ 9642\n5. ♠ AQJ6   ♥ KQ3     ♦ AJ     ♣ KJT8\n6. ♠ KQJT843 ♥ 7      ♦ J2     ♣ T42\n7. ♠ –      ♥ AQJT84  ♦ AKQ43  ♣ A4\n8. ♠ QJ6    ♥ AT65    ♦ KQ5    ♣ Q94\n9. ♠ K842   ♥ AJ6     ♦ KJ95   ♣ 72\n10. ♠ K4    ♥ AJ6     ♦ QT9753 ♣ J7' },
          { note: '**Answers** (HCP, then with distribution points): 1. 10, 12. 2. 10, 12. 3. 16, 17. 4. 3, 4. 5. 21, 22. 6. 7, 10. 7. 20, 24. 8. 14, 14. 9. 12, 13. 10. 11, 13. Several of these hands come back in the practice hands, where you decide what to open.' },
        ] },
      { id: '2.2', name: 'Opening bids',
        quote: 'A bid of 1 of a suit shows 13+ points and promises at least 4 cards in the suit bid.',
        text: [
          'One final note before we employ these methods to figure out what to bid: the meanings in any bidding system, including the use of point count itself as a valuation tool, exist outside the rules of bridge. As we saw in Tricks and Trumps, those rules specify the syntax of bidding, but the semantic “rules” of the auction are not part of the rules of the game itself. According to the rules, you may make any bid at your turn that is higher than the last bid; the semantic rules of bidding are simply agreements between you and your partner about the meaning of bids in various situations.',
          { h: 'An Oversimplified, Massively Incomplete Guide to Bidding' },
          { sub: 'A. Opening bids' },
          'Balanced hands:',
          { list: ['15-17 HCP: 1NT', '21-23 HCP: 2NT', '24-26 HCP: 3NT'] },
          'Unbalanced hands, along with balanced hands that do not meet the requirements for a NT opening: a bid of 1 of a suit shows 13+ points and promises at least 4 cards in the suit bid.',
          { list: [
            'With two 4-card suits, bid the lower-ranking one first.',
            'With two long suits, prefer to open the longer under most circumstances.',
            'With two 5-card suits, open the higher-ranking suit first.',
          ] },
          'A bid of two of a suit shows 22+ points and promises at least a 5-card suit. This is a forcing bid, i.e., partner must respond to your bid if the opponents pass.',
          { note: 'In the practice hands, the note on your opening bid gives the point count, so you can check your counting as you go.' },
        ] },
      { id: '2.3', name: 'Responding to one of a suit',
        quote: 'With 6-9 points and at least 3-card support for partner\'s suit, raise partner\'s bid to 2 of their suit.',
        text: [
          { sub: 'B. Responding to 1 of a suit' },
          'These are presented roughly in order of attractiveness:',
          { list: [
            'With fewer than 6 pts, pass.',
            'With 6-9 points and at least 3-card support for partner\'s suit (prefer 4 cards), raise partner\'s bid to 2 of their suit.',
            'With an opening hand or better and at least 4-card support, raise to 3 (forcing to game).',
            'With 6-9 HCP, a balanced hand and poor support, respond 1NT.',
            'With 6+ pts and a 4-card higher-ranking suit, respond 1 of that suit.',
            'With 10+ pts and a 5-card lower-ranking suit, respond 2 of that suit.',
            'With 12-14 HCP, a balanced hand and no good support for partner\'s suit, respond 2NT.',
          ] },
          'In the practice hands for this section, partner opens 1♣ or 1♠, and you choose the response.',
        ] },
      { id: '2.4', name: 'Responding to 1NT and 2NT',
        quote: 'With 8-9 points and a balanced hand, raise to 2NT. With 10+ points and a balanced hand, raise to 3NT.',
        text: [
          { sub: 'C. Responding to 1NT' },
          { list: ['With 8-9 points and a balanced hand, raise to 2NT.', 'With 10+ points and a balanced hand, raise to 3NT (game).'] },
          { sub: 'D. Responding to 2NT' },
          { list: ['With fewer than 4 HCP, pass.', 'With 4 HCP or more, raise to 3NT.'] },
        ] },
      { id: '2.5', name: 'Responding to two of a suit',
        quote: 'You must bid at least once, as partner could have enough to make game on their own.',
        text: [
          { sub: 'E. Responding to 2 of a suit' },
          'You must bid at least once, as partner could have enough to make game on their own. Almost always, a response of 2NT is appropriate to give your partner room to make a decision. With trump support (at least 3 cards in partner\'s suit), you may wish to raise if you have just a smattering of high cards. You need a pretty good hand and a good suit to bid a suit of your own.',
        ] },
      { id: '2.6', name: 'How high to bid',
        quote: 'To make a game contract of 3NT, 4H, or 4S, you\'ll want about 25 combined points between your hand and partner\'s.',
        text: [
          'Your goal is to use this very simplified system to communicate the strength of your hand and the distribution of cards by suit to your partner, and vice versa. To make a game contract of 3NT, 4H, or 4S, you\'ll want about 25 combined points between your hand and partner\'s, as well as a trump suit containing at least 8 cards combined. To bid 3NT, you will prefer to have a balanced pair of hands, ideally with some high cards in each suit so the opponents can\'t just run that suit from the opening lead. To successfully play a minor-suit game contract (5C or 5D), you will need about a king more than for a major-suit contract (about 28-29 pts) as well as a long trump suit. Although we won\'t worry about slams at this point, a combined holding of more than 30 points is usually required to make a small slam.',
          'Note also that these guidelines do not guarantee that you will make your contract. The guideline of 25 combined points generally will give you a reasonable chance of success of maybe 40% or 50%. But that means you fail at the contract around half the time. If you aren\'t going down in about half of your game contracts, you aren\'t bidding aggressively enough.',
          { note: 'In the practice hands, add your points to the range partner\'s bid showed. If the total could reach 25, think about game; if it can\'t, stop low.' },
        ] },
      { id: '2.7', name: 'Forcing, invitational and weak bids',
        quote: 'Invitational bids ask partner to move ahead if they\'re at the high end of what they\'ve already shown, but to pass otherwise.',
        text: [
          'In the rest of the auction, it is useful to distinguish among three types of bids:',
          { list: [
            '**Forcing bids:** These bids generally show strength, but the main point is that partner is required to respond unless an opponent\'s bid intervenes. The purpose is for you to have confidence that an exploratory bid won\'t leave you hanging in an unmakable or otherwise unsuitable contract. An example is the opening two-bid described above.',
            '**Invitational bids:** These bids ask partner to move ahead if they\'re at the high end of what they\'ve already shown, but to pass otherwise. An example is a raise of 1NT to 2NT.',
            '**Weak bids:** Pass is always weak, of course, but sometimes you must bid even with less than you would like to have, e.g., when partner has made a forcing bid. Weak bids certainly may end the auction, and will tend to do so unless partner has quite a bit more than their previous bidding promised, or if the opponents decide to get into the auction.',
          ] },
        ] },
    ],
  },
  {
    n: 3, title: 'Intro to Play',
    practiceIntro: ['In every practice hand for this lesson you are declarer, and you play the cards for both your hand and dummy. When dummy comes down, the table pauses and asks you to count: your sure winners at no-trump, or your losers in a trump contract. Take your time over it. That pause is the most important part of the lesson.'],
    intro: [
      { h: 'Review' },
      'In the last lesson we began to think about how the bidding works. The bidding is based on the idea of point count as a shared tool for hand evaluation. It can form the basis for a system of common understandings about how bids can be used to describe the strength (high cards) and shape (distribution of cards among suits) of the partnership\'s hands. In this lesson, we will begin the exploration of how to play the hand as declarer. This is often described as “dummy play”, which is a bit of a misnomer, because it refers to how declarer uses both their own hand and the cards in the dummy together in attempting to fulfill their contract.',
      'This is a critical point, and one that novices can struggle to grasp. When you see the dummy, you need to perceive the complementary relationships between your hand and the dummy. As you go through this lesson, think at every step about how your hand and dummy work together to take as many tricks as possible.',
      'Our goal is to get you to begin playing with at least a bare framework of how to approach the two parts of the game. **You will likely still feel lost for a while.** That\'s OK; it gets better.',
    ],
    // The page shows Mike's text in his own order (body); the concept texts below are excerpts for the at-the-table notes.
    body: [
      { h: 'Play of the Hand (Basics)' },
      'The first time an opening lead is made against your contract and the dummy is tabled, you will feel at least a brief frisson of panic. Here are some principles to think about:',
      { ol: [
        'Before you play to the first trick from dummy, take your time. Review the bidding, be clear about your contract, and consider how you might approach the problem at hand.',
        'In a no-trump contract, begin by counting your sure winners (see below). There will only occasionally be enough sure tricks to make your contract without doing some work. Once you determine the gap between how many sure winners you have and how many tricks are required to make the contract, think about where you can perhaps develop extra tricks. This may involve establishing cards in long suits, promoting mid-level cards, or using positional advantages to take tricks cheaply (more later).',
        'In a trump contract, begin by counting your sure or likely losers. Assuming this number exceeds the number of tricks you can afford to lose, look for ways to reduce the number of losers. This could include the same techniques as in no-trump, but an additional tool is available: the use of trumps to reduce the losers.',
        'The most common error of rookies is playing off their sure winners immediately, and then leading a random card because they\'re out of ideas. That almost never works out well. **Do not be afraid to lose tricks!** Unless you\'re playing a slam, you can afford to lose some tricks, and doing so tactically, usually earlier in the play, will pay big dividends. It may not be too strong to say that good declarer play is about losing the right tricks at the right time.',
      ] },
      { h: 'Counting Winners (No-trump Contracts) and Losers (Trump Contracts)' },
      'In the previous section we referred to counting winners/losers in the hand when the dummy appears. This process involves examining each suit, counting up the winners/losers in that suit, and adding up the totals. It accomplishes two objectives. First, it allows you to judge how close you are to fulfilling the contract. If your contract is 3NT, you need to take 9 tricks. If your total winner count is 7 sure winners, you\'ve got some work to do finding two more winners. If you\'re playing 6♥, you can afford to lose only a single trick, and if this initial assessment shows 2 losers, you\'ll need to find a way to eliminate one of those to succeed.',
      'Second, the counting process reveals the challenges that you face, and perhaps several approaches to success. Examining each suit gives you a list of tasks that you\'ll need to undertake, as well as landmines to avoid. As you grow in skill at the game, you will develop the ability to integrate the tactical challenges in each suit into a comprehensive plan of attack. You probably can\'t do that yet, but that\'s where you\'re trying to get to. Often these tasks will compete for resources of entries and control; you might have to choose between two different approaches because you can\'t do both. Which approach (“line”) is more likely to succeed, based on the information you have so far? Which one has the biggest payoff? But that\'s down the line.',
      'Let\'s see some examples of counting an individual suit. In these examples, the suit in question will be diamonds, not that it matters. We will consider it from both a winners standpoint for a no-trump contract and a losers standpoint for a trump contract. The top row is the dummy and the bottom row is your hand as declarer (T stands for the 10). A few of these examples preview the finesse, a way of capturing an opponent\'s high card by leading toward your own; we\'ll cover it properly in Playing With Finesse.',
      'When counting losers, count them in the hand with more trumps (usually yours), and let the high cards in the other hand cover them. For example, with A K 7 in dummy and 9 5 3 in your hand, dummy\'s A and K take care of two of your diamonds, but your third diamond is a loser.',
      { sub: 'Example 1' },
      { pre: 'Dummy:    ♦ A K 7\nDeclarer: ♦ 9 5 3' },
      'This holding contains exactly 2 winners (the A and K) and exactly one loser (the third round of the suit, after the A and K are played, will lose to an opponent\'s high card). Not much can be done to stretch this into a third winner. However, if this is a side suit in a trump contract, we might be able to dispose of the third card in either dummy or declarer\'s hand and then trump the third round of the suit, eliminating one loser. Make a note!',
      { sub: 'Example 2' },
      { pre: 'Dummy:    ♦ A Q 5\nDeclarer: ♦ K 9 6' },
      'In this holding, you can take three tricks in the diamond suit, neither more nor fewer. You have some flexibility about the order you might take these. For example, you could lead the 6 toward the A, return the 5 to the K, and then lead the 9 back to the Q. The only thing you really don\'t want to do is overtake your K with dummy\'s A, or overtake dummy\'s Q with your K.',
      'While that addresses the question of how many tricks you can take, it doesn\'t define how these diamonds will figure into the play. One thing is clear: it would be wrong to go ahead and take these tricks right away! First of all, after taking those three winners, you will have established at least one long diamond in an opponent\'s hand, which they can take if they get the lead. But less obviously, this suit can perform the essential function of allowing you to move back and forth between your hand and dummy.',
      { aside: 'Note: Getting from Here to There and Back Again', text: ['Every trick is won by one hand or the other, and whoever wins it must lead to the next. That makes the lead itself a resource. Your winners in dummy are only useful if you can get to dummy to cash them, and the same goes for your own hand. A card that wins a trick in the other hand is called an **entry**, and part of your planning when dummy comes down should be counting entries the way you count winners: how many ways do I have to reach dummy, and how many to get back? In the example above, the diamonds give you three crossings in a row, so don\'t squander them by cashing the suit early. In the no-trump example later in this lesson, the K of spades is dummy\'s only way in once the diamonds are set up, so guard it as carefully as the diamonds themselves. Beginners usually discover entries the hard way, with a stack of good cards stranded in dummy and no way to reach them.'] },
      { sub: 'Example 3' },
      { pre: 'Dummy:    ♦ A 8 6 3\nDeclarer: ♦ K 4 2' },
      'There are obviously two winners here, but something else is going on. We have 7 diamonds between us, so the opponents have 6. If the opponents each have 3 diamonds, we could play the A, then the K, and then a third round, after which the 13th diamond will be a winner. It\'s not clear that this is a good idea. It\'s against the odds to find that “even” split of the opponents\' diamonds, and it only gets us one additional winner, but still, notice that it\'s a possible source of an extra winner. From a loser standpoint in a trump contract, there\'s one loser, although we may be able to eliminate it if we can get rid of one of declarer\'s diamonds so that declarer can trump the third round of the suit. Something to keep in mind.',
      { sub: 'Example 4' },
      { pre: 'Dummy:    ♦ 9 5 3\nDeclarer: ♦ A Q J 8 6 2' },
      'At no-trump we can count 1 immediate winner, the A, but this is a much more powerful asset than that. In fact this suit might generate 6 winners, and almost always at least 5. The opponents have only 4 diamonds, and likely the only diamond that matters is the K. If we play the A and then follow up with the Q, the opponents can win their K, but then the rest of declarer\'s diamonds are winners! We\'ve given up 1 trick to get 4 more back in return. Even better, if the K is in East\'s hand to your right, and if we can lead from the dummy, we could pinch the K between our A and Q J (see Playing With Finesse). We might take all 6 tricks that way.',
      'In a suit contract, the same thinking applies to losers. We might have 1 loser (the K of diamonds), but again, if East holds the K, we may be able to eliminate that loser by leading from the dummy through East\'s trapped K. We would count this as 5 or 6 winners, depending on the position of the K of diamonds, and 0 or 1 loser, with the same condition.',
      { sub: 'Example 5' },
      { pre: 'Dummy:    ♦ K Q J T 5\nDeclarer: ♦ 7 6 4' },
      'We don\'t have any immediate winners in diamonds on this hand, since we\'re missing the A. But dummy\'s diamonds are a potentially rich source of tricks. We will keep leading the suit until an opponent wins their A, and then the rest of dummy\'s diamonds will be good. As with the previous example, we concede 1 trick to get many more back in return. In a trump contract, we see an unavoidable loser, the A, but that\'s all. 4 winners, 1 loser.',
      { sub: 'Example 6' },
      { pre: 'Dummy:    ♦ J 4 2\nDeclarer: ♦ Q 7 3' },
      'Here\'s a good suit to avoid. There are no obvious winners here. True, if the opponents bang down the A and K of the suit, we can win the third round, but opponents usually have no incentive for being so friendly. More generally, if the opponents lead this suit, we will be able to take a trick, whereas if we lead the suit, we probably won\'t. In a trump or no-trump contract, we want to avoid leading the suit. Still, examining the suit after any opening lead other than diamonds, we should conclude that it\'s probably got 0 winners and 3 losers.',
      'There are far too many possible suit combinations to be covered in a lesson like this. The takeaway should be that this way of approaching the hand can be very useful in creating a plan of attack as declarer. When the dummy is tabled, don\'t panic. Go through the winners/losers exercise to start thinking about the challenges and opportunities the hand presents.',
      { h: 'No-trump Example' },
      { pre: 'Dummy (North)\n  ♠ K T 7\n  ♥ J 5\n  ♦ K Q J T 4\n  ♣ 6 3 2\n\nYou (South)\n  ♠ A 8 4\n  ♥ A Q 6 4\n  ♦ 8 6 5\n  ♣ A K 7' },
      'After a boring auction (1NT by you, Pass, 3NT by partner, all pass), West leads the 5 of clubs. This is no-trump, so we count winners. In the spade suit, we have 2; in hearts we have 1, but a possibility of developing either the Q or J as a second winner. In diamonds we have 4 easy tricks once we force out the A, and in the club suit 2 winners with no obvious chance for a third. So 4 diamonds, 2 spades, 2 clubs and at least 1 heart. That\'s 9!',
      'The plan is going to be to win the first club trick with the A or K and start leading diamonds to force out the A. The option for creating an extra heart trick is unnecessary, and in fact risky. When the opponents get in with the A of diamonds, they\'ll lead a second round of clubs to force out your stopper, and then if they get in again, the rest of their clubs can be cashed, perhaps setting your contract. Correct play is to ignore the siren song of an extra trick in hearts in order to be certain of 9 tricks.',
      'Note the process here: we count the winners in each suit and add those up, along the way noticing opportunities and challenges, and then integrate that tactical-level information into a coherent strategy for winning 9 tricks and making the contract. The plan: win the club, force out the diamond A to establish that suit, and then cash our 9 winners.',
      'One more wrinkle: the defenders may refuse to take their A of diamonds until the third round, when you have no diamonds left in your hand. Then you\'ll need another way to reach dummy\'s good diamonds, and the K of spades is it. That\'s a good reason not to cash your spades early.',
      { h: 'Trump Example' },
      { pre: 'Dummy (North)\n  ♠ 5 2\n  ♥ Q J T 3\n  ♦ A J T 4\n  ♣ K Q 6\n\nYou (South)\n  ♠ A K 9\n  ♥ K 9 6 4 2\n  ♦ Q 7\n  ♣ T 5 3' },
      'You opened 1♥ and partner raised to 3♥, showing an opening hand or better and 4+ hearts in support. You bid 4♥ and that becomes the contract. West leads the 4 of spades. Count losers. It looks like you have a loser in spades, but notice that after you win the A and K of the suit, dummy is out of spades and can trump the third round of the suit, so no losers, although you will need to remember to trump the third spade in dummy. In the trump suit, we can\'t avoid a loser to the A but are otherwise clean.',
      'In diamonds we have a potential loser, the K, but note that, as with earlier cases, the position of the K of diamonds matters. If West holds that card, we can lead the Q of diamonds, and if West withholds his K, let the Q ride to win the trick, then continue by leading the 7, planning to insert the J if West plays low again. Note that you will lose a trick if East holds the K, but you will have established the secondary honors in the North hand to use to discard losers from your own hand. So 0 or 1 loser in diamonds. In clubs, we have 1 loser for sure and possibly 2. If East holds the A, then when they use it to capture dummy\'s K or Q, we will be faced with a second potential loser in the suit.',
      'So the total loser count is 0 in spades (provided we remember to trump the third round in dummy), 1 in hearts, 0 or 1 in diamonds depending on which opponent has the K, and in clubs, 1 or 2 depending on who holds the A. Potentially 4 losers, which is one too many. But prospects are promising, as we\'ll see.',
      'Win the opening spade lead in your hand and start on trumps. Say East wins the A of trumps and continues the spade suit. Win that, trump your last spade in dummy, and then finish drawing trumps ending in your own hand. Then table the Q of diamonds and, as suggested, let it ride if West doesn\'t play the K. If this wins, lead a small diamond prepared to play dummy\'s J. Whether the trick wins or loses, you have winners in dummy\'s hand to discard one of the club losers in your hand.',
      'Again, notice the progression: we counted losers and discovered that we might lose 4 with bad luck. In particular, we saw that the club suit might give up 2 tricks, and we looked for a way to avoid that by establishing diamond winners in dummy for a club discard.',
      'Usually your winner or loser count will be somewhat provisional, depending on the positions of various high cards in the defensive hands and the distribution in key suits. The count points at potential outcomes; the plan is built to limit the space of possible outcomes to potentially successful ones.',
    ],
    concepts: [
      { id: '3.1', name: 'Before you play: take your time',
        quote: 'Before you play to the first trick from dummy, take your time.',
        text: [
          { h: 'Play of the Hand (Basics)' },
          'The first time an opening lead is made against your contract and the dummy is tabled, you will feel at least a brief frisson of panic. Here are some principles to think about. The first is the most important:',
          { list: ['Before you play to the first trick from dummy, take your time. Review the bidding, be clear about your contract, and consider how you might approach the problem at hand.'] },
        ] },
      { id: '3.2', name: 'Counting winners at no-trump',
        quote: 'In a no-trump contract, begin by counting your sure winners.',
        text: [
          'In a no-trump contract, begin by counting your sure winners (see below). There will only occasionally be enough sure tricks to make your contract without doing some work. Once you determine the gap between how many sure winners you have and how many tricks are required to make the contract, think about where you can perhaps develop extra tricks. This may involve establishing cards in long suits, promoting mid-level cards, or using positional advantages to take tricks cheaply (more later).',
          { h: 'Counting Winners (No-trump Contracts) and Losers (Trump Contracts)' },
          'Counting winners or losers when the dummy appears involves examining each suit, counting up the winners or losers in that suit, and adding up the totals. It accomplishes two objectives. First, it allows you to judge how close you are to fulfilling the contract. If your contract is 3NT, you need to take 9 tricks. If your total winner count is 7 sure winners, you\'ve got some work to do finding two more winners. If you\'re playing 6♥, you can afford to lose only a single trick, and if this initial assessment shows 2 losers, you\'ll need to find a way to eliminate one of those to succeed.',
          'Second, the counting process reveals the challenges that you face, and perhaps several approaches to success. Examining each suit gives you a list of tasks that you\'ll need to undertake, as well as landmines to avoid. As you grow in skill at the game, you will develop the ability to integrate the tactical challenges in each suit into a comprehensive plan of attack. You probably can\'t do that yet, but that\'s where you\'re trying to get to. Often these tasks will compete for resources of entries and control; you might have to choose between two different approaches because you can\'t do both. Which approach (“line”) is more likely to succeed, based on the information you have so far? Which one has the biggest payoff? But that\'s down the line.',
          'Let\'s see some examples of counting an individual suit. In these examples, the suit in question will be diamonds, not that it matters. We will consider it from both a winners standpoint for a no-trump contract and a losers standpoint for a trump contract. The top row is the dummy and the bottom row is your hand as declarer (T stands for the 10). A few of these examples preview the finesse, a way of capturing an opponent\'s high card by leading toward your own; we\'ll cover it properly in Playing With Finesse.',
          'When counting losers, count them in the hand with more trumps (usually yours), and let the high cards in the other hand cover them. For example, with A K 7 in dummy and 9 5 3 in your hand, dummy\'s A and K take care of two of your diamonds, but your third diamond is a loser.',
          { sub: 'Example 1' },
          { pre: 'Dummy:    ♦ A K 7\nDeclarer: ♦ 9 5 3' },
          'This holding contains exactly 2 winners (the A and K) and exactly one loser (the third round of the suit, after the A and K are played, will lose to an opponent\'s high card). Not much can be done to stretch this into a third winner. However, if this is a side suit in a trump contract, we might be able to dispose of the third card in either dummy or declarer\'s hand and then trump the third round of the suit, eliminating one loser. Make a note!',
          { sub: 'Example 2' },
          { pre: 'Dummy:    ♦ A Q 5\nDeclarer: ♦ K 9 6' },
          'In this holding, you can take three tricks in the diamond suit, neither more nor fewer. You have some flexibility about the order you might take these. For example, you could lead the 6 toward the A, return the 5 to the K, and then lead the 9 back to the Q. The only thing you really don\'t want to do is overtake your K with dummy\'s A, or overtake dummy\'s Q with your K.',
          'While that addresses the question of how many tricks you can take, it doesn\'t define how these diamonds will figure into the play. One thing is clear: it would be wrong to go ahead and take these tricks right away! First of all, after taking those three winners, you will have established at least one long diamond in an opponent\'s hand, which they can take if they get the lead. But less obviously, this suit can perform the essential function of allowing you to move back and forth between your hand and dummy.',
          { sub: 'Example 3' },
          { pre: 'Dummy:    ♦ A 8 6 3\nDeclarer: ♦ K 4 2' },
          'There are obviously two winners here, but something else is going on. We have 7 diamonds between us, so the opponents have 6. If the opponents each have 3 diamonds, we could play the A, then the K, and then a third round, after which the 13th diamond will be a winner. It\'s not clear that this is a good idea. It\'s against the odds to find that “even” split of the opponents\' diamonds, and it only gets us one additional winner, but still, notice that it\'s a possible source of an extra winner. From a loser standpoint in a trump contract, there\'s one loser, although we may be able to eliminate it if we can get rid of one of declarer\'s diamonds so that declarer can trump the third round of the suit. Something to keep in mind.',
          { sub: 'Example 4' },
          { pre: 'Dummy:    ♦ 9 5 3\nDeclarer: ♦ A Q J 8 6 2' },
          'At no-trump we can count 1 immediate winner, the A, but this is a much more powerful asset than that. In fact this suit might generate 6 winners, and almost always at least 5. The opponents have only 4 diamonds, and likely the only diamond that matters is the K. If we play the A and then follow up with the Q, the opponents can win their K, but then the rest of declarer\'s diamonds are winners! We\'ve given up 1 trick to get 4 more back in return. Even better, if the K is in East\'s hand to your right, and if we can lead from the dummy, we could pinch the K between our A and Q J (see Playing With Finesse). We might take all 6 tricks that way.',
          'In a suit contract, the same thinking applies to losers. We might have 1 loser (the K of diamonds), but again, if East holds the K, we may be able to eliminate that loser by leading from the dummy through East\'s trapped K. We would count this as 5 or 6 winners, depending on the position of the K of diamonds, and 0 or 1 loser, with the same condition.',
          { sub: 'Example 5' },
          { pre: 'Dummy:    ♦ K Q J T 5\nDeclarer: ♦ 7 6 4' },
          'We don\'t have any immediate winners in diamonds on this hand, since we\'re missing the A. But dummy\'s diamonds are a potentially rich source of tricks. We will keep leading the suit until an opponent wins their A, and then the rest of dummy\'s diamonds will be good. As with the previous example, we concede 1 trick to get many more back in return. In a trump contract, we see an unavoidable loser, the A, but that\'s all. 4 winners, 1 loser.',
          { sub: 'Example 6' },
          { pre: 'Dummy:    ♦ J 4 2\nDeclarer: ♦ Q 7 3' },
          'Here\'s a good suit to avoid. There are no obvious winners here. True, if the opponents bang down the A and K of the suit, we can win the third round, but opponents usually have no incentive for being so friendly. More generally, if the opponents lead this suit, we will be able to take a trick, whereas if we lead the suit, we probably won\'t. In a trump or no-trump contract, we want to avoid leading the suit. Still, examining the suit after any opening lead other than diamonds, we should conclude that it\'s probably got 0 winners and 3 losers.',
          'There are far too many possible suit combinations to be covered in a lesson like this. The takeaway should be that this way of approaching the hand can be very useful in creating a plan of attack as declarer. When the dummy is tabled, don\'t panic. Go through the winners/losers exercise to start thinking about the challenges and opportunities the hand presents.',
          { h: 'No-trump Example' },
          { pre: 'Dummy (North)\n  ♠ K T 7\n  ♥ J 5\n  ♦ K Q J T 4\n  ♣ 6 3 2\n\nYou (South)\n  ♠ A 8 4\n  ♥ A Q 6 4\n  ♦ 8 6 5\n  ♣ A K 7' },
          'After a boring auction (1NT by you, Pass, 3NT by partner, all pass), West leads the 5 of clubs. This is no-trump, so we count winners. In the spade suit, we have 2; in hearts we have 1, but a possibility of developing either the Q or J as a second winner. In diamonds we have 4 easy tricks once we force out the A, and in the club suit 2 winners with no obvious chance for a third. So 4 diamonds, 2 spades, 2 clubs and at least 1 heart. That\'s 9!',
          'The plan is going to be to win the first club trick with the A or K and start leading diamonds to force out the A. The option for creating an extra heart trick is unnecessary, and in fact risky. When the opponents get in with the A of diamonds, they\'ll lead a second round of clubs to force out your stopper, and then if they get in again, the rest of their clubs can be cashed, perhaps setting your contract. Correct play is to ignore the siren song of an extra trick in hearts in order to be certain of 9 tricks.',
          'Note the process here: we count the winners in each suit and add those up, along the way noticing opportunities and challenges, and then integrate that tactical-level information into a coherent strategy for winning 9 tricks and making the contract. The plan: win the club, force out the diamond A to establish that suit, and then cash our 9 winners.',
          'One more wrinkle: the defenders may refuse to take their A of diamonds until the third round, when you have no diamonds left in your hand. Then you\'ll need another way to reach dummy\'s good diamonds, and the K of spades is it. That\'s a good reason not to cash your spades early.',
        ] },
      { id: '3.5', name: 'Getting from here to there and back again: entries',
        quote: 'Your winners in dummy are only useful if you can get to dummy to cash them.',
        text: [
          { aside: 'Note: Getting from Here to There and Back Again', text: ['Every trick is won by one hand or the other, and whoever wins it must lead to the next. That makes the lead itself a resource. Your winners in dummy are only useful if you can get to dummy to cash them, and the same goes for your own hand. A card that wins a trick in the other hand is called an **entry**, and part of your planning when dummy comes down should be counting entries the way you count winners: how many ways do I have to reach dummy, and how many to get back? In the example above, the diamonds give you three crossings in a row, so don\'t squander them by cashing the suit early. In the no-trump example later in this lesson, the K of spades is dummy\'s only way in once the diamonds are set up, so guard it as carefully as the diamonds themselves. Beginners usually discover entries the hard way, with a stack of good cards stranded in dummy and no way to reach them.'] },
        ] },
      { id: '3.3', name: 'Counting losers in a trump contract',
        quote: 'In a trump contract, begin by counting your sure or likely losers.',
        text: [
          'In a trump contract, begin by counting your sure or likely losers. Assuming this number exceeds the number of tricks you can afford to lose, look for ways to reduce the number of losers. This could include the same techniques as in no-trump, but an additional tool is available: the use of trumps to reduce the losers.',
          { h: 'Trump Example' },
          { pre: 'Dummy (North)\n  ♠ 5 2\n  ♥ Q J T 3\n  ♦ A J T 4\n  ♣ K Q 6\n\nYou (South)\n  ♠ A K 9\n  ♥ K 9 6 4 2\n  ♦ Q 7\n  ♣ T 5 3' },
          'You opened 1♥ and partner raised to 3♥, showing an opening hand or better and 4+ hearts in support. You bid 4♥ and that becomes the contract. West leads the 4 of spades. Count losers. It looks like you have a loser in spades, but notice that after you win the A and K of the suit, dummy is out of spades and can trump the third round of the suit, so no losers, although you will need to remember to trump the third spade in dummy. In the trump suit, we can\'t avoid a loser to the A but are otherwise clean.',
          'In diamonds we have a potential loser, the K, but note that, as with earlier cases, the position of the K of diamonds matters. If West holds that card, we can lead the Q of diamonds, and if West withholds his K, let the Q ride to win the trick, then continue by leading the 7, planning to insert the J if West plays low again. Note that you will lose a trick if East holds the K, but you will have established the secondary honors in the North hand to use to discard losers from your own hand. So 0 or 1 loser in diamonds. In clubs, we have 1 loser for sure and possibly 2. If East holds the A, then when they use it to capture dummy\'s K or Q, we will be faced with a second potential loser in the suit.',
          'So the total loser count is 0 in spades (provided we remember to trump the third round in dummy), 1 in hearts, 0 or 1 in diamonds depending on which opponent has the K, and in clubs, 1 or 2 depending on who holds the A. Potentially 4 losers, which is one too many. But prospects are promising, as we\'ll see.',
          'Win the opening spade lead in your hand and start on trumps. Say East wins the A of trumps and continues the spade suit. Win that, trump your last spade in dummy, and then finish drawing trumps ending in your own hand. Then table the Q of diamonds and, as suggested, let it ride if West doesn\'t play the K. If this wins, lead a small diamond prepared to play dummy\'s J. Whether the trick wins or loses, you have winners in dummy\'s hand to discard one of the club losers in your hand.',
          'Again, notice the progression: we counted losers and discovered that we might lose 4 with bad luck. In particular, we saw that the club suit might give up 2 tricks, and we looked for a way to avoid that by establishing diamond winners in dummy for a club discard.',
          'Usually your winner or loser count will be somewhat provisional, depending on the positions of various high cards in the defensive hands and the distribution in key suits. The count points at potential outcomes; the plan is built to limit the space of possible outcomes to potentially successful ones.',
          { note: 'In the practice hands, count your losers in your own hand (the one with the long trumps), suit by suit. Dummy\'s high cards can cover some of them; dummy\'s short suits and spare trumps can ruff others. When a count depends on where an opponent\'s card is, the table accepts any number in the fair range.' },
        ] },
      { id: '3.4', name: 'Losing the right tricks at the right time',
        quote: 'Good declarer play is about losing the right tricks at the right time.',
        text: [
          'The most common error of rookies is playing off their sure winners immediately, and then leading a random card because they\'re out of ideas. That almost never works out well. **Do not be afraid to lose tricks!** Unless you\'re playing a slam, you can afford to lose some tricks, and doing so tactically, usually earlier in the play, will pay big dividends. It may not be too strong to say that good declarer play is about losing the right tricks at the right time.',
        ] },
    ],
  },
  {
    n: 4, title: 'Playing With Finesse', date: '31 May 2021',
    practiceIntro: ['In every practice hand for this lesson you are declarer, and you play the cards for both your hand and dummy. The first hand is a demonstration: press Next to step through it. When dummy comes down, the table pauses and asks you to count, as in Intro to Play. As you count, look for the high card that might be captured, and ask which hand has to lead to make that happen, and how you will get there.'],
    intro: [
      { h: 'Review' },
      'Last week we introduced the concept of counting winners (no-trump) or losers (trump contracts). A recurring theme was that the number of tricks that a suit could yield often depends upon the opponents\' holding in that suit. This could include how a suit “breaks”, i.e., how many cards each opponent holds in the suit, as well as the placement of specific high cards. If the cards played themselves randomly, these factors wouldn\'t matter as much, but as declarer, you will, more often than not, be in control of the lead and will be able to exploit the favorable position of high cards to produce more winners and fewer losers. Let\'s look at an example. As before, we will be considering single suits in isolation.',
    ],
    // The page shows Mike's text in his own order (body); the concept texts below are excerpts for the at-the-table notes.
    body: [
      { h: 'The Finesse' },
      'Consider the suit layout below. As usual, the top hand is the dummy and the bottom hand is yours as declarer. We will also introduce the notational convention of points of the compass to identify hands. If you read a bridge column in a newspaper or read about bridge in an instructional book, declarer will generally be positioned as South, dummy as North, and the opponents as East (on declarer\'s right) and West (on declarer\'s left).',
      { pre: 'North (dummy):  6 4 2\nSouth (you):    A Q J T 7 5' },
      'How many tricks can you take in this suit? Well, that depends on who holds the missing king. If West holds the king, you will lose a trick to him unless the king is a singleton and you play the ace. But if East holds the king, you can pick up all six tricks without a loss, as long as you can keep leading the suit from dummy. If you lead the 2 and East plays the king, you will of course win the A, and then your Q J T will take all the rest of the opponents\' cards in that suit. If East plays low, which is likely, you can win the trick by playing a lesser honor like the queen or ten. Hopefully dummy will provide additional winners that will enable you to return to the dummy to repeat the tactic. This play is called a “finesse” and is one of the most commonly used tools in a declarer\'s tool box. In today\'s lesson, we will explore various instances of finesses.',
      'But notice a couple of points. In general, and without other information to go on, a finesse will lose about half the time. That\'s to be expected. Notice also that in opting for the finesse, we are giving up on another chance to succeed: as mentioned above, West could hold the singleton K, in which case the winning play would be to play the ace. But there are many more layouts where East holds the finessable king than where West holds the singleton K. Finally, there is the challenge, in this example, of finding sufficient winners (“entries”) in the dummy to allow you to repeat the finesse when it succeeds. There may be other, more important uses of those winners in dummy. Just because a finesse is available doesn\'t mean it\'s the correct play in a particular situation. Many other factors affect that decision.',
      'With those qualifiers out of the way, let\'s consider some additional examples.',
      { h: 'Leading an Honor' },
      { pre: 'North (dummy):  Q J 5\nSouth (you):    A T 9 4 2' },
      'Assume the lead is in dummy and you need to play this suit for as many tricks as possible. If you lead the queen from dummy, the same considerations as before apply. If East holds the king, she can cover or not, but if she ducks (plays a low card), then you will also play a small card and the queen will win the trick. The beauty of this finesse is that if it succeeds, you will have kept the lead in dummy and can repeat the effort with the jack, and then, if necessary, by leading the 5 and finessing the ten if the king still hasn\'t been played.',
      { h: 'Nothing to Lose' },
      { pre: 'North (dummy):  K 5\nSouth (you):    8 6 3' },
      'In this layout, West has led a small card in the suit. If West holds the ace, you can win the trick by playing the king. If you don\'t play the king, East will surely win the trick with a lesser honor card, and then the opponents\' ace will capture the king on the next round of the suit. This is an example of a “nothing to lose” finesse. Your king is almost certainly dead if East has the ace, so you might as well play the king.',
      { h: 'Leading Toward an Honor' },
      { pre: 'North (dummy):  Q 9 5\nSouth (you):    A 8 2' },
      'The lead is in your hand. If West holds the missing king, you can win 2 tricks in the suit by leading a small card toward dummy\'s queen. This will fail if East holds the king, and you will win only your ace, but if you have to try to win two tricks in the suit, leading toward the queen is your best hope. You can also improve your odds of winning 2 tricks in the suit by first playing the A, thereby establishing the Q if East happens to hold the singleton king. However, this is an extremely unlikely layout, and the A of the suit may be more useful if held in reserve for another purpose.',
      { h: 'A Two-Way Finesse' },
      { pre: 'North (dummy):  A J 7 4\nSouth (you):    K T 9 5' },
      'In this example, you want to find your best chance of winning all 4 tricks in the suit. Here we have a two-way choice of finesses. We could play West for the missing queen by leading the ten toward dummy, intending to let the ten ride if West plays low. As a variation, we could play the king first, which will help us to pick up the suit when East holds the singleton queen. Or we could lead toward the ace and then return the jack to finesse through East. Finally, we could eschew the finesse entirely and bang down the ace and lead to the king. This will work if either opponent holds the queen singleton or doubleton. This is less likely to succeed than the 50%+ chance of winning the finesse, but might be right if you need to maintain control of the lead.',
      { h: 'The Double Finesse' },
      { pre: 'North (dummy):  A J T 9\nSouth (you):    6 3 2' },
      'The lead is in your hand and you want to maximize the chance of winning three tricks in the suit. Lead the 2, intending to play the 9 if West follows with a low card. You will likely lose to the king or queen in East. When you subsequently regain the lead, lead the 3 to repeat the finesse. Notice that this “double finesse” will succeed whenever West holds either the king or the queen, which will happen about 75% of the time. If East happens to hold both the king and queen, you will lose 2 tricks. Tough beans.',
      { h: 'The Ruffing Finesse' },
      { pre: 'North (dummy):  A Q J 4\nSouth (you):    (none)' },
      'In a trump contract there is one more kind of finesse. Say dummy has A Q J 4 in a side suit and you have none, with trumps still left in both hands. Cash the ace, then lead the queen from dummy. If East covers with the king, ruff it, and dummy\'s jack is now a winner. If East plays low, throw a loser from your hand instead. If East has the king, the queen wins. If West has it, the queen loses, but you threw a loser on it, so it cost you nothing. This is a “ruffing finesse”. Like any finesse, it works when the missing honor sits in front of the cards you lead toward, here East\'s king, which has to play before your hand.',
    ],
    concepts: [
      { id: '4.1', name: 'The finesse: lead toward the cards you want to win with',
        quote: 'If East holds the king, you can pick up all six tricks without a loss, as long as you can keep leading the suit from dummy.',
        text: [
          { pre: 'North (dummy):  6 4 2\nSouth (you):    A Q J T 7 5' },
          'How many tricks can you take in this suit? Well, that depends on who holds the missing king. If West holds the king, you will lose a trick to him unless the king is a singleton and you play the ace. But if East holds the king, you can pick up all six tricks without a loss, as long as you can keep leading the suit from dummy. If you lead the 2 and East plays the king, you will of course win the A, and then your Q J T will take all the rest of the opponents\' cards in that suit. If East plays low, which is likely, you can win the trick by playing a lesser honor like the queen or ten. Hopefully dummy will provide additional winners that will enable you to return to the dummy to repeat the tactic. This play is called a “finesse”.',
          'Finding sufficient winners (“entries”) in the dummy to allow you to repeat the finesse is part of the challenge.',
        ] },
      { id: '4.2', name: 'Leading an honor',
        quote: 'The beauty of this finesse is that if it succeeds, you will have kept the lead in dummy and can repeat the effort.',
        text: [
          { pre: 'North (dummy):  Q J 5\nSouth (you):    A T 9 4 2' },
          'If you lead the queen from dummy and East holds the king, she can cover or not, but if she ducks (plays a low card), then you will also play a small card and the queen will win the trick. The beauty of this finesse is that if it succeeds, you will have kept the lead in dummy and can repeat the effort with the jack, and then, if necessary, by leading the 5 and finessing the ten if the king still hasn\'t been played.',
        ] },
      { id: '4.3', name: 'Nothing to lose',
        quote: 'Your king is almost certainly dead if East has the ace, so you might as well play the king.',
        text: [
          { pre: 'North (dummy):  K 5\nSouth (you):    8 6 3' },
          'West has led a small card in the suit. If West holds the ace, you can win the trick by playing the king. If you don\'t play the king, East will surely win the trick with a lesser honor card, and then the opponents\' ace will capture the king on the next round of the suit. This is a “nothing to lose” finesse. Your king is almost certainly dead if East has the ace, so you might as well play the king.',
        ] },
      { id: '4.4', name: 'Leading toward an honor',
        quote: 'If you have to try to win two tricks in the suit, leading toward the queen is your best hope.',
        text: [
          { pre: 'North (dummy):  Q 9 5\nSouth (you):    A 8 2' },
          'The lead is in your hand. If West holds the missing king, you can win 2 tricks in the suit by leading a small card toward dummy\'s queen. This will fail if East holds the king, and you will win only your ace, but if you have to try to win two tricks in the suit, leading toward the queen is your best hope.',
        ] },
      { id: '4.5', name: 'The double finesse',
        quote: 'This “double finesse” will succeed whenever West holds either the king or the queen, about 75% of the time.',
        text: [
          { pre: 'North (dummy):  A J T 9\nSouth (you):    6 3 2' },
          'Lead the 2, intending to play the 9 if West follows with a low card. You will likely lose to the king or queen in East. When you subsequently regain the lead, lead the 3 to repeat the finesse. This “double finesse” will succeed whenever West holds either the king or the queen, which will happen about 75% of the time. If East happens to hold both the king and queen, you will lose 2 tricks. Tough beans.',
        ] },
      { id: '4.6', name: 'A two-way finesse',
        quote: 'Here we have a two-way choice of finesses.',
        text: [
          { pre: 'North (dummy):  A J 7 4\nSouth (you):    K T 9 5' },
          'Here we have a two-way choice of finesses. We could play West for the missing queen by leading the ten toward dummy, intending to let the ten ride if West plays low. As a variation, we could play the king first, which will help us to pick up the suit when East holds the singleton queen. Or we could lead toward the ace and then return the jack to finesse through East. Finally, we could bang down the ace and lead to the king. This works if either opponent holds the queen singleton or doubleton: less likely than the finesse, but it might be right if you need to maintain control of the lead.',
        ] },
      { id: '4.7', name: 'Is a finesse the right play?',
        quote: 'Just because a finesse is available doesn\'t mean it\'s the correct play in a particular situation.',
        text: [
          'In general, and without other information to go on, a finesse will lose about half the time. There may be other, more important uses of dummy\'s entries. Just because a finesse is available doesn\'t mean it\'s the correct play in a particular situation. Many other factors affect that decision.',
        ] },
      { id: '4.8', name: 'The ruffing finesse',
        quote: 'If East covers with the king, ruff it, and dummy\'s jack is now a winner.',
        text: [
          { pre: 'North (dummy):  A Q J 4\nSouth (you):    (none)' },
          'In a trump contract there is one more kind of finesse. Say dummy has A Q J 4 in a side suit and you have none, with trumps still left in both hands. Cash the ace, then lead the queen from dummy. If East covers with the king, ruff it, and dummy\'s jack is now a winner. If East plays low, throw a loser from your hand instead. If East has the king, the queen wins. If West has it, the queen loses, but you threw a loser on it, so it cost you nothing. This is a “ruffing finesse”. Like any finesse, it works when the missing honor sits in front of the cards you lead toward, here East\'s king, which has to play before your hand.',
        ] },
    ],
  },
  // Card Combinations: a Beginning lesson (no conventions), taught after Playing With Finesse. Mike's text (draft 2026-12-09, with agreed edits).
  // {demo: id} blocks start a bad line, good line pair (the same deal played twice).
  {
    "n": 14,
    "title": "Card Combinations",
    "practiceIntro": [
      {
        "h": "The practice hands"
      },
      "In every practice hand for this lesson you are declarer, and you play the cards for both your hand and dummy. The demonstrations from the lesson come first in each group, so you can watch them again, followed by hands where the choices are yours. When dummy comes down, the table pauses and asks you to count, as before. Then, before you touch the key suit, ask the three questions: how many tricks do I need from it, where must the missing cards be, and which hand do I need to be in?"
    ],
    "intro": [
      "In Playing With Finesse, we saw how the position of the opponents' cards, relative to our own, matters a lot to our success. But an equally important, if more subtle, feature of those hands was managing the entries that enable us to get to the correct hand to exploit those positional advantages. We can't lead toward that AQJ to take a finesse unless we've won the previous trick in the opposite hand. This is the problem of “transportation”, the ability to control which hand you are leading from at any point in the play. To these conceptual tools of card position and lead control, we add a third concept in this lesson: timing. As you progress in your skill at dummy play, these themes will come to dominate your approach to the play of the hand.",
      "The title of this lesson refers to the “correct” way to play specific card holdings between your hand and dummy. Correct is in quotes because, despite what you are likely to conclude from this lesson, there is in general no correct way to play a specific suit without the context of an entire hand, and in particular what you need from a particular suit. How many winners or losers did your quick count suggest in this suit? What are the risks that you face on the hand? Do you need a suit to provide the maximum potential number of tricks? Transportation back and forth? Quick discards? All of these considerations affect your play of that suit and can't be assumed without considering the hand as a whole. We will demonstrate this in some of the examples that follow by showing how the play of the suit depends on broader considerations about the whole hand.",
      "Finally, if you imagine memorizing all of these combinations, just don't. There are far too many of them, even if we're only offering a dozen or so here. The point you should always be thinking about as you go through these examples is the reasoning behind them, and applying these principles to other suit holdings. As with so much of bridge, understanding the logic is much more useful than memorization.",
      "As you work through the examples and exercises, you should always ask yourself the following questions, in order:",
      {
        "ol": [
          "**How many tricks do I need from this suit?** (Not always “all of them.”)",
          "**Which missing cards matter, and where must they be for me to get those tricks?** Then play as if they are there.",
          "**Which hand do I need to be in, and when?** Plan the order of the honors so you end up on the right side."
        ]
      },
      {
        "note": "**Bad line, good line.** Most of the examples in this lesson play through the same hand twice, once with the key misplay and then properly on the replay, with notes explaining why the correct technique saved the hand. The cards and the defenders' plays are the same both times; only declarer's choices change. Press the yellow-edged button to watch, and use Next or Autoplay at the table."
      }
    ],
    "concepts": [
      {
        "id": "14.1",
        "name": "Example 1: AQ5 opposite KJ862",
        "part": "Playing honors in the correct order",
        "quote": "When holding suits of different lengths between your hand and dummy, prefer to play the honors in the shorter hand first to unblock the suit.",
        "text": [
          "Consider the following card combination:",
          {
            "pre": "North: AQ5\nSouth: KJ862\nNeed: 5 tricks from this suit"
          },
          "From one standpoint, the AKQJ are all equivalent. But there are two issues. If you play one of South's honor cards first, then when you follow up with the A and Q, you'll be stuck in dummy, unable to cash the last two tricks in your hand. If you don't have a separate way to return to your hand, those tricks are lost. And if the suit breaks badly, say one opponent holds the T974, you won't be able to overtake the Q with the K, because that makes the ten into a winner for the opponents. The problem is that playing an honor from South's hand first leaves us stuck in dummy. We say the suit is “blocked”.",
          "However, if we first lead to the A, and then play the Q and then dummy's 5, we'll be back in South's hand to cash our tricks. Playing the honor cards in the correct order unblocks the suit and allows for easy transportation back to the long hand. This leads to our first general principle:",
          {
            "note": "**When holding suits of different lengths between your hand and dummy, prefer to play the honors in the shorter hand first to unblock the suit.**"
          },
          {
            "demo": "L14-01A"
          }
        ]
      },
      {
        "id": "14.2",
        "name": "Example 2: A82 opposite KQT75",
        "quote": "Don't assume that suits will break evenly. Your play should preserve options, where possible, to succeed even when suits break badly.",
        "text": [
          "This suit seems nearly identical, but with a slight twist.",
          {
            "pre": "North: A82\nSouth: KQT75\nNeed: 5 tricks"
          },
          "The Q that was in dummy moves over to declarer, and the J has been demoted to the T. But this presents a new challenge. In the previous example you could pick up the whole suit, playing your cards in the correct order, any time the suit breaks either 3-2 or 4-1. But missing the J, you could be sunk by a 4-1 break. If West has the J and three others, there's nothing you can do to avoid losing a trick. But if East holds the J and three others, you could finesse against that J, if you play the honors carefully.",
          "The key is realizing when you'll know about that bad break, and planning the play so as to preserve the finessing position when that information emerges. Here, we play a top honor from South first and then cross to dummy's A. If West shows out on the second round, we know East has the J and can take the marked finesse to win all 5 tricks. If we win dummy's A on either the first round of the suit or the third round, we will not be able to run that finesse. A second general principle:",
          {
            "note": "**Don't assume that suits will break evenly. Your play should preserve options, where possible, to succeed even when suits break badly.**"
          },
          {
            "demo": "L14-02A"
          }
        ]
      },
      {
        "id": "14.3",
        "name": "Example 3: QJ3 opposite AT874",
        "quote": "If you can lead an honor from the short hand to run the finesse, then if it wins you can repeat the finesse immediately.",
        "text": [
          "Sometimes you need to repeat a finesse. With plenty of transportation, that's usually not a problem, although in a trump contract there's always a risk that relying on transportation in side suits to take finesses will allow the opponents to trump in on those side suits. But transportation is usually a limited resource, and using it to repeat finesses may foreclose other important uses of those entries. If you can lead an honor from the short hand to run the finesse, then if it wins you can repeat the finesse immediately. We saw examples of this technique in Playing With Finesse. Here's another that combines the missing honor (the J, in that case) in the previous example with this technique.",
          {
            "pre": "North: QJ3\nSouth: AT874\nNeed: 5 tricks"
          },
          "On this hand, you're in dummy and need to play the suit for 5 tricks. Lead the Q. If East holds the K, she should duck, and the Q wins. You're still in dummy, so you repeat the finesse by leading the J. This time East covers with her K and you win your A, with West showing out. So far so good! East still holds the 9, and your T8 sit over it, but now you're in the wrong hand: the card that has to lead through East is dummy's last one, the 3. You need one more way into dummy in another suit. Cross over, lead the 3, and you can beat whatever East plays as cheaply as possible.",
          "If instead you'd led the T after winning the A, you'd have been fine with a 3-2 break, but when East turns up with K9xx you'd have lost the ability to finesse against the 9 and would have to concede a trick in the suit. Notice that even when you handle the suit perfectly, it can still depend on an entry somewhere else in the hand. (If East covers the Q right away, dummy's J becomes your way back, and you won't need the outside entry.)",
          {
            "demo": "L14-03A"
          }
        ]
      },
      {
        "id": "14.4",
        "name": "Example 4: AK752 opposite 64",
        "part": "Timing (Quack quack!)",
        "partIntro": [
          "For novice declarers, the scariest thing is to lose a trick. But unless you're declaring a grand slam, losing tricks is inevitable. The key is knowing which tricks to lose, when to lose them, and to whom. These things matter, and tactically losing a trick is often a necessary element of gaining more tricks in return. Here are some examples."
        ],
        "quote": "When trying to take all available tricks in a suit, if we have to lose one along the way, it's better to lose it earlier.",
        "text": [
          {
            "pre": "North: AK752\nSouth: 64\nNeed: 4 tricks"
          },
          "For the novice, it is hardly conceivable that this combination could generate four tricks. Two, yes, but other than the A and K, it's hard to see how those spot cards can take more. But if the missing 6 cards are divided evenly (each opponent holds 3), we could play the A and K and one more. The opponents would win the third round, but dummy's remaining spot cards would be good. Note that relying on a 3-3 break is unwise, since it only happens about one time in three, but if we need the tricks, this is how we would approach them.",
          "But what if dummy's other entries are depleted? We can't get back to dummy to cash those carefully established tricks! We're going to have to lose a trick in this suit eventually, but if we duck the first round (play low from both hands), we still have transportation back to the A and K and (fingers crossed) can take the last 2 tricks in the suit. The first advantage of this line of play is that with limited or uncertain entries to dummy, this may be the only way we will be able to take 4 tricks. A less obvious advantage is that this method keeps us in control of the suit in case that 3-3 break doesn't materialize. We lose the first round, and if the subsequent A and K don't clear the suit, we're still in control of the lead and can move on to a more promising alternative.",
          "This is a matter of timing. By controlling when we lose the trick, we can improve our chances of success. We enshrine this as another sound principle:",
          {
            "note": "**When trying to take all available tricks in a suit, if we have to lose one along the way, it's better to lose it earlier. This will sometimes involve ducking an early round of the suit to maintain transportation or to maintain control of the hand later.**"
          },
          {
            "demo": "L14-04A"
          }
        ]
      },
      {
        "id": "14.5",
        "name": "Example 5: AK532 opposite 84",
        "quote": "The correct play of any suit depends on how that suit fits into the needs of your contract.",
        "text": [
          "Now the opposite of the last example.",
          {
            "pre": "North: AK532\nSouth: 84\nNeed: 2 tricks"
          },
          "So far, all of our examples have sought the maximum possible number of tricks in the suit in question. But often the need is to minimize the losers, or to use dummy's winners for other purposes. In a trump contract, it would usually be wrong to duck the first round in the hand above. You are seeking to minimize losers, and losing a trick in that suit might be silly. This is to emphasize the point above that the correct play of any suit depends on how that suit fits into the needs of your contract. Don't take the lesson to imply that with this holding, it's always right to duck a round first.",
          "The same goes in no-trump. In the demonstration below you need only two diamond tricks, and losing the lead would let the opponents run their long suit. Ducking a round, as in Example 4, would hand them the lead for nothing.",
          {
            "demo": "L14-05A"
          }
        ]
      },
      {
        "id": "14.6",
        "name": "Example 6: K942 opposite A76",
        "quote": "Duck a round early, then cash the honors so the suit ends in the hand with the long card.",
        "text": [
          {
            "pre": "North: K942\nSouth: A76\nNeed: 3 tricks"
          },
          "As with the previous example, we have 7 cards in the combined suit with the A and K. **If we need 3 tricks** in the suit, we will have to find the opponents' 6 cards evenly split. The correct play is usually to duck a round early, for the same reasons as in Example 4. When we get back in, we'll cash the A and K and hope the last card in dummy is good. Note that once again the order matters. If we cashed the K and then the A, we would need some other way to get to dummy to cash the winner we established. But just as in Example 4, we will need to decide whether trying for a third trick in this suit is the right approach to the hand before we lose a trick that we don't really need to.",
          {
            "demo": "L14-06A"
          }
        ]
      },
      {
        "id": "14.7",
        "name": "Finesse or drop? The rule",
        "part": "Eight ever, nine never",
        "quote": "With 8 cards missing the Q, finesse (eight ever). With 9 cards, play for the drop (nine never).",
        "text": [
          "This is a useful mnemonic for how to handle the situation where your side holds 8 or 9 cards in a suit missing the Q. The rule addresses whether you should finesse for the Q, or play the A and K hoping for a drop. With 8 cards, finessing works about half the time, whereas playing for the drop is going to work about a third of the time. So merely as a question of which approach is better at maximizing the trick yield of this suit, finessing is better. (When is it better to finesse with 8 cards missing the Q? Ever.) But with 9 cards missing the Q, the advantage goes to playing for the drop, by a fairly small percentage. (When to finesse with 9 cards missing the Q? Never.)"
        ]
      },
      {
        "id": "14.8",
        "name": "Ever and never are overstated",
        "quote": "Any indication that one opponent or the other is more likely to hold the missing Q tilts the odds toward the finesse.",
        "text": [
          "Both Ever and Never are substantially overstated, though. For example, holding AJ73 opposite KT82 as trumps, it might be better, depending on the whole hand, to play the A and K, and if the Q has not appeared, you'll be in control to move on to something else. Additionally, drawing a third round of trumps spends two of your trumps to take one of theirs, and it may be better to abandon the suit and try to score as many tricks by ruffing as possible.",
          "On the flip side, the very slight edge of playing for the drop in the case of a 9-card suit means that any indication that one opponent or the other is more likely to hold the missing Q tilts the odds toward the finesse. For instance, if West has opened a weak two-bid, he holds six cards in his suit and East holds most of the rest; East is more likely to hold your missing Q. A more accurate slogan than Eight Ever, Nine Never is Eight Usually, but not Always, Nine Not in most situations, but Sometimes. More accurate, but not as catchy."
        ]
      },
      {
        "id": "14.9",
        "name": "Example 9: Keep the dangerous opponent off lead",
        "part": "Avoid trouble",
        "partIntro": [
          "Avoidance play is a significant subject in its own right, and properly treated as a more advanced topic. But at the basic level, it just means identifying one opponent or the other as a risk and arranging to keep them off the lead. Here's an example:"
        ],
        "quote": "Identify the opponent who can hurt you, and arrange that only the other one can win the trick you have to lose.",
        "text": [
          {
            "pre": "North: ♠A9  ♥73  ♦AQ754  ♣KJ92\nSouth: ♠J5  ♥A84  ♦K96  ♣AT764"
          },
          "West deals and opens a weak 2H (a strong 6-card suit and not much else; see Preemptive Bidding), and you end up declaring 3NT. West leads the K of hearts. This looks like a great contract: 4 or 5 clubs, 5 diamonds if that suit breaks evenly, and a couple of aces on the side. What could go wrong?",
          "First of all, duck this trick! If you take it, West's 5 remaining hearts can score as soon as their side gets on lead. You can afford to win the second heart, because that will at least exhaust East of her hearts, so that she won't be able to harm you by returning West's heart suit.",
          "The key suit on the hand is clubs. Following the Eight Ever, Nine Never rule, you lead to the K of clubs (all following suit) and then back toward your AT. Alas, East shows out, and you can't play another round without letting West win his Q and cash his hearts. So you try diamonds, and to your horror (but not surprise), West shows out on the second round of diamonds. Now you can't come to 9 tricks.",
          "The solution to this unfortunate layout is to spurn the Nine Never rule and finesse so that only East can win the missing Q of clubs. Cash your A first (if East happens to hold a singleton Q, that earns an overtrick), then lead toward dummy's KJ and play the J if West follows low. It's more likely than not to lose to East, but she can't hurt you. Meanwhile, you've established at least 4 clubs and 3 diamonds, and a heart and a spade. Congratulations! You've navigated a bit of a minefield, keeping the dangerous opponent off the lead.",
          {
            "demo": "L14-09A"
          }
        ]
      },
      {
        "id": "14.10",
        "name": "Example 10: Q63 opposite J75",
        "part": "Just no...",
        "quote": "Some card combinations should just be left alone: let the opponents break the suit.",
        "text": [
          "Some card combinations should just be left alone. If you can maneuver the opponents into leading the suit, you have some positional protection. If you have to lead the suit, that protection disappears. Here's a canonical case:",
          {
            "pre": "North: Q63\nSouth: J75\nNeed: 1 trick"
          },
          "If you break this suit (lead it first), you're unlikely to take a trick, whereas if the opponents break the suit, you're guaranteed to win a trick, regardless of how the opponents' A and K are divided. If you do absolutely need to develop a trick in this suit, lead toward the Q, and when you get in after that loses, lead back toward the J. This will work whenever one defender holds the A and K in the same hand, but we can discount that holding in West's hand, because he would very likely have led one of those honors in the first place."
        ]
      }
    ],
    "outro": [
      "[The Play of the Hand at Contract Bridge](https://www.amazon.com/dp/0064632091), by Louis Watson, is widely considered the definitive work on the subject. Of relevance to the subject of this lesson, it provides a comprehensive catalog of card combinations and the correct way to play them."
    ]
  },
  {
    n: 13, title: 'Bidding Over the Opponents',
    practiceIntro: [
      { h: 'The practice hands' },
      'In this lesson the opponents get into the auction too, so the hands come in two kinds:',
      { list: [
        '**Some you declare.** Your side wins the auction, you play the hand from South, and the planning pause before trick one works as before.',
        '**Some you defend.** East-West win the auction, East is declarer, and you, South, make the opening lead. After the lead the hand plays itself, stopping only when there is a card for you to choose.',
      ] },
      'Either way, the bidding is the main event.',
    ],
    intro: [
      'In Otto-World, the opponents\' cards are evenly divided, finesses win (mostly), and the opponents are quiet during the auction. In real life, not so much, particularly that last bit. On average, the opponents open the bidding half the time. That doesn\'t mean your side has to shut up. This lesson begins the discussion of a few options you have for competing after the opponents open the bidding. We continue the discussion in greater depth in the Competitive Bidding lesson (Intermediate).',
    ],
    concepts: [
      { id: '13.1', name: 'A good suit and an opening hand',
        part: 'Overcall in a suit',
        quote: 'For now, we\'ll agree that an overcall shows a good 5-card suit or longer and a hand of opening strength.',
        text: [
          'When the opponent to your right has the temerity to open 1 of a suit, you can bid over her opening bid with a suit of your own. This is called an “overcall”. For now, we\'ll agree that it shows a good 5-card suit or longer and a hand of opening strength. A couple of examples:',
          { pre: 'S: 5\nH: KJ8\nD: AQJ982\nC: QT4' },
          'Partner deals and passes, and your right-hand opponent (RHO) opens 1S. You have an opening hand and a very nice suit. Overcall 2D.',
          { pre: 'S: KQT75\nH: 85\nD: AK4\nC: T93' },
          'Your RHO deals and opens 1C. You have an obvious 1S overcall. The same would be true for an opening bid of 1D or 1H.',
        ] },
      { id: '13.2', name: 'When they bid your suit, stay out of their way',
        quote: 'When an opponent is bidding your best suit, stay out of their way.',
        text: [
          'But with the second hand above, you should not overcall 1S if RHO opens 1S, obviously! This example illustrates two important points about overcalling:',
          { list: ['When an opponent is bidding your best suit, stay out of their way.', 'Sometimes you won\'t be able to get into the auction, even with quite a decent hand.'] },
          'In the next sections we\'ll see some other tools we might use to get into the auction.',
        ] },
      { id: '13.3', name: 'Balanced, 15-17, their suit stopped',
        part: 'Overcall in NT',
        quote: 'An overcall of 1NT shows the same hand as an opening bid of 1NT, with one important additional requirement: something that can “stop” the opponents from running their suit.',
        text: [
          'When RHO opens 1 of a suit, an overcall of 1NT shows the same hand as an opening bid of 1NT (15-17 HCP, balanced distribution), with one important additional requirement: you should have something in the way of high cards that can “stop” the opponents from running their suit at NT. This could be the A or K of their suit, or even Qxx.',
          { pre: 'S: AJT\nH: K974\nD: KT\nC: AQ92' },
          'Over an opening of 1S by RHO, you can bid exactly what you were going to bid anyway, 1NT. You have spades solidly stopped.',
          { pre: 'S: T7\nH: AQJ\nD: KQ65\nC: AJ95' },
          'Same situation. RHO opens 1S and you have just as nice a hand as before. But because you can\'t stop the run of the spade suit, and don\'t have a suit of your own, you must pass. 😒',
        ] },
      { id: '13.4', name: 'What the double shows',
        part: 'The takeout double',
        partIntro: ['This is a new idea: your first convention! So far, all of our bids have been natural, in that they convey something specific related to the suit (or NT) attached to the bid. In the case of a suit bid, you\'re offering a long suit or showing support for a suit bid by partner. A notrump bid shows scattered values in a balanced hand. In contrast, a conventional bid is generally unrelated to the associated strain (suit or NT). Rather than pointing at a potential contract, it asks a pre-agreed question (How many aces do you have? Do you have a 4-card major?) or maybe instructs partner to do something specific at their next turn (Bid spades). Note the use of the word “pre-agreed”. A convention has to be discussed and agreed to by both partners. Well, except this one. It is played pretty universally and requires no specific discussion.'],
        quote: 'The double of an opening bid is used to show opening bid values and support for the other suits.',
        text: [
          'The takeout double is conventional in that rather than conveying enthusiasm about defending, it says rather the opposite. We will motivate this convention with an example: assume that your right-hand opponent has dealt and opened 1H. What do you bid with this hand?',
          { pre: 'S: KJ52\nH: 9\nD: AT74\nC: KQ86' },
          'Nice hand! If RHO had passed, we would have cheerfully opened the hand, probably with 1C. But overcalling is unappealing. We have plenty of points to bid, but no clear direction, and especially no 5-card suit of our own. Notably, and canonically for our purposes, we have strong support in any of the other three suits than the one bid by RHO.',
          'The solution for this hand type is to Double the opening 1H bid. The nominal purpose of the double is to express skepticism about the viability of the opponent\'s suggested contract with the hope of a big payday in defensive tricks. But that is extremely unlikely at the 1-level, both because you\'ll have to take a lot of tricks on defense to show a profit and because the opponents can cheaply escape to a more playable spot, forewarned that you hold a fistful of their proposed trump suit. So using the double to penalize the opponents at this level is almost entirely worthless. Instead, the double of an opening bid is used to show the hand type above, i.e., opening bid values and support for the other suits. Ideally, this “takeout double” promises 4-card support for any unbid major suit, although if you use it against a minor-suit opening, it could be based on 4 cards in one major and 3 cards in the other.',
        ] },
      { id: '13.5', name: 'Partner must bid; don\'t tell the story twice',
        quote: 'If your left-hand opponent passes your double, partner is absolutely required to bid, even if (especially if) they have no points at all.',
        text: [
          'The name “takeout double” points to one very important aspect of the convention: if your left-hand opponent passes your double, partner is absolutely required to bid, even if (especially if) they have no points at all. Allowing the opponents to play a doubled contract at the one-level, especially when you don\'t have their trump suit, is likely to be a disastrous mistake. This in turn means that the doubler needs to tread very carefully in bidding more. For example, with the hand above and facing the following auction:',
          { auction: ['', '1H', 'Dbl', 'P', '1S', '2H', '?'] },
          'Be careful! It seems obvious to raise partner\'s suit, but in fact, you must pass. You forced partner to bid and suggested spades with your takeout double. Partner may have 0 HCP and maybe only a 3-card spade suit. Raising partner\'s spades would be an example of “telling the same story twice”, that is, you\'ve already described your hand quite accurately. If there\'s more to be done, it should be up to partner to compete further.',
        ] },
      { id: '13.6', name: 'Answering a takeout double',
        quote: 'After your takeout double, any forced bid by partner shows only 0-9 HCP. With 10 or more HCP, partner should make a more aggressive bid.',
        text: [
          'After your takeout double, any forced bid by partner (forced if your LHO passes the double) shows only 0-9 HCP. With 10 or more HCP, partner should make a more aggressive bid, perhaps by jumping a level at her turn, e.g.:',
          { auction: ['', '1H', 'Dbl', 'P', '2S'] },
          'Even that is not forcing, just announcing that your side has most of the points and picking a suit based on your promise of support for the unbid spade suit. With the minimum takeout double we started with, it\'s a close call whether to bid again. On the one hand, your hand is better having heard your partner\'s enthusiasm, but again, you don\'t actually have much extra for your double. Both a (conservative) pass and an (aggressive) bid of 3S could be right.',
          'It\'s not likely to come up, but for the doubler\'s partner to show a strong interest in game, that is, 13 or more points, they should “cue-bid”, i.e. bid the opponent\'s suit, to show a hand of opening strength or more. In this case, a bid of 2H from partner is how she could show such a strong hand. Note that this bid doesn\'t suggest playing in the opponent\'s heart suit, but rather shows an opening hand and usually confirms an interest in the unbid major, in this case spades.',
        ] },
      { id: '13.7', name: 'Double, then bid your own suit',
        quote: 'A takeout double can also be used to show a very strong hand with its own suit.',
        text: ['Note that a takeout double can also be used to show a very strong hand with its own suit, typically at least 17+ HCP and a decent 5-card or longer suit. The doubler shows this hand by bidding the suit at her next turn.'] },
    ],
  },
  {
    n: 5, title: 'Responding to NT', date: '7 June 2021', introFold: 'Background: conventional bids',
    intro: [
      { h: 'Review' },
      "When we presented our original description of bidding three weeks ago, we offered a fairly robust schedule of possible responses to an opening bid of one-in-a-suit. In contrast, the response structure for responding to an opening 1NT bid consisted of just two bids: 2NT showing a balanced 8-9 high card points and 3NT showing a balanced 10+ points. What to do with virtually any other hand type was left open. We hope to begin filling in those gaps with today's lesson. We begin by introducing a new class of bids.",
      { h: 'Conventional Bids' },
      'As the rules stipulate, any bid is an offer to play a contract, specifically in the trump suit (or no-trump) that is named in the bid. The bidding agreements we outlined originally are generally “natural” bids in that they at least provisionally suggest something about your distribution related to what you\'re bidding, either some agreed-upon length in the bid suit or in the case of NT, a balanced hand pattern.',
      'However, many bids have a distinct, agreed-upon meaning that says nothing at all about an interest in playing in the bid suit (or no-trump), but are asking specific questions or making highly specific claims about the strength or distribution of one\'s hand, or about specific features of one\'s hand. These are called “conventional” bids. You must agree with your partner about the circumstances and meaning of such bids. Here are some examples:',
      { list: [
        '**Blackwood Convention:** A bid of 4NT in most circumstances asks “How many aces do you have, partner?” When followed up with a bid of 5NT, the Blackwood bidder is asking “How many kings do you have?” In neither case is the bidder really offering to play in that contract. Likewise, the responses to Blackwood have no relationship to the named suit, but just answer the question. The purpose is to explore whether a small slam (and then maybe a grand slam) might be makeable.',
        '**Stayman Convention:** This is what we will study today. A response of 2C to partner\'s 1NT opening bid has no relationship to the club suit; indeed, the 2C bidder may have no clubs at all. Instead, it asks the NT bidder to show any 4-card major suit holdings (hearts and/or spades).',
        '**Takeout Double:** When the opponents open the bidding, a double theoretically expresses confidence in setting the opponents. But a takeout double has nearly the opposite meaning. It shows a good hand (generally at least an opener) with support for the OTHER 3 suits. This turns out to be far more useful than waiting for a hand that is good enough to ensure a set of the opponents\' one-level contract.',
      ] },
      'There are dozens of these kinds of bids. The three outlined above are easily the most common ones. By the end of the year, we will have learned about these and another 3-5 highly useful conventions. For now, we will concentrate on how the Stayman 2C bid can provide a framework for a sensible response structure after a 1NT opening.',
    ],
    concepts: [
      { id: '5.2', name: 'The Stayman 2C bid, and opener\'s answer',
        quote: 'It requests opener to rebid in a 4-card major if they have one (opener rebids 2H if they have both hearts and spades) and otherwise rebid 2D.',
        text: ['When your partner opens 1NT, you still have the standard 2NT and 3NT response available, but you will generally not make those bids if you have a 4-card or longer major suit. Instead, a response of 2C over partner\'s 1NT (and subsequent pass by opponent) shows 8+ HCP and at least one 4- or 5-card major suit. It requests opener to rebid in a 4-card major if they have one (opener rebids 2H if they have both hearts and spades) and otherwise rebid 2D.'] },
      { id: '5.7', name: 'Stayman over 2NT',
        quote: '…in that situation, 3C is Stayman, showing 4+ HCP and at least one 4- or 5-card major.',
        text: ['**Reminder:** our 2NT opening shows a balanced hand with 21-23 HCP.', 'Technically, that defines the Stayman convention, with the additional note that the exact same structure works over an opening 2NT bid, i.e. in that situation, 3C is Stayman, showing 4+ HCP and at least one 4- or 5-card major.'] },
      { id: '5.1', name: 'Responses to 1NT',
        quote: 'A player who responds to 1NT with something other than 2C is conveying clear information.',
        text: [
          'What is powerful about this convention is how it opens up other bids to clear meaning. A player who responds to 1NT with something other than 2C is conveying clear information:',
          { list: [
            '2C (Stayman) – 8+ HCP and at least one 4- or 5-card major suit.',
            '2D, 2H, 2S – Fewer than 8 points and a 5- or more likely 6-card suit. You bid this way because your hand is weak and unlikely to be of much help in a NT contract. Opener must pass!',
            '3H, 3S – 8-9 pts, 6-card major suit. This invites opener to go on to game in the suit with a maximum 1NT or to pass otherwise.',
            '4H, 4S – 6+ cards in the named suit. This generally shows 10+ pts and opener must pass!',
          ] },
        ] },
      { id: '5.3', name: 'Responder\'s rebids: when opener rebids 2D',
        quote: '2 of a major shows a 5-card suit and invitational (i.e., 8-9 pts) values.',
        text: [{ list: [
          '2 of a major shows a 5-card suit and invitational (i.e., 8-9 pts) values.',
          '2NT has its original meaning (8-9 HCP) but implicitly has shown a hand with either or both 4-card majors. Opener can pass with a minimum and bid 3NT with extras.',
          '3H, 3S – Shows a five-card suit and game-going values (i.e., 10+ pts). Opener can choose between game in the major or 3NT.',
          '3NT – Same as 2NT rebid but with 10+ HCP.',
        ] }] },
      { id: '5.4', name: 'Responder\'s rebids: when opener rebids 2H',
        quote: '2S shows a 5-card spade suit, denies 4 hearts, and shows invitational values.',
        text: [{ list: [
          '2NT shows a 4-card spade suit, denies 4 hearts, and invites opener to pass or bid game in NT or possibly spades.',
          '2S shows a 5-card spade suit, denies 4 hearts, and shows invitational values.',
          '3H shows 4-card heart support and is invitational to game in hearts.',
          '3S shows a 5-card spade suit and 10+ pts. Opener can bid game in NT or spades.',
          '3NT – Like 2NT but now with 10+ HCP.',
          '4H – Let\'s play a heart game (shows 4-card support).',
        ] }] },
      { id: '5.5', name: 'Responder\'s rebids: when opener rebids 2S',
        quote: '3S – Shows 4-card support and invites game in spades (8-9 pts).',
        text: [
          { list: [
            '2NT – Shows 4 or 5 hearts and invitational values.',
            '3H – Shows 5 hearts and 10+ pts. Opener should bid game in either hearts or NT.',
            '3S – Shows 4-card support and invites game in spades (8-9 pts).',
            '3NT – Shows 4-card heart suit and denies 4S. Opener should generally pass.',
            '4S – Sounds like a good spot.',
          ] },
          'Whew! That looks like a whole lot of stuff to memorize, but in fact it all flows logically from the agreed meaning of the 2C bid together with the fact that we are seeking to determine whether or not we have a major-suit fit and if we have the 25+ pts that will give us a good play for a game contract.',
        ] },
      { id: '5.6', name: 'Responder is the captain',
        quote: 'Once he opens in NT, responder has a pretty clear picture of his hand and drives the decision making.',
        text: ['Also note that the NT opener generally doesn\'t have much thinking to do; once he opens in NT, responder has a pretty clear picture of his hand and drives the decision making. We say responder is the “captain” in such situations.'] },
    ],
    outro: ['A couple of points to wrap up. First, we\'ve said nothing about minor suit auctions. When partner opens in NT, we generally are not interested in playing minor suit contracts. There are other conventions that can be used to explore those options, but we don\'t care about those, at least for now.', 'Second, note that the NT opener generally doesn\'t have much thinking to do; once he opens in NT, responder has a pretty clear picture of his hand and drives the decision making. We say responder is the “captain” in such situations.'],
  },
  {
    n: 6, title: 'Opening Leads', date: '21 June 2021',
    practiceIntro: [
      { h: 'Playing a hand on defense' },
      'Until now, you have mostly been declarer, playing every card for your side. In this lesson\'s hands you are a defender, and the table works a little differently:',
      { list: [
        '**You sit South, on defense.** East ends up as declarer, so you are on lead, and West will be dummy.',
        '**You make your own calls,** usually Pass, and you can tap any call to see what it means.',
        '**Before you lead, a pause asks what the auction told you:** how many points declarer has shown, how many dummy has shown, and so how many partner can hold. A single number or a range is fine.',
        '**You choose the opening lead.** This is the decision the lesson is about. If most players would lead something else, the table says so and explains why, then carries on with that lead.',
        '**After the lead, dummy goes down and the hand plays itself.** Partner\'s cards, declarer\'s cards and your own routine cards appear one by one, with short notes along the way saying what is going on. The table stops only when there is a card for you to choose.',
        '**At the end, all four hands are shown,** with a recap of how your lead worked out, and often what other leads would have done.',
      ] },
      'Watch the play closely after your lead. Seeing how declarer goes about the hand, and where the defense\'s tricks come from, is the best way to learn which leads work.',
    ],
    intro: [
      'The most critical card in many hands is the opening lead. In one sense the defense has an advantage in selecting the opening lead: it can attack declarer\'s weak spot before she can take effective countermeasures. But because the opening lead is “blind”, in contrast to the other 51 cards to be played in the hand, it can be difficult to guess right. These two realities make the opening lead both important and difficult, at least compared to other choices you will face on defense.',
      'What follows are some general rules for opening leads, and then specific recommendations for leads against no-trump and then against suit contracts.',
    ],
    concepts: [
      { id: '6.1', name: 'Read the auction first',
        quote: 'Review the auction to get an initial impression of the hand. How many points has declarer shown? What about dummy?',
        text: [{ h: 'General rules' }, 'Review the auction to get an initial impression of the hand. How many points has declarer shown? What about dummy? Did partner make any noise in the bidding?'] },
      { id: '6.2', name: 'Partner\'s suit',
        quote: 'You can rarely be blamed for leading partner\'s suit.',
        text: ['A suit bid by partner is usually safe. In fact in a competitive auction (one in which both sides are bidding), partner\'s suit bid should generally suggest leading that suit. In any case, you can rarely be blamed for leading partner\'s suit, while if your failure to do so allows an otherwise unmakeable contract to be made, you\'ll have some \'splainin\' to do. From a holding with an honor card, lead that card if it is a doubleton, but underlead that honor with three or more in the suit.'] },
      { id: '6.3', name: 'Top of a sequence',
        quote: 'A lead from the top of a sequence of high cards can be both safe, in that it doesn\'t give anything away, and effective at creating winners.',
        text: [
          'A lead from the top of a sequence of high cards or (not quite as good) a semi-sequence of high cards can be both safe, in that it doesn\'t give anything away, and effective at creating winners. Lead the top card in such a sequence (the card to lead is in bold):',
          { list: ['**K**QJ103', '**A**K108 (against a suit contract; lead low against no-trump)', '**Q**J984', 'K**J**1097 (note that this is an internal sequence)'] },
        ] },
      { id: '6.4', name: 'An unbid suit',
        quote: 'Lacking other information, you might lead an unbid suit.',
        text: ['Lacking other information, you might lead an unbid suit on the theory that opponents are more likely to have high cards in the suits they\'ve bid.'] },
      { id: '6.5', name: 'Against no-trump: longest and strongest',
        quote: 'If your partner has not bid, you will generally do best to lead the 4th highest card from your longest and strongest suit.',
        text: [{ h: 'Leading against no-trump' }, 'Usually your defensive goal against no-trump is to establish a suit in which you can take extra tricks when declarer shows out. If your partner has not bid, you will generally do best to lead the 4th highest card from your longest and strongest suit. Note that it\'s perfectly OK to underlead an ace against no-trump, something you should rarely do against a suit contract.'] },
      { id: '6.6', name: 'Against no-trump: finding partner\'s suit',
        quote: 'Sometimes your hand offers no realistic prospect of establishing and cashing tricks in your own suit.',
        text: ['Sometimes your hand offers no realistic prospect of establishing and cashing tricks in your own suit. You might look for a potential suit in partner\'s hand, especially if the opponents have not bid it.'] },
      { id: '6.7', name: 'Against a suit: don\'t lead away from an ace',
        quote: 'Don\'t lead away from an ace!',
        text: [
          { h: 'Leading against a suit contract' },
          'This tends to be more difficult than the lead against no-trump, mainly because the goals are more difficult to discern. Do we need to be aggressive in cashing winners early, or is it better to play passively and force declarer to do his own work? Should we try to score a trump trick by playing our short side suit? Is it critical to lead trumps to prevent declarer from using trumps to ruff losers early in the play? Here are a few rules for leading against a suit contract:',
          { ol: ['Lead partner\'s suit unless you have a solid reason not to do so.', 'Don\'t lead away from an ace!'] },
        ] },
      { id: '6.8', name: 'Against a suit: short suits',
        quote: 'Leading a singleton in a side suit can be very effective.',
        text: ['**Shortness:** leading a singleton in a side suit can be very effective; if partner can get the lead before declarer draws your trumps, you can score a cheap trump trick. This lead is not nearly so effective if you lead a doubleton (although leading an ace and then a small card from a doubleton can work well), but if you do lead a doubleton hoping for a ruff, lead the top of the two cards first.'] },
      { id: '6.9', name: 'Against a suit: trump leads',
        quote: 'Declarer will often need to use trumps to take care of losers in his own hand, and leading a trump early may disrupt that strategy.',
        text: [
          'A trump lead can sometimes be effective. Declarer will often need to use trumps to take care of losers in his own hand, and leading a trump early may disrupt that strategy. Consider this auction:',
          { auction: ['P', 'P', '1D', 'P', '1H', 'P', '1S', 'P', '3S', 'P', '4S', 'P', 'P', 'P'] },
          'North got very interested after opener\'s 1S rebid, and it seems possible that declarer will want to trump losing diamonds in the dummy. Consider a spade lead to make declarer\'s plan more difficult.',
        ] },
      { id: '6.10', name: 'Top of nothing',
        quote: 'Leading your top spot card from an honorless suit is at the passive end of the passive/aggressive spectrum, but it gives nothing away.',
        text: [
          { h: 'Top of nothing' },
          'Sometimes no lead is appealing. Maybe you have high cards in declarer\'s side suit, or a likely trump trick as long as you don\'t lead away from it, or suits with aces at a trump contract (generally a bad lead). Leading your top spot card from an honorless suit is at the passive end of the passive/aggressive spectrum, but it gives nothing away. Here\'s an example:',
          { pre: '♠ Q 10 5\n♥ 9 7 6 4\n♦ K J 9\n♣ A 10 3' },
          'You\'re South, and the auction proceeds as follows:',
          { auction: ['', '1D', 'P', '1H', 'P', '1S', 'P', '2S', 'P', 'P', 'P'] },
          'You have a good chance of scoring a trump trick, as long as you don\'t lead trumps. Your diamonds are favorably placed behind declarer, and no club card looks right. Lead the 9 of hearts. It\'s not an interesting lead, but it is likely to avoid a mistake.',
          'This is called “top of nothing”, and it is an example of a broader principle: when leading away from one or more honors, lead your smallest spot card. When you don\'t have any honors in the suit you\'re leading, lead a high spot card instead. The lead of a low card suggests that it\'s safe to return the suit to you, while a high spot card suggests you have nothing to offer.',
        ] },
    ],
  },
  {
    n: 7, title: 'Competitive Bidding', date: '28 June 2021',
    practiceIntro: [
      { h: 'The practice hands' },
      'In this lesson the opponents get into the auction too, so the hands come in two kinds:',
      { list: [
        '**Some you declare.** Your side wins the auction, you play the hand from South, and the planning pause before trick one works as before.',
        '**Some you defend.** East-West win the auction, East is declarer, and you, South, make the opening lead, as in Opening Leads. After the lead the hand plays itself, stopping only when there is a card for you to choose.',
      ] },
      'Either way, the bidding is the main event. Watch especially for the moments when the opponents bid over your side and you must decide whether to bid again: count your trumps.',
    ],
    intro: [
      'When the opponents open the bidding, our focus in the auction changes somewhat. The prospect of a game contract for our side, though certainly not eliminated, has become more remote, and so the interest is less about deciding whether our side has the high-card strength for a game contract and more about determining whether we have a suit fit with which we can compete. At the same time, bidding after the opponents have started the auction can help to guide a possible line of attack on defense, which is at least one strong possibility after they have started the auction. The guiding principles in whether or not to enter the auction focus less on total point-count and more on suit length and quality. Here are some general principles.',
    ],
    concepts: [
      { id: '7.1', name: 'Overcalls: fewer points, a better suit',
        part: 'General principles: suit and fit over points',
        quote: 'You should have a somewhat better suit to “overcall”, i.e., enter the auction after the opponents have opened.',
        text: [
          'The high-card requirements for entering the auction are reduced, compared to opening the bidding. You could consider bidding over the opponents with as few as 10 points.',
          'You should have a somewhat better suit to “overcall”, i.e., enter the auction after the opponents have opened. At least 5 cards long, and preferably with some good cards in the suit. This latter consideration should be eased up for major suits, especially spades, as your side has an advantage if you can compete in the higher-ranking suits.',
          'When opening the bidding, you will typically open all hands with 13 HCP, but when overcalling, this imperative is less of a factor. You might well pass over the opponents\' opening bid with a directionless hand of 13 HCP or even more, although the takeout double (see Bidding Over the Opponents) handles many of those hands.',
        ] },
      { id: '7.2', name: 'When to pass',
        quote: 'Don\'t try to get into the bidding in most cases with substantial length and/or strength in the opponents\' suit(s).',
        text: [
          'Don\'t try to get into the bidding in most cases with substantial length and/or strength in the opponents\' suit(s). This sounds like a hand in which neither side has a good fit, and plenty of reason to let the opponents overbid.',
        ] },
      { id: '7.3', name: 'Advancing an overcall',
        quote: 'The key factor in competing further is how well your hand fits with partner.',
        text: [
          'The partner of the overcaller (sometimes called the “advancer”) should remember that the range of overcaller\'s strength is decreased by 3 points or so relative to the strength shown by an opening bid. As compared to responding to an opening bid, advancer should not feel pressured to “keep the bidding open” with every random 6- or 7-point hand. Instead, the key factor in competing further is how well your hand fits with partner. With a strong fit in partner\'s suit (4 cards or more), it can make sense to “advance” the bidding by raising partner with as few as 5 or 6 HCP, but a somewhat stronger hand without a good fit might pass.',
        ] },
      { id: '7.4', name: 'How high should we compete? (Count your trumps)',
        quote: 'With 8 trumps together, be willing to compete to the 2-level; with 9, to the 3-level.',
        text: [
          'Once both sides are bidding, the question is less “how many points do we have?” and more “how many trumps do we have between us?” A handy guide: with 8 trumps together, be willing to compete to the 2-level; with 9, to the 3-level. With only 8, think twice before bidding at the 3-level, and let the opponents have the last word. To count, add what partner has promised to what you hold: an overcall promises 5 cards, and a takeout double (see Bidding Over the Opponents) usually promises 4 in an unbid major.',
          'This guide has a name, the Law of Total Tricks (or just “the Law”), and there\'s a reason it works. You don\'t need the reason to use it, but if you\'re curious, open the box below.',
          { fold: 'Why does this work? (more advanced)', text: [
            'Picture both sides playing in their own best trump suit: we\'re in hearts, say, and they\'re in spades. Now add the tricks we\'d take in hearts to the tricks they\'d take in spades.',
            'First surprise: moving the high cards around changes who takes how many, but hardly changes that total. Take their ace and our king in the same suit. If our king sits behind their ace (on its left), the king takes a trick for us, whether we\'re declaring or defending. If it sits in front of the ace, it\'s a loser for us either way, and the opponents gain that trick, again whether they\'re declaring or defending. A layout that\'s good for one side is bad for the other, so the total stays put.',
            'Second surprise: players who\'ve studied thousands of deals find the total comes out very close to the total number of trumps. If we have 9 hearts and they have 8 spades, the two sides together will take about 17 tricks.',
            'So suppose they bid 2S and we have 9 hearts. If they\'d take 8 tricks in spades, we should take about 9 in hearts, and 3H makes. If they\'d take 9, we\'d take about 8, so 3H goes down one, but they\'d have made 3S, and down one usually costs less than letting them make their contract. Either way, bidding 3H was right. With only 8 hearts, the arithmetic doesn\'t work out as well, which is why we\'re reluctant.',
          ] },
        ] },
      { id: '7.5', name: 'Balanced, 15-17, their suit stopped',
        part: 'The 1NT overcall',
        partIntro: ['Some good hands don\'t fit the general principles above. An opening hand with no long suit of its own calls for a takeout double, from Bidding Over the Opponents. A strong balanced hand calls for the 1NT overcall.'],
        quote: 'An overcall of 1NT shows the same general hand as an opening 1NT bid, with the proviso that you promise some strength in opener\'s suit.',
        text: [
          'An overcall of 1NT shows the same general hand as an opening 1NT bid, with the proviso that you promise some strength in opener\'s suit. After all, the opponents have already named a suit that is the most likely line of defensive attack against your possible NT contract, so you want to be able to keep them from running a bunch of tricks in that suit.',
        ] },
      { id: '7.6', name: 'The takeout double',
        part: 'The takeout double',
        quote: 'A double of an opening bid shows opening values and support for the unbid suits.',
        text: [
          'The takeout double is covered in its own lesson, Bidding Over the Opponents. In brief: a double of an opening suit bid shows opening values and support for the unbid suits (ideally 4 cards in an unbid major), or a very strong hand with a good suit of its own, which the doubler bids next. If the next player passes, partner must bid: a simple bid shows 0-9 HCP, a jump 10-12, and a cue-bid of the opponent\'s suit 13 or more. With a minimum, the doubler then passes: don\'t tell the story twice.',
          'A few of the practice hands include takeout doubles, as a reminder that the same rule applies: count your trumps.',
        ] },
    ],
  },
  {
    n: 8, title: 'Five-Card Majors', date: '5 July 2021',
    practiceIntro: [
      { h: 'The practice hands' },
      'This lesson is about bidding, so the practice hands focus on the auction: you make every call for your side. Some hands you declare; in others partner declares and you watch from dummy\'s seat, or press Claim to skip to the result.',
      'Three of the hands are old friends: deals from Intro to Bidding, bid again with five-card majors. Watch for what changes, and what doesn\'t.',
      'Your six exercises from the lesson text are among the hands too.',
    ],
    intro: [
      'With the pedagogical aim of keeping things as simple as possible (yes, I know...), our initial discussion of bidding made no effective distinction between major and minor suits. Our original chart of opening bids stated that an opening of 1 of a suit promised 4 or more cards in that suit. In fact, most bridge partnerships agree not to open major suits (hearts and spades) with fewer than five cards in the suit. There are two primary reasons to make this distinction.',
      { ol: [
        'Bidding a major suit takes up more room at the important one-level. In the constricted universe of our bidding language, space is at a premium, and it is a sound principle that bids which take up more bidding real estate should be more precise in what they are promising.',
        'The differential scoring between minors and majors (20 points per trick vs 30 points per trick) makes game contracts substantially more attractive in the major suits. Thus our bidding system logically ought to provide more precise tools for uncovering the desirable 8+ card major-suit fit than minor-suit fits. More often than not, game-going hands with minor-suit fits will seek to play in no-trump.',
      ] },
      'In one sense, this is a small change: henceforth an opening bid of 1H or 1S promises a 5-card or longer suit, rather than the 4-card suit we originally stated. However, there are a number of implications for other opening bids as well as for responses and rebids. We\'ll take them in the order they come up in the auction.',
    ],
    concepts: [
      { id: '8.1', name: '1H and 1S promise five cards',
        part: 'Opening the bidding',
        quote: 'In the major suits (hearts and spades) an opening bid promises 5 or more cards in the bid suit.',
        text: [
          'A bid of 1 of a suit still shows 13+ points. In the major suits (hearts and spades), an opening bid now promises 5 or more cards in the bid suit. The other guidelines are unchanged:',
          { list: [
            'With two long suits, prefer to open the longer under most circumstances.',
            'With two 5-card suits, open the higher-ranking suit first.',
          ] },
          'Balanced hands with 15-17 HCP still open 1NT (21-23, 2NT; 24-26, 3NT), and a two-bid still shows 22+ points and at least a 5-card suit, forcing partner to respond.',
        ] },
      { id: '8.2', name: 'No five-card major? Open a minor',
        quote: 'In the minor suits, an opening bid tends to promise 4 cards, but can be made with as few as 3 cards.',
        text: [
          'Occasionally you hold the 13+ points you need to open but without either a 5-card major or a 4-card minor. For example, you could hold a hand with 4 spades, 4 hearts, 3 clubs and 2 diamonds, with 13 or 14 HCP. We will open such hands in our 3-card minor suit, i.e., in this example we would open 1C. So an opening bid in a minor, while usually indicating a 4-card or longer suit, may sometimes be based on a 3-card suit.',
          { list: [
            'With two 4-card suits (now always including at least one minor), bid the lower-ranking one first.',
            'With no 4-card minor, open your 3-card minor. With three cards in each minor, open 1C.',
          ] },
          'That last rule isn\'t universal: some players open the better of two 3-card minors. But opening 1C means a 1D opening almost always shows four or more diamonds.',
          { pre: 'S: AJ97\nH: KQ3\nD: KJ4\nC: T72' },
          'Under our previous agreement, we would have opened this hand 1S, but that would now show a 5-card suit. We don\'t have a 4-card minor and are too weak for 1NT (14 HCP), so we bid a 3-card minor: 1C.',
        ] },
      { id: '8.3', name: 'Raising a major with three',
        part: 'Responding',
        quote: 'Responder should feel more comfortable raising a major-suit opening with as little as 3-card support.',
        text: [
          'Responder should feel more comfortable raising a major-suit opening with as little as 3-card support. Partner has promised five, and your three make eight: a fit.',
          { list: [
            'With 6-9 points and at least 3-card support for partner\'s major suit, raise partner\'s bid to 2 of their suit.',
            'With an opening hand or better and at least 4-card support, raise to 3 (forcing to game).',
            'With 10+ points and a 5-card lower-ranking suit, respond 2 of that suit.',
          ] },
          'For example, partner opens 1H and you hold:',
          { pre: 'S: KT532\nH: Q74\nD: 42\nC: Q95' },
          'Previously, when partner might have held a 4-card heart suit, we would have been tempted to respond in our 5-card spade suit. But since we know partner has at least 5 hearts, support her suit: 2H.',
          'And with a strong hand, you can afford to take your time. Partner opens 1H, and you hold:',
          { pre: 'S: AQT5\nH: K5\nD: AJT753\nC: 3' },
          'Respond 2D. With this much strength opposite an opening bid, you will have room at your next opportunity to bid spades, or to support hearts. Get this auction moving with a bid that at least hints at your strength.',
        ] },
      { id: '8.4', name: 'Over a minor, show your major',
        quote: 'Responder should strain to respond to a minor-suit opening bid with a 4-card or longer major suit.',
        text: [
          'Conversely, responder should avoid raising opener\'s minor suit with fewer than 4 cards, or preferably 5. Opener may have only three.',
          'Responder should strain to respond to a minor-suit opening bid with a 4-card or longer major suit. Responses of 1NT or a raise of opener\'s minor deny a 4-card major.',
          { list: [
            'With 6+ points and a 4+ card higher-ranking suit, respond 1 of that suit. With both majors, bid 1H first.',
            'With 6-9 points and at least 4-card support (prefer 5) for partner\'s minor suit, and lacking a major suit to respond in, raise partner\'s bid to 2 of their suit.',
            'With 6-9 HCP and a balanced hand without a 4-card major, and holding poor support for partner\'s suit, respond 1NT.',
            'With 12-14 HCP and a balanced hand and no good support for partner\'s suit, respond 2NT.',
          ] },
          'For example, partner opens 1D and you hold:',
          { pre: 'S: 7532\nH: Q75\nD: KQT7\nC: 65' },
          'Respond 1S. It\'s tempting to raise partner\'s suit with such chunky support, but it\'s a minor. With likely just one bid for this hand, use it to show your 4-card major.',
        ] },
      { id: '8.5', name: 'Opener\'s second bid',
        part: 'Opener\'s second bid',
        quote: 'Opener\'s rebid of their original suit, especially a major, will usually show 6 or more cards in that suit.',
        text: [
          'Opener\'s rebid of their original suit, especially a major, will usually show 6 or more cards in that suit. A few other second bids come up in the practice hands:',
          { list: [
            'Raise partner\'s major response to 2 with 4-card support.',
            'With a balanced minimum (13-14), rebid 1NT.',
            'With a second suit, bid it, as long as it ranks below your first suit or can be bid at the 1 level.',
          ] },
          'For example, you open 1H and partner responds 1S. You hold:',
          { pre: 'S: 7\nH: KQT92\nD: AT94\nC: Q87' },
          'Rebid 2D. Partner\'s 1S response has somewhat taken the wind out of your sails, so put the brakes on with a modest rebid. 2D shows your second suit and is no stronger than 1NT; 1NT would promise a balanced hand, and a singleton spade isn\'t balanced.',
          'And remember Stayman? You open 1NT and partner bids 2C. You hold:',
          { pre: 'S: K76\nH: A76\nD: Q3\nC: AQJ74' },
          'Rebid 2D. Partner\'s response doesn\'t show a club suit at all. Rather he is asking if you have a 4-card major. You do not, and 2D is the correct answer to that question.',
        ] },
    ],
    outro: [
      { fold: 'The revised bidding chart (everything so far, with five-card majors)', text: [
        'Everything we bid so far, in one place. The parts in bold are what five-card majors change.',
        '**Opening bids.** Balanced: 15-17 HCP, 1NT; 21-23, 2NT; 24-26, 3NT. Otherwise 1 of a suit with 13+ points: **a major promises 5+ cards; a minor usually 4, sometimes 3.** With two 4-card suits, bid the lower; with two long suits, the longer; with two 5-card suits, the higher. 2 of a suit: 22+ points and a 5+ card suit, forcing.',
        '**Responding to 1 of a suit**, roughly in order of attractiveness: fewer than 6 points, pass. **6-9 and 3+ card support for partner\'s major: raise to 2.** **6-9 and 4+ (prefer 5) for partner\'s minor, with no major to bid: raise to 2.** An opening hand or better and 4+ card support: raise to 3, forcing. 6+ and a 4+ card higher-ranking suit: bid it at the 1 level. **6-9 HCP, balanced, no 4-card major to bid, poor support: 1NT.** 10+ and a 5-card lower-ranking suit: bid it at the 2 level. 12-14 HCP, balanced, no good support: 2NT.',
        '**Responding to 1NT:** 7 or fewer points and no long suit, pass; 7 or fewer and a long suit other than clubs, 2 of it, to play. 8-9 balanced without a 4-card major, 2NT (invitational); 10+, 3NT. 8+ with one or both majors of 4 or 5 cards: 2C, Stayman.',
        '**Responding to 2NT:** fewer than 4 HCP, pass; 4+ without a 4-card major, 3NT; 4+ and a 6-card major, 4 of the major; 4+ and one or both 4- or 5-card majors, 3C, Stayman.',
        '**Responding to 2 of a suit:** you must bid at least once. Almost always 2NT, to give partner room. With 3+ card support and a smattering of high cards, raise. Bid your own suit only with a pretty good hand and a good suit.',
        '**Competitive bidding.** Takeout double of an opening suit bid: opening values and support for the unbid suits (ideally 4 cards in an unbid major), or a very strong hand (17+) with a good suit of its own, bid next. If the next player passes, partner must bid: a simple bid, 0-9 HCP; a jump, 10-12; a cue-bid of their suit, 13+. With a minimum, the doubler then passes.',
      ] },
    ],
  },
  {
    n: 9, title: 'Jacoby Transfers',
    practiceIntro: [
      { h: 'The practice hands' },
      'The practice hands come in two kinds, and you sit South in both:',
      { list: [
        '**Partner opens 1NT (or 2NT), and you respond.** You choose between a transfer, Stayman and a no-trump raise, and then make responder\'s second bid. Partner, the no-trump opener, ends up as declarer: that is the whole point. You watch the play from dummy\'s seat, or press Claim to skip to the result.',
        '**You open 1NT (or 2NT), and partner transfers.** You accept the transfer, decide what to do over partner\'s second bid, and then play the hand yourself.',
      ] },
      'A few hands bring back Stayman and the plain no-trump raises, so you keep choosing the right tool for the hand.',
    ],
    intro: [
      { h: 'Why transfer?' },
      'No-trump openings give responder a great deal of information. This includes 2NT and 3NT openings, which show even stronger balanced hands. With a narrow point range and the promise of a balanced hand, responder can picture a narrow range of final contracts. We have already met Stayman as one tool for deciding between no-trump and a major suit. (Minor-suit contracts are less attractive, because game in a minor needs 11 tricks.)',
      'But Stayman will sometimes leave responder as declarer, and that costs us in two ways. The no-trump opener usually has much the stronger hand, and it is better to hide those high cards from the defense than to show them in dummy. And a balanced hand with high cards spread around will often gain a trick when the opening lead comes up to it, as declarer, rather than through it, as dummy. We want no-trump auctions that make the no-trump opener the declarer as often as possible.',
    ],
    concepts: [
      { id: '9.1', name: 'The transfer',
        part: 'How transfers work',
        quote: 'Respond in the suit just below your major: 2D with hearts, 2H with spades.',
        text: [
          'When partner opens 1NT and you have a major suit of five or more cards, respond in the suit just below your major: 2D with hearts, 2H with spades. The same applies over 2NT, one level higher. Your bid shows 5+ cards in the target suit and asks opener to bid that suit. Opener must do so. Now opener will play the contract, whether it ends in the major or in no-trump.',
          'Responder should remember that opener\'s acceptance promises nothing new: opener still has the two or more cards that the no-trump opening guaranteed, and is simply following instructions. At the table, opener tells the opponents about the convention by saying “Transfer” right after partner\'s bid.',
          'That is the whole convention, but its effects are important. Here are some examples. Transfer bids are marked with an asterisk; in the practice hands, tap any call to see what it means.',
        ] },
      { id: '9.2', name: 'Weak hands: transfer, then pass',
        quote: 'This is how responder handles a weak hand with a long major.',
        text: [
          '**1.**',
          { auction: ['1NT', 'P', '2D*', 'P', '2H', 'P', 'P', 'P'] },
          'This is how responder handles a weak hand with a long major. Before, we bid 2H (or 2S) directly to play, and opener passed. The result is the same, except that the no-trump hand stays hidden. Note that we have given up 2D as a weak hand with long diamonds, just as we gave up 2C when it became Stayman. For now, with a weak hand and long diamonds, simply pass 1NT.',
        ] },
      { id: '9.3', name: 'Stayman is still with us',
        quote: 'Most of the time, though, responder now has one or both 4-card majors, not five or more.',
        text: [
          '**2.**',
          { auction: ['1NT', 'P', '2C'] },
          'Stayman is still in use. Most of the time, though, responder now has one or both 4-card majors, not five or more, since with five or more responder will usually prefer to transfer. And with no major at all, the old no-trump raises still apply: 2NT with 8-9, 3NT with 10 or more.',
        ] },
      { id: '9.4', name: 'Six cards: invite with 3, or bid game',
        part: 'Responder\'s second bid',
        quote: 'Responder shows a 6-card spade suit and invitational values (8-9 points).',
        text: [
          '**3.**',
          { auction: ['1NT', 'P', '2H*', 'P', '2S', 'P', '3S'] },
          'Responder shows a 6-card spade suit and invitational values (8-9 points). With a game-going hand, she would bid game after the transfer (4S over 2S), so opener still plays the hand. With less, she would pass 2S, fairly sure there is no game. She knows her side has at least eight spades, so spades are probably safer than no-trump. Opener passes 3S with a minimum and bids 4S with a maximum.',
        ] },
      { id: '9.5', name: 'Five cards and game values: 3NT',
        quote: '3NT is only a suggestion: responder asks opener to choose between game in hearts and game in no-trump.',
        text: [
          '**4.**',
          { auction: ['1NT', 'P', '2D*', 'P', '2H', 'P', '3NT', 'P', 'P', 'P'] },
          'What does this auction tell us? Responder has exactly five hearts and at least 10 points. With more than five hearts, responder would have raised hearts; with fewer than 10 points, responder would have passed or invited rather than bidding game. And 3NT is only a suggestion: responder asks opener to choose between game in hearts and game in no-trump. With two hearts, opener passes 3NT. With three hearts, and certainly with four, opener will usually prefer 4H.',
        ] },
      { id: '9.6', name: 'Five cards and an invitation: 2NT',
        quote: 'Responder shows exactly five spades and 8-9 HCP. Opener now has two choices to make.',
        text: [
          '**5.**',
          { auction: ['1NT', 'P', '2H*', 'P', '2S', 'P', '2NT'] },
          'Responder shows exactly five spades and 8-9 HCP. Opener now has two choices to make. With only two spades, he accepts the invitation with 3NT (a maximum) or passes 2NT (a minimum). With three or more spades, he declines with 3S or accepts with 4S. Note that 3S shows no interest in game: opener has simply decided that spades will play better than no-trump, and that the combined points fall short of game.',
        ] },
      { id: '9.7', name: 'A new suit: forcing to game',
        quote: 'The new suit is natural and forces to game.',
        text: [
          '**6.**',
          { auction: ['1NT', 'P', '2H*', 'P', '2S', 'P', '3D'] },
          'Responder promises enough for game, and maybe more. The new suit is natural and forces to game, and may be the start of a slam search. With decent spade support (three or more), opener should bid 3S; otherwise, 3NT.',
        ] },
      { id: '9.8', name: 'Transfers over 2NT',
        part: 'After a 2NT opening',
        quote: 'Because the bidding starts higher, there is less room to tell invitational hands from game-forcing ones.',
        text: [
          '**7.**',
          { auction: ['2NT', 'P', '3H*', 'P', '3S', 'P', '4S'] },
          'For completeness, here is an auction starting with 2NT. Because the bidding starts higher, there is less room to tell invitational hands from game-forcing ones, but the suit-length meanings are the same. Here responder shows six spades and something like 4-8 points, enough for a good shot at game opposite a 2NT opener.',
        ] },
    ],
    outro: [
      { fold: 'Responding to 1NT, with transfers', text: [
        '**Pass:** 7 or fewer points and no 5-card major (with long diamonds too, for now).',
        '**2♣, Stayman:** 8+ points and one or both 4-card majors.',
        '**2♦ or 2♥, a transfer:** 5+ cards in the next suit up, any strength. After opener accepts:',
        'Pass: weak. 2NT: exactly five, 8-9 points, invitational. 3 of the major: six, 8-9, invitational. 3NT: exactly five, 10+, opener chooses the game. 4 of the major: six, 10+. A new suit: natural, forcing to game.',
        '**2NT:** 8-9, balanced, no 4-card major. **3NT:** 10+, balanced, no 4-card major.',
        'Over 2NT, the same tools one level higher: 3♣ Stayman, 3♦ and 3♥ transfers.',
      ] },
    ],
  },
  {
    n: 10, title: 'Preemptive Bidding',
    practiceIntro: [
      { h: 'The practice hands' },
      'You sit South in every hand, and the hands come in three kinds:',
      { list: [
        '**You preempt.** You choose the opening bid or overcall, and then usually play the hand yourself. Some of these contracts go down: that is part of the plan when you preempt, and the recap shows what the opponents could have made.',
        '**Partner preempts, or opens 2♣.** You decide what to do about it. When partner plays the hand, you watch from dummy\'s seat, or press Claim to skip to the result.',
        '**The opponents play the hand.** A few times the opponents outbid you, and you make the opening lead.',
      ] },
    ],
    intro: [
      { h: 'Review and prelude' },
      'Our bidding system has been largely silent about opening bids above the level of 2. While you might suppose that such opening bids would be based on even stronger hands than our current 2-level openings, the truth is nearer the opposite. **Opening suit bids above the 2-level tend to be weak!** They are based on long and strong suits and will in most cases fall short of opening bid strength. The purpose is to disrupt the smooth communication of the opponents and prevent them from finding suitable contracts, especially game or even slam contracts that might otherwise be available if they had the space to explore properly. The first part of this lesson describes the requirements for such an opening bid, generally called a “preempt”.',
      'At the same time, our current methods (“strong two-bids”) reserve most of an entire level of bidding for hands that come up very infrequently. We will therefore follow the course of virtually all modern bidders and treat most of the 2-level openings like a smaller-scale 3-level preemptive structure. The second half of the lesson focuses on these “weak two bids”. We also have to discuss some way to handle the rare but important times when you really have one of those strong hands.',
    ],
    concepts: [
      { id: '10.1', name: 'Opening three of a suit',
        part: 'Opening three or four of a suit',
        quote: 'An opening bid of three in a suit shows a strong 7-card suit with little or no high cards outside of the suit.',
        text: [
          'An opening bid of three in a suit shows a strong 7-card suit with little or no high cards outside of the suit. A useful standard for a “strong” suit is at least 2 of the top 3 cards in the suit, i.e. a minimum of a king and a queen. It would be rare to have an ace on the side, or as much as a pair of kings. It could include a few points in side-suit queens and jacks.',
          'Understand that a preempt is not necessarily made with the expectation of making your contract. If partner is weak, you will likely fail by a trick or two at least, maybe more. The hope is that your sacrifice will be significantly less than what the opponents could score on their own. While there\'s no shame in failing at any contract, you positively expect to fail at your opening 3-level contract unless partner holds a really solid dummy.',
        ] },
      { id: '10.2', name: 'Too good to preempt',
        quote: 'If the hand starts to look like an opening hand, it may be too strong for a preempt.',
        text: [
          'If the hand starts to look like an opening hand, it may be too strong for a preempt. Remember: while the purpose of this type of bid is to disrupt the opponents, it could backfire and disrupt your side instead. If you have something like an opening hand yourself and open at the 3-level, your partner will not likely credit you with so much, and you could miss an excellent game contract.',
          'For example, as dealer you hold:',
          { pre: 'S: A52\nH: AQJ8753\nD: 53\nC: 9' },
          'Open 1H. This hand is way too good to preempt with. You will keep rebidding hearts, of course.',
        ] },
      { id: '10.3', name: 'Opening four of a suit',
        quote: 'The same general principles apply, except that you will want an 8-card suit to open at the 4-level.',
        text: [
          'The same general principles apply, except that you will want an 8-card suit to open at the 4-level. As dealer you hold:',
          { pre: 'S: AKJT8754\nH: J7\nD: 9\nC: 64' },
          'Open 4S. You might even make it on a good day, but your main purpose is disruption.',
        ] },
      { id: '10.4', name: 'Partner preempts: count aces and kings',
        part: 'When partner preempts',
        quote: 'Judge your prospects for game mostly by the presence of aces and kings in your hand.',
        text: [
          'In responding to an opening preempt by your partner, you should judge your prospects for game mostly by the presence of aces and kings in your hand. Secondary honors in side suits are not apt to be much help. A hand with 3 aces and a king in side suits would generally offer a useful dummy for game. One with as many or more HCP concentrated in queens and jacks would probably not be as useful.',
          'For example, partner opens 3H and you hold:',
          { pre: 'S: AT43\nH: K2\nD: KQ5\nC: AJ72' },
          'Bid 3NT or 4H. Either could be right. With your king in partner\'s suit, it looks like 9 tricks off the top is a cinch, but if something goes wrong, 4H provides a bit more safety. Interestingly, 4H would definitely be preferable if the king of hearts were in another suit. Then you would be much less confident about cashing lots of heart tricks in no-trump.',
        ] },
      { id: '10.5', name: 'Raise the preempt',
        quote: 'You may also choose to advance the purpose of the preempt by raising partner\'s suit with a weak, distributional hand and 4-card support.',
        text: [
          'You may also choose to advance the purpose of the preempt by raising partner\'s suit with a weak, distributional hand and 4-card support for partner. With such a hand, the opponents are virtually certain of at least a small slam and possibly a grand slam, so doing your part to hamper their prospects will make it more difficult for them to find their best spot.',
          'For example, partner opens 2S (a weak two, coming up below), East doubles, and you hold:',
          { pre: 'S: KT53\nH: 4\nD: JT8763\nC: 94' },
          'Bid 4S. The opponents are almost certain of at least 12 tricks if they\'re allowed to play. Make life difficult for them. Even a 700 or 800 point set will likely show a profit compared to what they can score on their own.',
        ] },
      { id: '10.6', name: 'Rule number one',
        quote: 'Once you\'ve preempted, you are basically done.',
        text: [
          '**Rule number one in preempts: once you\'ve preempted, you are basically done.** Don\'t bid again unless partner specifically asks you a question. If partner bids no-trump or a suit of their own, don\'t argue by rebidding your own suit, even if you\'re void in theirs.',
          'For example, you open 3S and partner bids 4D. You hold:',
          { pre: 'S: AQJT954\nH: J53\nD: --\nC: 874' },
          'Pass. Very unhappy, but partner heard your preempt and decided that diamonds was a better spot. Don\'t argue.',
          'In our system, a new suit from the preempter\'s partner is not forcing: partner is choosing the contract. (Many experienced pairs play it as forcing, but we keep it simple.) The same goes after a weak two: only 2NT asks a question.',
        ] },
      { id: '10.7', name: 'Weak two bids',
        part: 'Weak two bids',
        quote: 'An opening bid of 2D, 2H, or 2S shows a decent 6-card suit and less than an opening hand.',
        text: [
          'An opening bid of 2D, 2H, or 2S shows a decent 6-card suit and less than an opening hand. We sometimes stipulate a range of 5-10 HCP, but 10 starts to be too strong. A hand with as much as 11 HCP and a good 6-card suit should definitely prefer to open at the 1-level. The same general considerations outlined above in terms of partner\'s responses and so forth remain, although we tend to be a little more flexible about side-suit aces or kings.',
          'For example, as dealer you hold:',
          { pre: 'S: KQT863\nH: QT7\nD: J83\nC: Q' },
          'Open 2S. A solid weak two bid. The side-suit queens and jacks are just annoying.',
        ] },
      { id: '10.8', name: 'Partner asks with 2NT',
        quote: 'A 2NT response from partner asks you to name a feature of your hand, typically a side A or K.',
        text: [
          'One exception to “once you\'ve preempted, you\'re done”: a 2NT response from partner asks you to name a feature of your hand, typically a side A or K, for purposes of evaluating game prospects. Without such a feature, you will usually rebid your original suit.',
          'For example, as dealer you hold:',
          { pre: 'S: AJT632\nH: 97\nD: K75\nC: T6' },
          'Open 2S. A decent suit, though not quite 2 of the top 3. If partner pursues game with 2NT, you will rebid 3D to show a feature in that suit.',
          'Or you open 2H, and partner bids 2NT. You hold:',
          { pre: 'S: T5\nH: AQT765\nD: K2\nC: 953' },
          'Bid 3D. Partner requested you to bid a side-suit feature, and you certainly have one to show.',
        ] },
      { id: '10.9', name: 'The strong 2♣ opening',
        part: 'The strong 2♣ opening',
        quote: 'An opening bid of 2C is definitely forcing but says nothing about clubs, just promises a 22+ HCP monster.',
        text: [
          'You may have noticed that our list of weak two bids did not include 2C. That\'s because we reserve that bid for all of the hands that we previously would have opened with a strong two bid in a suit. So an opening bid of 2C is definitely forcing but says nothing about clubs: it just promises that 22+ HCP monster. Responder to 2C will usually respond 2D, called a waiting bid, to give opener maximum space to describe their hand. Note that this 2D bid doesn\'t promise anything about diamonds.',
          'There are many agreements and treatments that have been designed to respond and rebid after a 2C opening. One simple rule is that 2C is game-forcing, i.e. any bid short of a game contract is forcing. I prefer to make some simple exceptions. For example, the sequence 2C–P–2D–P–2NT shows a balanced 22-23 points and can be passed by a truly broke responder. Likewise, a rebid of their suit by opener can be passed, e.g., 2C–P–2D–P–2H–P–3C–P–3H could be passed by a responder who can\'t see a trick in their own hand.',
          'For example, partner opens 2C and you hold:',
          { pre: 'S: JT85\nH: Q75\nD: T7\nC: J975' },
          'Bid 2D. This is a waiting bid to allow partner to show what her hand is like. Did you think about “raising” clubs? Remember, partner\'s 2C opening is strong and forcing, but says nothing about that suit.',
        ] },
      { id: '10.10', name: '2♣, then 2NT',
        quote: 'Rebid 2NT to show a balanced 22-23. All of the Stayman logic applies after that.',
        text: [
          'As dealer you hold:',
          { pre: 'S: AQT3\nH: KQ7\nD: AK53\nC: AJ' },
          'Open 2C. After partner\'s expected 2D response, rebid 2NT to show a balanced 22-23. Note that all of the Stayman logic applies after that, with of course appropriate modifications for points. Transfers work too, just as they do over a 2NT opening.',
          'With a balanced 24-25, open 2C and rebid 3NT instead. And note that the 2NT opening itself now shows 20-21 (it was 21-23), and the 3NT opening is gone: weak twos and 2C give us more ways to show the strong balanced hands, so each range can be narrower.',
        ] },
      { id: '10.11', name: 'Preempts in competition',
        part: 'Preempts in competition',
        quote: 'A jump in a major directly over the opponent\'s opening bid of 1 in a minor suit is essentially a weak two bid.',
        text: [
          'These same principles apply in auctions where the opponents have opened. For example, a jump in a major directly over the opponent\'s opening bid of 1 in a minor suit is essentially a weak two bid. A bid of 3D over the opponent\'s 1S opener is preemptive as well. Suit quality becomes more of a factor in these decisions, as it is a strong trump suit that will usually insulate you against the worst disasters, and you already know that at least one of the opponents has a good hand.',
          'The opponents can preempt too, of course. When they jump over partner\'s opening, you just have less room: bid what you would have bid anyway, one level higher if you must.',
        ] },
    ],
    outro: [
      { fold: 'Opening bids, with preempts (the chart so far)', text: [
        '**1 of a suit:** 13+ points; a major promises 5+ cards.',
        '**1NT:** 15-17 balanced. **2NT:** 20-21 balanced.',
        '**2♣:** 22+ points, artificial and forcing. Partner usually responds 2♦, waiting. Opener\'s 2NT rebid shows a balanced 22-23; a 3NT rebid, 24-25.',
        '**2♦, 2♥ or 2♠, a weak two:** a decent 6-card suit, about 5-10 HCP. Partner\'s 2NT asks for a side ace or king.',
        '**3 of a suit:** a strong 7-card suit, little outside, less than an opening hand. **4 of a suit:** the same with an 8-card suit.',
        'After a preempt, partner counts aces and kings to judge game, and raises with support and a weak hand to make the opponents\' lives harder. The preempter is done unless asked.',
      ] },
    ],
  },
  {
    n: 11, title: 'Managing Trumps 1',
    practiceIntro: [
      { h: 'The practice hands' },
      'You declare every hand from the South seat. After dummy comes down, the planning pause asks you to count: your losers, or on cross-ruff hands your winners. Then decide what dummy\'s trumps are for before you touch the trump suit.',
      'Some hands want trumps drawn at once, some want ruffs first, and a few are cross-ruffs. They are mixed together on purpose: the skill is telling them apart. A few of the problems above turn up again, in disguise.',
    ],
    intro: [
      'Beginning players tend to think of no-trump contracts as scarier than trump contracts, especially after their first experience of watching helplessly as the opponents cash tricks in a long suit they\'ve established. But for all the security that the trump suit provides, no-trump contracts are, in principle, easier to play. The goal is clear: establish and cash the necessary winners before the opponents can establish their own suit. In contrast, a trump suit provides a real security blanket, but at the cost of substantially more options about how to approach the hand. This lesson and Managing Trumps 2 focus on how to think about a trump contract, and this especially means how to manage the trump suit.',
    ],
    concepts: [
      { id: '11.1', name: 'Draw those trumps!',
        part: 'Draw those trumps!',
        quote: 'The most common approach will be to immediately try to draw out the opponents\' trumps so as to eliminate the chance they will score cheap ruff tricks.',
        text: [
          'After you\'ve seen the opening lead and the dummy, your first task is to count your losers, and if that number exceeds your allowable losers, determine how to reduce your losers. The most common approach will be to immediately try to draw out the opponents\' trumps so as to eliminate the chance they will score cheap ruff tricks by ruffing in on a side suit. This is the default position (“Millions of people are walking barefoot down Broadway because they neglected to draw trumps.”), but the exceptions are numerous enough that I don\'t want you to draw trumps reflexively without thinking through the problem. Always consider drawing trumps first, and postpone it only for a good reason. In general, you should set about extracting the opponents\' trumps under any of the following conditions:',
          { list: [
            'You don\'t need dummy\'s trumps for another purpose (e.g., trumping losers in your hand, transportation).',
            'You have a legitimate fear of losing a ruff to the opponents if you don\'t draw trumps first.',
            'You have so many trumps between you, typically 9 or more, that you can afford to draw trumps and still have enough trump power in the combined hands to accomplish the rest of your plan.',
          ] },
          'And keep count as you draw: know how many trumps the opponents started with, and keep going until they have none, or only one that is higher than any of yours.',
          'Here are two play problems in which drawing trumps first is the correct line. As usual, you will be declaring as South.',
          { sub: 'Problem 1a' },
          { pre: 'North: ♠ KJ4    ♥ AJT53  ♦ Q7   ♣ J75\nSouth: ♠ AQ762  ♥ KQ2    ♦ J9   ♣ A82\n\nContract: 4♠. Opening lead: ♦K' },
          { fold: 'Answer', text: [
            'This is a very simple hand. Your initial analysis is that you likely have no losers in spades or hearts, 2 losers in diamonds that the opponents look like they will cash, and 2 losers in clubs. The good news is that after the opponents cash their diamond winners, you will be in control and can discard your club losers on dummy\'s long hearts. With no apparent need to defer drawing trumps, your plan, once you get in, will be to draw trumps, then run dummy\'s hearts to discard your club losers.',
            'The only potential issue is to make sure you play the major suits correctly so that you don\'t strand yourself in the wrong hand. So draw trumps by playing the K and J from dummy and returning to hand to win the A and, if necessary, the Q. Then when you play the hearts, play the K and Q from your hand before leading to dummy\'s A.',
          ] },
          { sub: 'Problem 1b' },
          { pre: 'North: ♠ 6     ♥ KJ984  ♦ T632  ♣ T74\nSouth: ♠ J752  ♥ Q7632  ♦ A54   ♣ A\n\nContract: 3♥. Opening lead: ♣K' },
          { fold: 'Answer', text: [
            'There is a loser in hearts and almost certainly 2 losers in diamonds. There are likely 4 spade losers in your hand, but dummy\'s singleton spade will allow you to ruff away 3 of those. So do you need to start ruffing spades immediately after winning the A of clubs? No: you can expect to draw the opponents\' trumps in 2 rounds and still have 3 trumps in dummy to take care of those spades. Your best approach is to lead a trump at trick 2 and finish drawing the trumps before tackling the spades.',
            'If an opponent shows out on the first round of trumps, you might need to re-jig your plan: draw all of the trumps before working on spades, or else come up a trick short at the end.',
          ] },
        ] },
      { id: '11.2', name: 'Ruff losers in the short hand',
        part: 'Not so fast!',
        quote: 'Probably the most common reason to delay drawing trumps is to use some of the trumps in the hand with the fewest of them (typically the dummy) to take care of losers in declarer\'s hand by ruffing them.',
        text: [
          'Probably the most common reason to delay drawing trumps is to use some of the trumps in the hand with the fewest of them (typically the dummy) to take care of losers in declarer\'s hand by ruffing them. In this case, drawing trumps immediately would tend to reduce the number of trumps in dummy needed to cover those losers. You may need to delay drawing trumps until you\'ve addressed that issue.',
          'Note that the extra tricks come from ruffs in the short hand. Ruffing in the long hand (usually yours) scores a trump you were going to win anyway.',
          { sub: 'Problem 2' },
          { pre: 'North: ♠ K96     ♥ QJ52  ♦ 4     ♣ J8764\nSouth: ♠ AQJ732  ♥ K84   ♦ AT7   ♣ 9\n\nContract: 4♠. Opening lead: ♣K' },
          { fold: 'Answer', text: [
            'When we count losers, there are none in spades, 1 in hearts, 1 in clubs, and 2 in diamonds. But lo! The diamond losers in your hand can be trumped in dummy, as long as you don\'t draw trumps prematurely. The plan is to win your A of diamonds when you get a chance, then ruff a diamond in dummy, ruff a club back to your hand, and then ruff your last diamond in dummy. Only then is it safe to draw trumps.',
            'Note that the opponents might try to foil that plan by leading trumps whenever they get the lead. Each trump lead takes one of dummy\'s trumps, so start ruffing as soon as you can. If the defenders manage to lead trumps twice before you can ruff, your plan to ruff two diamond losers is foiled, and you will have to hope for an extra winner in dummy in either hearts or clubs.',
          ] },
        ] },
      { id: '11.3', name: 'The cross-ruff',
        part: 'Back and forth',
        quote: 'Cash your side suit winners, if any, before embarking on your cross-ruff.',
        text: [
          'One of the more satisfying plays accessible to a beginning player is the cross-ruff: using complementary shortness in the two hands to ruff back and forth, scoring all of your trumps separately.',
          'A word of caution: cash your side suit winners, if any, before embarking on your cross-ruff. Otherwise, the opponents may be able to discard their cards in that side suit while you\'re cross-ruffing and then control the hand with their own trumps at the end, turning those side suit winners into losers. Here\'s a fun example:',
          { sub: 'Problem 3' },
          { pre: 'North: ♠ A986  ♥ 4      ♦ J754  ♣ KQT3\nSouth: ♠ K32   ♥ A7532  ♦ –     ♣ AJ962\n\nContract: 6♣. Opening lead: ♦A' },
          { fold: 'Answer', text: [
            'This is a perfect cross-ruff hand. Unless the side suits split horribly, you should be good for 12 tricks by ruffing hearts in dummy and diamonds in your hand. Together with the A and K of spades and the A of hearts, that comes to 12 tricks. But in order to do that safely you need to cash the A and K of spades before starting the cross-ruff. Otherwise the opponents will discard their spades as you trump back and forth while holding onto their own trumps, and take the last 2 or 3 tricks with some combination of trumps and side-suit winners.',
            'Note also that you will fail in 6♣ if you draw even a single round of trumps before embarking on the cross-ruff, because your plan depends on winning 9 separate trump tricks and 3 side-suit winners.',
            'Another mistake to avoid is to trump the early rounds of the side suits with high cards to avoid being overtrumped. This is obvious if you think about it: the risk of getting overtrumped increases as you play more rounds of the side suit. Use your small trumps in both hands early, saving the high ones for when an opponent is very likely to be out of the suit.',
          ] },
        ] },
    ],
    outro: [
      { h: 'Summary' },
      { list: [
        'Count your losers first, and know how many you can afford.',
        'Drawing trumps is the default. Do it at once when dummy\'s trumps have no other job, when you fear a ruff, or when you have enough trumps to draw them and still do the rest of your plan.',
        'Count the trumps as they fall. Stop when the opponents have none left, or only a winner.',
        'When dummy\'s trumps are needed to ruff your losers, ruff first and draw trumps afterward. Only ruffs in the short hand gain tricks.',
        'Ruff low while both defenders still follow, and high once one of them may be out.',
        'In a cross-ruff, cash your side winners first and don\'t lead trumps: every trump is needed to ruff by itself.',
      ] },
      'Managing Trumps 2 looks at other good reasons to wait before drawing trumps.',
    ],
  },
  {
    n: 12, title: 'Managing Trumps 2',
    practiceIntro: [
      { h: 'The practice hands' },
      'You are declarer in every practice hand, playing from South with partner\'s hand as dummy. When dummy comes down, the table pauses and asks you to count your losers. Then ask the question this lesson is about: is there a good reason not to draw trumps right away?',
      'Sometimes there is, and sometimes there isn\'t. A few hands are here to remind you that drawing trumps is still the default, so don\'t learn “never draw trumps” from this set. The three hands from the lesson text are among them. The last hand, the long game from the lesson text, is a stretch: take your time over it.',
    ],
    intro: [
      'This lesson continues the discussion from the previous one. By the order in which we discussed things there, you may have inferred that drawing trumps right away is usually correct, and so it is. Drawing trumps is the default plan in a trump contract: it should always be considered, and only postponed for a good reason.',
      'This lesson is a tour of some of those good reasons. In each example below, declarer has a job that must be done before the opponents\' trumps are drawn, or while they are being drawn. None of this argues against drawing trumps. It argues for counting your losers, and asking what else needs doing, before you start.',
    ],
    concepts: [
      { id: '12.1', name: 'Drawing trumps is still the default',
        part: 'The default, and the exceptions',
        quote: 'Drawing trumps is the default plan: always consider it, and postpone it only for a good reason.',
        text: [
          'In Managing Trumps 1 we drew trumps first whenever dummy\'s trumps had no other job, whenever we feared a ruff, and whenever we had trumps to spare. That hasn\'t changed. Before you postpone drawing trumps, you should be able to name the job that can\'t wait. In this lesson the jobs are:',
          { list: [
            'getting rid of a loser before the opponents get the lead,',
            'using dummy\'s trumps as entries, to reach dummy when you need to be there,',
            'setting up dummy\'s long suit, which also needs dummy\'s trumps as entries.',
          ] },
          'If you can\'t name a job like that, draw trumps. A few of the practice hands look like exceptions and aren\'t.',
        ] },
      { id: '12.2', name: 'Discard a loser before you give up the lead',
        part: 'First things first',
        quote: 'Sometimes there are things that have to be done before you approach the trump suit.',
        text: [
          'Sometimes there are things that have to be done before you approach the trump suit. Consider this hand:',
          { pre: 'Dummy (North)\n  ♠ A K 7\n  ♥ J 9 2\n  ♦ J T 7 2\n  ♣ K Q 6\n\nYou (South)\n  ♠ 4\n  ♥ T 5\n  ♦ K Q 9 8 6 5\n  ♣ A 9 7 4' },
          'Contract: 5♦. Opening lead: the ♣J.',
          'Good thing West didn\'t lead a heart, as the opponents could have cashed two hearts immediately and then sat back to set the contract with the trump ace. As we size up potential losers, there appear to be two in hearts, the fourth round of clubs, and the trump ace. (You can ruff the third round of hearts.) The good news is that you rate to make this contract on the club lead, unless you lead trumps at trick 2. One of those heart losers can be discarded on the second spade winner, and the fourth club can certainly be ruffed in dummy if necessary.',
          'However, if you attack trumps immediately, the opponents will win the ace of trumps and rectify the effects of their unlucky lead by cashing their heart winners at once. To foil this, cash the ♠A and ♠K right away and discard one of your heart losers before you lead trumps. After that, the hand is easy.',
          'The pattern to look for: a trump suit that will give up the lead, a suit where the opponents can take tricks as soon as they get in, and a quick discard on dummy\'s winners. When you see all three, take the discard first.',
        ] },
      { id: '12.3', name: 'Trumps as entries',
        part: 'Need a ride?',
        quote: 'You will sometimes need entries to dummy in order to exploit possible positional advantages, such as taking finesses.',
        text: [
          'One of the challenges of dummy play is to think about how dummy and declarer\'s hands can best complement each other. You will sometimes need entries to dummy in order to exploit possible positional advantages, such as taking finesses. The technical word for managing your entries is “transportation”: the ability to use your high cards to control where the lead needs to be.',
          { pre: 'Dummy (North)\n  ♠ K Q 5\n  ♥ 9 8 5\n  ♦ 7 6 3\n  ♣ J T 4 2\n\nYou (South)\n  ♠ A J 9 7 4 2\n  ♥ J T 2\n  ♦ A Q J\n  ♣ A' },
          'Contract: 4♠. Opening lead: the ♥K.',
          'This time the defense cashes their three heart winners right away and then gets out with a club to your ace, leaving you no room to lose anything more. What now? Counting losers, in addition to the three you\'ve already lost, there\'s only one potential loser, in diamonds. If East holds the ♦K, you can finesse against it twice by leading from dummy. But if you draw trumps immediately, you might not be able to return to dummy to lead diamonds twice.',
          'The correct play is to lead the ♠A first and then a small spade to dummy\'s queen. If the opponents each had two trumps, this completes the drawing of trumps, but more often than not the suit won\'t break that way. Even if a trump is still out, lead a small diamond from dummy now, intending to finesse the queen. This could lose, of course, if West holds the ♦K, but it\'s your only realistic chance, and it\'s a 50-50 shot. Assuming the ♦Q wins, lead a third round of trumps to dummy\'s king, and then repeat the diamond finesse.',
          'Note that if you draw three rounds of trumps before taking the diamond finesse, you\'ll only be able to finesse once, and will almost certainly lose the setting trick to the ♦K. Dummy\'s trumps were your only way back to dummy, so they had a job to do besides drawing trumps.',
        ] },
      { id: '12.4', name: 'Setting up dummy\'s long suit',
        part: 'The long game',
        quote: 'We\'re using dummy\'s trump suit as a stepping stone to establish and then cash long-suit winners in the dummy.',
        text: [
          'In the previous hand we wove the drawing of trumps together with another project: getting to dummy to take two finesses. This hand has a similar theme, except that here we\'re using dummy\'s trump suit as a stepping stone to establish and then cash long-suit winners in dummy.',
          { pre: 'Dummy (North)\n  ♠ A 8 7 6 4 2\n  ♥ K Q J\n  ♦ 9 8 6\n  ♣ 7\n\nYou (South)\n  ♠ 5\n  ♥ A T 9 7 6 3 2\n  ♦ A 4 3 2\n  ♣ A' },
          'Contract: 6♥. Opening lead: the ♦K. (See if you can solve the hand before reading on.)',
          'After a spirited auction with the opponents bidding lots of clubs, you end up in 6♥. Your only losers are in diamonds, but there are two or maybe three of them: too many! How can we dispose of these diamonds?',
          'The answer is to create extra winners in dummy\'s long spade suit. To do so, you\'ll need to lead spades from dummy, ruffing in your hand, several times, to exhaust the opponents\' spades. Then dummy\'s remaining two or three spades can be played to discard diamonds from your hand. This process is called “establishing” a side suit. As in the last hand, we interleave the drawing of trumps with the ruffing of spades.',
          'So win the diamond lead with your ace, immediately lead to dummy\'s ♠A, and ruff a spade in your hand. Lead a trump to dummy and ruff a third spade. If both opponents have followed to three rounds of spades, dummy\'s last three spades are good. Use a second and, if necessary, a third round of trumps to draw the last of the opponents\' trumps, ending in dummy, and cash your spade winners to dump your losing diamonds. The rest are yours.',
          'If, as is likely, the spades break 4-2 rather than 3-3, play a second round of trumps to dummy, ruff dummy\'s fourth spade high, and dummy\'s last two spades are established. Then lead a third trump to dummy to cash those winning spades. You\'ll still have one diamond loser, but you can afford it and still score up your slam. As with the previous hand, note that drawing even a single round of trumps before starting on the spades would likely leave you one entry short to establish dummy\'s spades and then use them.',
        ] },
    ],
    outro: [
      { h: 'Summary' },
      'Drawing the opponents\' trumps early is generally a sound strategy: it\'s always embarrassing to watch the defenders use your trump suit to ruff your winners. So drawing trumps is the default. But your trumps have other uses too, and some of them can\'t wait. In this lesson:',
      { list: [
        '**First things first.** When the trump suit will give up the lead, and the opponents have tricks ready to cash when they get in, take your discard before you touch trumps.',
        '**Trumps as entries.** When dummy has no other way in, dummy\'s trumps may be the entries you need, for a finesse, or to lead toward your honors. Use them for that job as you draw trumps, rather than spending them all at once.',
        '**The long game.** Dummy\'s trumps can be the stepping stones for setting up and then cashing dummy\'s long suit. Start on the long suit before dummy\'s trumps are gone.',
      ] },
      'Together with the reasons from Managing Trumps 1 (ruffing losers in the short hand, and the cross-ruff), these are the main reasons to postpone drawing trumps. In every case, the question at trick 1 is the same: count your losers, then ask whether there is a job that has to be done before, or while, you draw trumps. If there isn\'t, draw them.',
    ],
  },
  {
    n: 15, title: 'Double Trouble',
    practiceIntro: [
      { h: 'The practice hands' },
      'You sit South in every hand. The hands come in three kinds, mixed together:',
      { list: [
        '**Partner opens, they overcall.** You decide between a negative double and a bid of your own.',
        '**You open, partner doubles.** You answer partner\'s negative double, or you make a support double of your own.',
        '**The opponents open.** Partner overcalls or doubles, the opponents raise, and you decide whether a responsive double fits.',
      ] },
      'When partner plays the hand, you watch from dummy\'s seat, or press Claim to skip to the result. Now and then a contract goes down even though the bidding was right: the opponents would have done better in their own suit.',
    ],
    intro: [
      'In the Beginning lesson Bidding Over the Opponents, we introduced the takeout double: a competitive use of a double of an opponent\'s opening bid to show a hand that is not interested in penalizing the opponent but rather has support for the unbid suits in a hand of opening strength. Part of our justification for that usage is that the opportunities to earn large defensive bonuses at low levels are quite rare. The takeout double applies to many more situations that don\'t offer great alternatives for entering the auction when the opponents open.',
      'The same applies to the three types of double we introduce in this lesson: Negative, Responsive, and Support doubles. All are fairly low-level and none of them suggest penalizing the opponents. Instead, like the takeout double, they are used to solve particular problems in competitive bidding. All of these conventional uses of the double share the property of using the double to convey information that would be difficult to convey in a single bid using standard methods, just as a takeout double uses one bid to show three suits at once.',
      'Unlike the takeout double, however, these conventional uses of the double are not common among casual players. They are included as part of the Intermediate bidding lessons because they are common among club and tournament bridge players, and part of the purpose of the Intermediate lessons is to enable you to feel comfortable in that milieu, should you venture into the world of duplicate. You can play a fine game of casual bridge without these, so if that\'s the limit of your bridge aspirations, this lesson may not be for you. Then again, you won\'t know if you don\'t try….',
    ],
    concepts: [
      { id: '15.1', name: 'The negative double: four in the major',
        part: 'Negative doubles',
        quote: 'Use Dbl here (negative double) to show precisely 4 spades. A direct 1S response, in contrast, would promise five or more.',
        text: [
          'The oldest and most common of these conventions is the negative double. We will begin with a bidding problem. As usual, you are sitting South, holding:',
          { pre: 'S: KT83\nH: 72\nD: QT\nC: A9432' },
          'Partner deals and opens 1D and East overcalls 1H. You have 9 HCP, not quite enough for a 2C response, and anyway you don\'t want to pass up the chance to show your 4-card spade suit. So 1S seems clear. But East\'s overcall has given you a way of distinguishing between a 4-card spade suit and a 5+ card spade suit. **Use Dbl here (negative double) to show precisely 4 spades.** A direct 1S response, in contrast, would promise five or more. The double hints at the club suit, although you might do it without a genuine club suit if you\'re prepared to retreat to partner\'s first suit if you don\'t actually hold real clubs.',
          'Here\'s a more formal definition. When partner opens the bidding in one of a suit and the next player overcalls (up to 3S, in most partnership agreements), a Double by you promises support for the other two suits and usually lacks either the suit length or the HCP to bid freely on your own. When you have room to bid a major suit at the 1-level, the negative double shows exactly 4 cards in that major, while bidding the suit directly promises 5 or more. It suggests at least 4 cards in an unbid minor too, although that is not a strict requirement. You would not make a negative double with reasonable support for partner\'s major suit opening, but rather find a way to show that support.',
          'When both majors are unbid, as after 1C and a 1D overcall, the double shows both of them: four cards in each.',
        ] },
      { id: '15.2', name: 'Not enough to bid your suit',
        quote: 'Your hand and suit are not good enough for a 2H call, but you would like to bid something. Double to show this hand.',
        text: [
          'When the overcall takes away the room to show your major at the 1-level, the double can hide a 5-card suit that you are not strong enough to bid at the 2-level. For example, you hold:',
          { pre: 'S: J5\nH: QT963\nD: AJ9\nC: J72' },
          'West deals and passes and partner opens 1D. East overcalls 1S, to you. This is a good hand for a negative double. Your hand and suit are not good enough for a 2H call, but you would like to bid something. Double to show this hand. If partner rebids 2C, you will retreat to 2D.',
        ] },
      { id: '15.3', name: 'Five cards: just bid it',
        quote: 'This sequence promises at least 5S and partner can be comfortable raising your suit with 3-card support.',
        text: [
          'With a 5-card major you can show at the 1-level, bid it, just as you would without the overcall. You hold:',
          { pre: 'S: KJ943\nH: 83\nD: QJ6\nC: 643' },
          'Partner deals and opens 1C and East overcalls 1H. Here, you should compete with 1S, just as you would have done without the overcall. The difference is that this sequence promises at least 5S and partner can be comfortable raising your suit with 3-card support.',
          'And remember: with support for partner\'s major, raise it. Support is the first thing partner wants to hear about.',
        ] },
      { id: '15.4', name: 'Higher overcalls need more',
        quote: 'The high-card requirements vary with the level that the opponent\'s overcall forces the auction to.',
        text: [
          'The high-card requirements vary with the level that the opponent\'s overcall forces the auction to. If the auction allows room to bid at the 1-level, the double can be made with as little as 7-8 points. If the overcall forces the auction to the 2-level, you\'ll need an extra 2-3 points for your negative double, and if the overcall is 2S or 3C, for example, you need pretty close to an opening bid to demand that partner compete.',
        ] },
      { id: '15.5', name: 'Opener answers the double',
        quote: 'Opener should rarely try to convert the negative double to a penalty double by passing, and then only with a strong holding in the opponent\'s suit.',
        text: [
          'Like the takeout double, partner should understand that you are not trying to penalize the opponents, and indeed you could even be void in the overcalled suit. Opener should rarely try to convert the negative double to a penalty double by passing, and then only with a strong holding in the opponent\'s suit. Opener answers the double much as she would answer a takeout double: bid the major partner showed if you have four of them (jumping with extra values), or describe your hand some other way. Here are a few examples from opener\'s seat.',
          { pre: 'S: Q5\nH: AJT\nD: KQ43\nC: J985' },
          'As South, you deal and open 1C. West overcalls 1H and partner doubles. You can\'t support her spades, but a simple rebid of 1NT conveys your hand: hearts well-stopped, a minimum balanced hand, and fewer than four spades.',
          { pre: 'S: KJT2\nH: 4\nD: AK754\nC: AQJ' },
          'On this gem, you deal and open 1D, West overcalls 1H, and partner doubles. Bid 4S! Partner\'s double shows 4 spades and at least 7-8 pts. That looks like a pretty good game contract.',
        ] },
      { id: '15.6', name: 'Responsive doubles',
        part: 'Responsive doubles',
        quote: 'Your bid announces that your side likely has the balance of high cards and you\'re not enthusiastic about partner\'s suit.',
        text: [
          'These are similar to the negative double in that they suggest some specific alternatives for competition, but arise in a slightly different set of circumstances. When your LHO opens the bidding and partner either overcalls or makes a takeout double and then RHO raises her partner\'s suit, a double tends to deny the ability to support partner\'s suit (implicit from the takeout double, explicit if she overcalled) or shows uncertainty about the direction of the hand. It shows strength comparable to or slightly higher than the negative double. Because of the presumptive misfit, partner is somewhat more likely to convert the responsive double to a penalty double by passing. **Your bid announces that your side likely has the balance of high cards and you\'re not enthusiastic about partner\'s suit.**',
          { pre: 'S: JT7\nH: Q8\nD: A832\nC: AT92' },
          'West deals and opens 1H, partner doubles, and East raises to 2H. Double. You\'re not enthusiastic about partner\'s 4-card spade suit, and her takeout double promises support for at least one, usually both, of the minors. Your hand, together with partner\'s double, indicates your side has the balance of points, and you should be able to compete in a minor suit.',
          { pre: 'S: 6\nH: A9\nD: QT742\nC: AJ852' },
          'West deals and opens 1H, partner overcalls 1S, and East raises her partner to 2H. It\'s less clear if one side has a majority of points here, since North\'s one-level overcall could be made with as little as 9 or 10 HCP, but it\'s at least close. Make a responsive double here suggesting competition in one of the minor suits.',
        ] },
      { id: '15.7', name: 'Support doubles',
        part: 'Support doubles',
        quote: 'We can show 3-card support for partner\'s suit with a double. If we raise spades directly, we promise 4-card support.',
        text: [
          'We adopted the 5-card major style to make it easier for responder to raise with 3-card support. A similar problem attaches to the ability of opener to raise responder\'s major suits. Here\'s an example:',
          { pre: 'S: QT3\nH: 63\nD: AK832\nC: AT6' },
          'You deal and open 1D, West passes, partner responds 1S and East comes in with 2H. If East had passed, we might have rebid 1NT here, perhaps casting a fond eye on our spade support. But we can\'t tell whether partner has a 5-card spade suit with which we can compete. **We can show 3-card support for partner\'s suit with a double.** If we raise spades directly, we promise 4-card support, and if we do anything else we\'re denying as many as 3 cards in support of spades. Partner will rebid her spades with 5 or find something else to bid with only 4.',
        ] },
      { id: '15.8', name: 'After a support double',
        quote: 'With the knowledge that your side has 9 spades, you should compete to 3S.',
        text: [
          { pre: 'S: QJT854\nH: 94\nD: A5\nC: 975' },
          'Partner (North) opens 1D, East passes and you respond 1S. West comes in with 2C and partner makes a support double, promising 3 spades with you. East raises to 3C. With the knowledge that your side has 9 spades, you should compete to 3S. Partner should not treat your bid as invitational, but recognize that you are merely competing to the level corresponding to your combined trump lengths, in accordance with The Law.',
        ] },
    ],
    outro: [
      'These doubles, like the takeout double itself, are all examples of using the double to expand and clarify our holdings in competitive bidding situations. They also help us to navigate those auctions in line with the recommendations in the Competitive Bidding lesson by helping us to uncover how many combined trumps we hold in the auction.',
    ],
  },
  {
    n: 16, title: 'Slam Bidding',
    practiceIntro: [
      { h: 'The practice hands' },
      'You sit South in every hand. Sometimes you are the captain, asking the questions; sometimes partner asks and you answer. Whenever 4NT asks for key cards in these hands, it is Roman Key-Card Blackwood, and you can hover over any call (or tap it) to see what it means.',
      'Not every hand is a slam. Some are about stopping in time: in game, or at the five level when two key cards are missing. And now and then a well-bid slam goes down, because the cards lie badly. When partner plays the hand, you watch from dummy\'s seat, or press Claim to skip to the result.',
    ],
    intro: [
      'One of the most exciting things that will happen to you in your bridge career is bidding and making slams. Recall that a small slam is a successful contract to take 12 tricks, and a grand slam is a contract to take all 13 tricks. Because these are relatively rare, our bidding methods have focused on the much more common part score and game hands, and in fact the framework of constructive bidding is mostly focused on assessing whether our side has the values for game and a good strain to play in.',
      'But the bonuses for slams are huge, and it is useful to have some tools in our box to assess the feasibility of those contracts, even if they are unusual. For a small slam, bonuses are 500 or 750, depending on vulnerability, and grand slam bonuses are twice as high. This is on top of the game bonuses that those contracts can earn. A vulnerable grand slam pays more than 2,000 points, and it is deflating to settle for a game when that type of payoff is available.',
      'An obvious risk of bidding a slam is that the opponents will be able to cash the tricks to beat it right off the top. Maybe they can take two aces, or perhaps the AK of trumps. It would be nice to have tools that minimize or avoid these risks. Welcome to slam bidding!',
    ],
    concepts: [
      { id: '16.1', name: 'Blackwood: how many aces?',
        part: 'Blackwood',
        quote: 'This convention uses 4NT to ask partner how many aces she has.',
        text: [
          'To avoid bidding a slam off two aces, we could use this convention to determine how many aces we have on the way to bidding a small slam. An extension of the idea helps us to determine the count of our kings if we learn we have all the aces and are considering a grand slam. **This convention uses 4NT to ask partner how many aces she has.** Partner responds bidding "up the line" at the 5-level to show the number of aces: 5C shows 0 aces, 5D shows 1, 5H shows 2, and 5S shows 3. After the 4NT ask and partner\'s answer, a bid of 5NT asks how many kings, and is a probe toward a grand slam. The same schedule is used at the 6-level to show the number of kings.',
          'Here\'s a hand and an auction. The opponents are silent throughout.',
          { pre: 'S: QJ3\nH: AJ73\nD: KQ64\nC: 82\n\nPartner   You\n1H        3H   (forcing heart raise, 4 trumps)\n4NT       5D   (aces? one ace)\n5NT       6D   (kings? one king)\n6H        Pass' },
          'On this auction, you made a game-forcing raise of partner\'s hearts, and she was so excited she decided to explore for slam using Blackwood. She found you with one ace and decided to look for a grand slam (evidently she has the other 3 aces). Your one king was not enough, and she settled for the small slam.',
        ] },
      { id: '16.2', name: 'Enough for slam? Who\'s the captain?',
        quote: 'The 4NT bidder becomes the captain, asking questions and basing the final contract on the answers he hears.',
        text: [
          'How many combined points do you need to try for a slam? Usually at least 30 for a small slam. I would expect partner to have about 18-20 points on the hand above. The total required points can vary with the degree of fit and distributional values, but 32 or so is generally the range you\'re looking for to start this discussion. These are points, not just high-card points: a long, strong suit or a good fit with shortness adds real value, so a 13 HCP hand with a fine seven-card suit opposite 1NT is worth a slam try. Some points about Blackwood:',
          { list: [
            'We use 4NT for this purpose because it is in most cases an idle bid. 3NT is game, so why bid 4NT? There are situations where 4NT is natural, so be alert to those. Over a NT opening bid, a response of 4NT shows a balanced hand large enough that the combined hands have about 32 points between them (about 16 points in response to 1NT, and 11-12 in response to an opening of 2NT). In these situations, 4NT is not Blackwood.',
            'In the Stayman lesson, we introduced the concept of "captain" of the auction. In that case it referred to the responder to an opening NT, since responder has such a specific read on opener\'s hand. Responder may ask some questions (like 2C) or show invitational values asking opener to go to game with a maximum or settle for a part score with a minimum, but opener is not really asked to go off on her own. Blackwood is the same way. **The 4NT bidder becomes the captain, asking questions and basing the final contract on the answers he hears.**',
            'Don\'t use Blackwood if you won\'t know what to do over the answer. In particular, you should generally be prepared to move on to a small slam if your hands have at least 3 aces between them.',
          ] },
          'And when you have no extra values, don\'t start at all. Bidding game is a perfectly good answer to the question "slam?"',
        ] },
      { id: '16.3', name: 'The quantitative 4NT',
        part: 'Slams in no-trump',
        quote: 'If partner opens 1NT, a jump to 4NT is NOT Blackwood, but is invitational to 6NT.',
        text: [
          'In an auction that starts with no-trump, 4NT has a different job: it is called a quantitative raise. We haven\'t discussed this treatment because we\'ve avoided the subject of slam bidding until now, but **if partner opens 1NT, a jump to 4NT is NOT Blackwood, but is invitational to 6NT.** It shows a balanced 16 points, more or less, so the combined values are around 31-33. Partner is invited to bid slam holding a "good" 1NT or pass the 4NT bid with a "bad" 1NT bid. Compare with the use of the 2NT response to 1NT to invite game. Similarly, a 4NT response to 2NT shows a balanced 11-12 and is invitational to slam.',
          'With more than that (say 18 or so opposite 1NT, or 13 or more opposite 2NT), you don\'t need to invite: just bid 6NT.',
        ] },
      { id: '16.4', name: 'Gerber: 4C asks for aces',
        quote: 'Since we\'re using 4NT for a different purpose on NT auctions, we need some way to ask for aces. We use 4C for this purpose.',
        text: [
          'An adjunct to Blackwood, or more precisely a replacement for it in NT auctions, is another ace-asking convention, Gerber. **Since we\'re using 4NT for a different purpose on NT auctions, we need some way to ask for aces. We use 4C for this purpose:** a jump to 4C directly over partner\'s 1NT or 2NT. The NT bidder\'s responses go up the line, same as Blackwood, except that they start with diamonds instead of clubs. So a reply of 4D to a Gerber inquiry shows 0 or 4 aces, 4H shows 1 ace, 4S shows 2, and 4NT shows 3. We combine the 0 or 4 responses, confident that the Gerber bidder will be able to tell the difference. Just like with Blackwood, a continuation to 5C promises all the aces and asks about kings, with the same response schedule.',
          'Most pairs play both Gerber and Blackwood, but restrict Gerber to those NT auctions, and we will follow that practice.',
        ] },
      { id: '16.5', name: 'Roman Key-Card Blackwood',
        part: 'Roman Key-Card Blackwood (RKC)',
        quote: 'Within the RKC framework, there are potentially 5 "key cards": the four aces and the king of the agreed trump suit.',
        text: [
          'Today most club and tournament players use a variation on Blackwood that probes for more information than just the number of aces, because it counts the K of the agreed trump suit as an ace and also allows the discovery of the Q of trumps. This is more complex, of course, but it does make slam bidding more precise. One thing that is clear is that you have to have a clear idea about the trump suit for it to work. Obviously the ideal situation is where you have a single suit in consideration as trumps, such as 1H - 3H auctions. But rules are useful for otherwise ambiguous situations. Here are some suggestions:',
          { list: [
            'When only one suit has been bid naturally, that suit is trumps for RKC purposes.',
            'When one partner has shown considerable length, maybe by making a preempt in the first place or with a length-showing rebid of her own suit, that should be the RKC trump suit.',
          ] },
          '**Within the RKC framework, there are potentially 5 "key cards": the four aces and the king of the agreed trump suit.** This convention also seeks information about the Q of trumps, or extra length beyond that already promised, which might make up for the absence of the Q. When partner uses RKC (4NT), we reply as follows:',
          { pre: '5C   0 or 3 key cards\n5D   1 or 4 key cards\n5H   2 key cards, without the trump Q or extra length\n5S   2 key cards, with the trump Q or extra unpromised length' },
          'Here\'s an auction using RKC. You are South and you dealt. The opponents are passing.',
          { pre: 'S: AQT72\nH: KQ85\nD: 6\nC: AK3\n\nYou       Partner\n1S        3S\n4NT       5S\n6S        Pass' },
          'You have a powerhouse, but not enough for a 2C opening, so you open 1S. Partner jumps to 3S showing at least 4 spades and an opening hand. Slam seems like a real possibility, but to check if you\'re off 2 key cards, you bid 4NT (RKC). Partner responds 5S, showing 2 key cards and the Q of trumps. But wait! You have the trump Q. Partner must have a fifth trump for her raise. Bid 6S with confidence.',
          'RKC is a sophisticated bidding tool. We will be using it in our exercises, but as always, you can hover over a bid to ask what it means. We\'re including it here not because you will likely see it in a casual game but to prepare those of you who migrate to the big boy games.',
        ] },
      { id: '16.6', name: 'Asking for the queen and the kings',
        quote: 'After a response of 5C or 5D, the RKC bidder can check for the Q (or extra length) by bidding the next suit in the sequence.',
        text: [
          '**After a response of 5C or 5D, the RKC bidder can check for the Q (or extra length) by bidding the next suit in the sequence** (5D over the 5C response or 5H over the 5D response), skipping the trump suit itself: with hearts as trumps, 5H would be a signoff, so 5S asks instead. Responder rebids the trump suit at the minimum available level to deny that holding, and virtually any other bid to show the Q.',
          'Once you know your side holds all five key cards and the trump Q, 5NT asks for kings, just as in Blackwood: 6C shows none, 6D one, 6H two, 6S three. The king of trumps has already been counted as a key card, so it isn\'t counted again.',
        ] },
      { id: '16.7', name: 'Cue bids',
        part: 'Cue bids',
        quote: 'A new suit usually shows a first-round control (A or void) in that suit and importantly, denies a first-round control in any intervening suits.',
        text: [
          'Sometimes we need to find out which suits are controlled. After all, learning that we have 3 of the 4 aces (or 4 of 5 key cards) doesn\'t keep the opponents from cashing the AK in a side suit. An alternate approach to slam investigation is the use of "cue bids", which for these purposes are bids in suits other than the agreed trump suit. Note that this doesn\'t apply to lower-level auctions, where new suits are sometimes bid as a way of exploring for a game fit. To use a cue bid to investigate slam, we must already be in a game-forcing auction with a clearly agreed trump suit. When those conditions are met, **a new suit usually shows a first-round control (A or void) in that suit and importantly, denies a first-round control in any intervening suits.** If that suit is bid again, or if the initial bidder has a chance to go back and bid one of the suits she originally skipped, she shows second-round control (K or singleton). By this method, a partnership can sometimes avoid a slam with a side suit in which the opponents can cash the AK.',
          'Note that if we initiate a cue-bidding slam investigation, the weakest thing either partner can do is to simply bid game in the agreed suit. On the other hand, any 4NT bid in such a sequence is RKC.',
          'Here\'s an example of using cue bids to investigate slam. Partner deals and opens, and again the opponents are passing.',
          { pre: 'S: AKJT642\nH: J7\nD: A\nC: KQ8\n\nPartner   You\n1D        1S\n2C        3S   (forcing)\n4C        4D\n4S        Pass' },
          'As soon as partner opened, you should be thinking about a slam. Your 3S rebid sets the suit and is game-forcing. Partner cooperates by cue-bidding 4C, showing a first-round control in clubs, necessarily the A since she bid the suit. Your 4D bid shows the A of that suit. Partner\'s 4S went past 4H, so she has no heart control either, and she settled for game. With your J7, you pass: it sounds like you\'re off two heart tricks.',
          'A word about that 3S. Many players treat a jump rebid of responder\'s own suit as only invitational, and use an artificial bid of the fourth suit (2H here) to force to game. We haven\'t taken up fourth suit forcing yet (it\'s on our list of advanced topics), and without it there is no good way to force here. So in our system, 3S is forcing to game.',
        ] },
      { id: '16.8', name: 'The grand slam force',
        part: 'Grand slam force',
        quote: 'Once a trump suit is determined, a leap to 5NT specifically asks partner to bid 7 of the suit with two of the top three cards in trumps.',
        text: [
          'This is an obscure one, but you should be familiar with it. **Once a trump suit is determined, a leap to 5NT specifically asks partner to bid 7 of the suit with two of the top three cards in trumps.** Without them, partner bids 6 of the suit. Here\'s a hand.',
          { pre: 'S: KJT843\nH: AKQ\nD: A\nC: AKQ\n\nYou       Partner\n2C        2D\n2S        3S\n5NT       7S\nPass' },
          'Strong and artificial 2C, 2D waiting, 2S, 3S (spade support), 5NT (grand slam force), "Yes, I\'ve got them both." Partner held nothing but the A-Q-x of spades, but that\'s all you need for a grand slam.',
          'One more point: use the grand slam force only when you hold exactly one of the top three trump honors yourself. Here you held the king, so partner\'s two made all three. With none of them, partner\'s "yes" could be the king and queen, and the ace would beat your grand slam.',
          'We\'ll see this on one or two hands in the exercises, but don\'t spend too much time worrying about it. Note that if the exercises use Blackwood, it will be the RKC variety.',
        ] },
    ],
    outro: [
      { h: 'Conclusion' },
      'Slams aren\'t that common. Small slams arise in maybe 8-10% of hands, and grand slams more like 1-2% of the time. But the payoffs are so large that you can\'t afford to ignore them or just wing it when they come along. These techniques provide a good start to getting to good slams and avoiding bad ones. The important tools in this set are Blackwood (straight up or RKC) and the use of cue bids.',
    ],
  },
];

// The full course, for the home page. A lesson is playable once it is in LESSONS and has hands.
export interface CatalogEntry { n: number; title: string; summary?: string; builds?: number[] }
export const CATALOG: CatalogEntry[] = [
  { n: 1, title: 'Tricks and Trumps', summary: 'Tricks, trumps and how an auction works.' },
  { n: 2, title: 'Intro to Bidding', summary: 'Counting points, opening bids and the first response.', builds: [1] },
  { n: 3, title: 'Intro to Play', summary: 'Counting winners and losers, and making a plan before you play.', builds: [2] },
  { n: 4, title: 'Playing With Finesse', summary: 'Capturing an opponent\'s high card by leading toward your own, and knowing when not to.', builds: [3] },
  { n: 5, title: 'Responding to NT (Stayman)', summary: 'Finding a 4-4 major fit after partner opens 1NT or 2NT.', builds: [2] },
  { n: 6, title: 'Opening Leads', summary: 'Choosing the first card on defense: reading the auction, partner\'s suit, sequences, and leads against no-trump and suit contracts.', builds: [2, 5] },
  { n: 7, title: 'Competitive Bidding', summary: 'Bidding after the opponents open: overcalls, the 1NT overcall, and how high to compete by counting your trumps.', builds: [13, 6] },
  { n: 14, title: 'Card Combinations', summary: 'Playing a suit for the tricks you need: which honor first, when to lose a trick on purpose, eight ever nine never, and suits to leave alone.', builds: [4] },
  { n: 13, title: 'Bidding Over the Opponents', summary: 'Getting into the auction when the opponents open: overcalls in a suit and in no-trump, and the takeout double.', builds: [2] },
  { n: 8, title: 'Five-Card Majors', summary: 'Opening 1♥ or 1♠ promises five cards: what changes for opening bids, responses and opener\'s rebids.', builds: [2, 5] },
  { n: 9, title: 'Jacoby Transfers', summary: 'Responding to 1NT or 2NT with a five-card major, so the no-trump opener plays the hand.', builds: [5, 8] },
  { n: 10, title: 'Preemptive Bidding', summary: 'Weak opening bids with long suits: 3- and 4-level preempts, weak twos, the strong 2♣ opening, and preempts over the opponents\' openings.', builds: [7, 9] },
  { n: 11, title: 'Managing Trumps 1', summary: 'When to draw trumps, when to ruff losers in the short hand first, and the cross-ruff.', builds: [3, 4] },
  { n: 12, title: 'Managing Trumps 2', summary: 'When to postpone drawing trumps: discarding a loser first, using dummy\'s trumps as entries, and setting up dummy\'s long suit.', builds: [3, 4, 11] },
  { n: 15, title: 'Double Trouble', summary: 'Three doubles that don\'t ask to penalize: negative doubles after partner opens, responsive doubles after partner overcalls or doubles, and support doubles to show three-card support.', builds: [7, 8] },
  { n: 16, title: 'Slam Bidding', summary: 'Tools for bidding slams and staying out of bad ones: Blackwood and Roman Key-Card Blackwood, the quantitative 4NT and Gerber in no-trump auctions, cue bids, and the grand slam force.', builds: [8, 10] },
];

// --- Our system: the bidding agreements in force at each lesson (shown from the ☰ menu, and given to Ask Claude) ---
// from: the lesson that introduces it; until: the lesson that replaces it (not shown from then on).
export interface SysItem { from: number; until?: number; head: string; text: string | string[] } // a list shows as bullets
export const SYSTEM: SysItem[] = [
  { from: 2, head: 'Counting points', text: 'Ace 4, king 3, queen 2, jack 1. For a trump contract, add distribution points: doubleton 1, singleton 2, void 3.' },
  { from: 2, until: 8, head: 'Opening one of a suit', text: ['13+ points and at least 4 cards in the suit: four-card majors, Goren style.', 'With two 4-card suits, open the lower-ranking.', 'With two 5-card suits, open the higher-ranking.', 'Otherwise open the longer suit.'] },
  { from: 2, until: 10, head: 'Opening no-trump (balanced hands)', text: '1NT 15-17 HCP. 2NT 21-23 HCP. 3NT 24-26 HCP.' },
  { from: 10, head: 'Opening no-trump (balanced hands)', text: '1NT 15-17 HCP. 2NT 20-21 HCP. 22-23: open 2♣, then rebid 2NT. 24-25: open 2♣, then rebid 3NT.' },
  { from: 8, head: 'Opening one of a suit', text: ['13+ points. 1♥ or 1♠ promises 5+ cards.', '1♣ or 1♦ usually shows 4+ cards, but may be only 3 when you have no 5-card major and no 4-card minor. With three in each minor, open 1♣.', 'With two 4-card suits, open the lower-ranking. With two 5-card suits, open the higher-ranking. Otherwise open the longer suit.'] },
  { from: 8, head: 'Responding to one of a suit', text: ['Under 6 points, pass.', '6-9 points and 3+ card support for partner\'s major: raise to 2.', 'Over a minor, show a 4-card major first: 6+ points, bid it at the 1 level (with both majors, 1♥ first).', '6-9 points, 4+ (prefer 5) card support for partner\'s minor and no major to show: raise to 2.', 'An opening hand or better and 4+ card support: jump raise to 3, forcing to game.', '6-9 HCP, balanced, no 4-card major to show, poor support: 1NT.', '10+ points and a 5-card lower-ranking suit: bid it at the 2 level.', '12-14 HCP, balanced, no good support: 2NT.'] },
  { from: 8, head: 'Opener\'s second bid', text: ['Rebidding your own suit usually shows 6+ cards.', 'Raise partner\'s major response with 4-card support.', 'A balanced minimum (13-14): 1NT.', 'A second suit: bid it if it ranks below your first suit, or at the 1 level.'] },
  { from: 2, until: 10, head: 'Opening two of a suit', text: '22+ points and at least a 5-card suit. Partner must respond, usually with 2NT.' },
  { from: 2, until: 8, head: 'Responding to one of a suit', text: ['Under 6 points, pass.', '6-9 points and 3+ card support: raise to 2.', 'An opening hand or better and 4+ card support: jump raise to 3, forcing to game.', '6-9 HCP, balanced, poor support: 1NT.', '6+ points and a 4-card higher-ranking suit: bid it at the 1 level.', '10+ points and a 5-card lower-ranking suit: bid it at the 2 level.', '12-14 HCP, balanced, no good support: 2NT.'] },
  { from: 2, until: 5, head: 'Responding to 1NT and 2NT', text: 'Over 1NT: 8-9 balanced, raise to 2NT; 10-14 balanced, raise to 3NT. Over 2NT: under 4 HCP pass; 4+ HCP raise to 3NT.' },
  { from: 2, head: 'How high to bid', text: 'About 25 combined points for a game in 3NT, 4♥ or 4♠.' },
  { from: 5, head: 'Stayman', text: ['Over 1NT, 2♣ asks opener for a 4-card major: 8+ HCP and at least one 4- or 5-card major.', 'Opener bids 2♥ (also with both majors), 2♠, or 2♦ with no major.', 'Over 2NT, 3♣ is Stayman (4+ HCP).'] },
  { from: 5, until: 9, head: 'Other responses to 1NT', text: ['2♦, 2♥ or 2♠: fewer than 8 points and a 5- or 6-card suit; opener must pass.', '2NT: 8-9, balanced, no 4-card major.', '3NT: 10-14, balanced, no 4-card major.', '3♥ or 3♠: 8-9 points and a 6-card major, inviting game.', '4♥ or 4♠: 6+ cards, usually 10+ points; opener must pass.'] },
  { from: 13, until: 7, head: 'Overcalls', text: ['A suit overcall: an opening hand and a good 5+ card suit.', '1NT overcall: 15-17 balanced, with a stopper in their suit.', 'If they open your best suit, stay out of their way.'] },
  { from: 7, head: 'Overcalls', text: ['A suit overcall: about 10+ points and a good 5+ card suit (spades can be a little weaker).', '1NT overcall: 15-17 balanced, with a stopper in their suit.', 'Raising an overcall: the fit matters more than points; with 4-card support, raise with as few as 5 or 6.'] },
  { from: 13, head: 'Takeout doubles', text: ['Double of an opening suit bid: opening values and support for the unbid suits (ideally 4 cards in an unbid major), or a very strong hand (17+) with its own suit, bid next.', 'Partner must bid if the next player passes: a simple bid shows 0-9 HCP, a jump 10-12, a cue-bid of their suit 13+.', 'The doubler then passes a minimum: don\'t tell the story twice.'] },
  { from: 7, head: 'How high to compete', text: 'Count your trumps together: with 8, compete to the 2-level; with 9, to the 3-level.' },
  { from: 9, head: 'Jacoby transfers', text: ['Over 1NT, 2♦ shows 5+ hearts and 2♥ shows 5+ spades, any strength. Opener must bid the next suit up.', 'Then responder passes (weak), bids 2NT (five cards, 8-9), raises to 3 (six cards, 8-9), bids 3NT (five cards, 10+; opener chooses), raises to 4 (six cards, 10+), or bids a new suit (natural, forcing to game).', 'Over 2NT, 3♦ and 3♥ are transfers the same way.'] },
  { from: 9, head: 'Other responses to 1NT', text: ['Pass: 7 or fewer points with no 5-card major, including a weak hand with long diamonds.', '2NT: 8-9, balanced, no 4-card major.', '3NT: 10-14, balanced, no 4-card major.'] },
  { from: 10, head: 'Preempts: opening 3 or 4 of a suit', text: ['3 of a suit: a strong 7-card suit (at least 2 of the top 3 honors), little outside, less than an opening hand.', '4 of a suit: the same with an 8-card suit.', 'Responder judges game by aces and kings, not queens and jacks; with 4-card support and a weak hand, raise to make the opponents\' lives harder.', 'Rule number one: once you\'ve preempted, you\'re done. Don\'t bid again unless partner asks a question.', 'A new suit from the preempter\'s partner is not forcing: partner is choosing the contract.'] },
  { from: 10, head: 'Weak two bids', text: ['2♦, 2♥ or 2♠: a decent 6-card suit and about 5-10 HCP. With 11 HCP and a good suit, open at the 1-level instead.', '2NT response: asks for a feature (a side ace or king). Opener bids the feature\'s suit, or rebids the suit without one.', 'A new suit response is not forcing: responder is choosing the contract.'] },
  { from: 10, head: 'The strong 2♣ opening', text: ['2♣: 22+ points, artificial and forcing. It says nothing about clubs.', 'Responder usually bids 2♦, waiting.', 'Any bid short of game is forcing, except opener\'s 2NT rebid (balanced 22-23: Stayman and transfers apply) and a later rebid of opener\'s own suit.'] },
  { from: 10, head: 'Jump overcalls', text: 'A jump overcall (2♠ over 1♦, 3♦ over 1♠) is preemptive: like a weak two or a 3-level preempt, with a good suit.' },
  { from: 15, head: 'Negative doubles', text: ['Partner opens one of a suit and the next player overcalls (up to 3♠): your double is for takeout, showing the unbid suits.', 'With room to bid a major at the 1-level, the double shows exactly 4 cards in it; bidding the major shows 5+. Over 1♦ or 1♥ after a minor opening, the double shows both majors.', 'About 7-8+ points when partner can answer at the 1-level, 2-3 more at the 2-level, close to an opening hand over 2♠ or 3♣.', 'With support for partner\'s major, raise instead. Opener rarely passes the double, and only with a strong holding in their suit.'] },
  { from: 15, head: 'Responsive doubles', text: 'LHO opens, partner overcalls or doubles, and RHO raises: your double shows values for competing without support for partner\'s suit, usually the two unbid suits.' },
  { from: 15, head: 'Support doubles', text: ['You open, partner responds 1 of a major, and RHO overcalls (up to 2 of partner\'s suit): double shows exactly 3-card support. A raise shows 4.', 'Responder then rebids a 5-card suit at the level the trump count allows, or bids something else with only 4.'] },
  { from: 16, head: 'Slam bidding', text: ['4NT asks for key cards (Roman Key-Card Blackwood): the four aces and the king of trumps. Answers: 5♣ 0 or 3, 5♦ 1 or 4, 5♥ 2 without the trump queen, 5♠ 2 with the queen (or extra trump length).', 'After 5♣ or 5♦, the next suit up (skipping the trump suit) asks for the trump queen. Bid trumps at the lowest level without it; any other bid shows it.', 'With all the key cards and the queen, 5NT asks for kings outside trumps: 6♣ 0, 6♦ 1, 6♥ 2, 6♠ 3.', 'Over partner\'s 1NT or 2NT, 4NT is not Blackwood: it invites 6NT (about 16 opposite 1NT, 11-12 opposite 2NT). A jump to 4♣ is Gerber: 4♦ 0 or 4 aces, 4♥ 1, 4♠ 2, 4NT 3; then 5♣ asks for kings.', 'Cue bids: with trumps agreed in a game-forcing auction, a new suit shows the ace (or a void) there and denies one in any suit skipped. Bidding game is the weakest call.', 'Responder\'s jump rebid of her own suit (1♦-1♠-2♣-3♠) is forcing to game: we don\'t play fourth suit forcing.', 'Grand slam force: with trumps agreed, a jump to 5NT asks partner to bid 7 with two of the top three trump honors, 6 without. Use it only when you hold exactly one of the three.'] },
];
/** The agreements in force for a hand from lesson n. */
// Lesson numbers are IDs, not course order: Bidding Over the Opponents (13) is a Beginning lesson, so its system sits between Lessons 4 and 5.
const STAGE: Record<number, number> = { 14: 4.4, 13: 4.5 };
const stage = (n: number) => STAGE[n] ?? n;
export function systemFor(n: number): SysItem[] { const k = stage(n); return SYSTEM.filter(x => stage(x.from) <= k && (x.until === undefined || k < stage(x.until))); }
