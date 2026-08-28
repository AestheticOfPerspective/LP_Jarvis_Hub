/* Live.Play data — quests + players. All fictional. */

const QUESTS = [
  {
    id: 'q-001', game: 'Valoraxis', gameClass: 'g-valor', gameAbbr: 'VX',
    title: 'First Blood Streak', sub: 'Open with a kill in 5 ranked matches this week.',
    progress: { current: 3, total: 5, unit: 'matches' },
    reward: 850, timer: '4d 12h', tier: 'featured', flag: 'NEW',
    type: 'challenge', difficulty: 'Medium',
  },
  {
    id: 'q-002', game: 'Rift League', gameClass: 'g-rift', gameAbbr: 'RL',
    title: 'Watch & Predict: NRG vs Phantom', sub: 'Catch the live broadcast and call the winner.',
    progress: { current: 0, total: 1, unit: 'predictions' },
    reward: 400, timer: 'Live in 1h', tier: 'hot', flag: 'LIVE',
    type: 'predict', difficulty: 'Easy',
  },
  {
    id: 'q-003', game: 'Axis Tactics', gameClass: 'g-axis', gameAbbr: 'AT',
    title: 'Survey the Battlefield', sub: 'Complete one full match without dying in the first round.',
    progress: { current: 1, total: 1, unit: 'matches' },
    reward: 200, timer: '2d 4h', tier: '', flag: '',
    type: 'challenge', difficulty: 'Easy', claimable: true,
  },
  {
    id: 'q-004', game: 'Drift Royale', gameClass: 'g-drift', gameAbbr: 'DR',
    title: 'Top 10 Finisher', sub: 'Place top 10 in 3 squad lobbies. Counts solo + duo.',
    progress: { current: 1, total: 3, unit: 'placements' },
    reward: 600, timer: '6d 0h', tier: '', flag: '',
    type: 'challenge', difficulty: 'Hard',
  },
  {
    id: 'q-005', game: 'Paragon Arena', gameClass: 'g-paragon', gameAbbr: 'PA',
    title: 'Spectator XP Boost', sub: 'Watch any 60 minutes of partnered streamers today.',
    progress: { current: 42, total: 60, unit: 'minutes' },
    reward: 250, timer: 'Resets 11:00pm', tier: 'watch', flag: 'DAILY',
    type: 'watch', difficulty: 'Easy',
  },
  {
    id: 'q-006', game: 'Titan Forge', gameClass: 'g-titan', gameAbbr: 'TF',
    title: 'Forge a Legendary', sub: 'Craft a Tier-V item using only resources you mined this season.',
    progress: { current: 7, total: 12, unit: 'resources' },
    reward: 1200, timer: '12d', tier: 'featured', flag: '',
    type: 'challenge', difficulty: 'Hard',
  },
  {
    id: 'q-007', game: 'Valoraxis', gameClass: 'g-valor', gameAbbr: 'VX',
    title: '7-Day Login Streak', sub: 'Drop in for 7 days straight. Don\'t break it.',
    progress: { current: 5, total: 7, unit: 'days' },
    reward: 500, timer: '2d to break', tier: 'streak', flag: 'STREAK',
    type: 'streak', difficulty: 'Easy',
  },
  {
    id: 'q-008', game: 'Rift League', gameClass: 'g-rift', gameAbbr: 'RL',
    title: 'Clip of the Week', sub: 'Submit a 30-second clip. Top 100 voted clips earn the full reward.',
    progress: { current: 0, total: 1, unit: 'submissions' },
    reward: 750, timer: '5d 9h', tier: '', flag: 'SOCIAL',
    type: 'social', difficulty: 'Medium',
  },
  {
    id: 'q-009', game: 'Axis Tactics', gameClass: 'g-axis', gameAbbr: 'AT',
    title: 'Squad Up', sub: 'Invite a friend who hasn\'t played AT this month. Both earn.',
    progress: { current: 0, total: 1, unit: 'invites' },
    reward: 300, timer: 'No expiry', tier: '', flag: '',
    type: 'social', difficulty: 'Easy',
  },
];

const PLAYERS = [
  // Top 3 highlighted on podium
  { rank: 1, prevRank: 1, name: 'Vexora',     handle: '@vexora.gg',     score: 184250, tier: 'diamond', country: 'KR', delta: 0,    spark: [12,18,22,28,30,42,50,62,70,84], avatarHue: 130, isYou: false },
  { rank: 2, prevRank: 4, name: 'Mira Solis', handle: '@mira.s',        score: 172480, tier: 'diamond', country: 'BR', delta: 2,    spark: [22,18,24,20,30,38,44,52,60,72], avatarHue: 350, isYou: false },
  { rank: 3, prevRank: 2, name: 'Kynan',      handle: '@kynan.k',       score: 168900, tier: 'diamond', country: 'US', delta: -1,   spark: [18,30,32,40,38,42,46,52,58,66], avatarHue: 240, isYou: false },
  // Rest of top 20
  { rank: 4,  prevRank: 3,  name: 'NovaPilot',     handle: '@novapilot',     score: 158430, tier: 'plat',    country: 'DE', delta: -1,  spark: [20,24,30,28,32,40,44,52,58,64], avatarHue: 200 },
  { rank: 5,  prevRank: 7,  name: 'Echo Stride',   handle: '@echo.stride',   score: 151220, tier: 'plat',    country: 'JP', delta: 2,   spark: [12,16,18,22,30,34,42,48,52,62], avatarHue: 90 },
  { rank: 6,  prevRank: 5,  name: 'Lyric',         handle: '@lyric.lol',     score: 144900, tier: 'plat',    country: 'CA', delta: -1,  spark: [22,26,30,34,32,38,44,46,52,60], avatarHue: 320 },
  { rank: 7,  prevRank: 9,  name: 'Aether7',       handle: '@aether7',       score: 138670, tier: 'plat',    country: 'FR', delta: 2,   spark: [16,20,24,28,32,36,40,44,48,58], avatarHue: 60 },
  { rank: 8,  prevRank: 6,  name: 'Quill',         handle: '@quill.q',       score: 134110, tier: 'plat',    country: 'AU', delta: -2,  spark: [22,30,28,34,36,32,38,42,46,54], avatarHue: 170 },
  { rank: 9,  prevRank: 8,  name: 'Cinder Wolfe',  handle: '@cinder.w',      score: 129480, tier: 'gold',    country: 'UK', delta: -1,  spark: [18,22,26,30,28,32,36,40,46,52], avatarHue: 30 },
  { rank: 10, prevRank: 12, name: 'Static_Nine',   handle: '@static9',       score: 126020, tier: 'gold',    country: 'NL', delta: 2,   spark: [10,14,18,22,26,30,38,42,48,54], avatarHue: 280 },
  { rank: 11, prevRank: 11, name: 'Penumbra',      handle: '@penumbra.x',    score: 121800, tier: 'gold',    country: 'PL', delta: 0,   spark: [22,24,26,28,30,32,34,38,42,48], avatarHue: 220 },
  { rank: 12, prevRank: 10, name: 'Fjord',         handle: '@fjord.fj',      score: 117440, tier: 'gold',    country: 'NO', delta: -2,  spark: [28,30,32,30,32,34,36,38,42,46], avatarHue: 200 },
  { rank: 13, prevRank: 16, name: 'Vela',          handle: '@vela.vela',     score: 113900, tier: 'gold',    country: 'AR', delta: 3,   spark: [10,14,16,20,24,28,34,40,46,52], avatarHue: 340 },
  { rank: 14, prevRank: 14, name: 'Oryx',          handle: '@oryx.0',        score: 110200, tier: 'gold',    country: 'TR', delta: 0,   spark: [20,22,24,28,30,32,34,38,42,46], avatarHue: 80 },
  { rank: 15, prevRank: 13, name: 'Halcyon',       handle: '@halcyon.h',     score: 106300, tier: 'gold',    country: 'IT', delta: -2,  spark: [22,24,28,32,30,32,36,40,42,46], avatarHue: 110 },
];

// "You" appear deep down the leaderboard
const YOU_ROW = { rank: 247, prevRank: 312, name: 'Rex Kane', handle: '@rex.kane', score: 38940, tier: 'silver', country: 'US', delta: 65, spark: [4,6,8,10,12,14,18,24,30,38], avatarHue: 130, isYou: true };

if (typeof window !== "undefined") {
  Object.assign(window, { QUESTS, PLAYERS, YOU_ROW });
}
