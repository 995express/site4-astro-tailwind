import assets from './assets.json';

export type AssetKey = keyof typeof assets;
export const asset = (key: AssetKey) => assets[key];

export const navItems = [
  { label: 'About', href: '#' },
  { label: 'Infinity', href: '#' },
  { label: 'Events', href: '#' },
  { label: 'Training', href: '#' },
  { label: 'Heal & Transform', href: '#' },
] as const;

export interface HeroPath {
  id: string;
  label: string;
  kicker: string;
  headline: string;
  emphasis: string;
  tail: string;
  body: string;
  image: AssetKey;
  imageAlt: string;
  cta: string;
}

export const heroPaths: HeroPath[] = [
  {
    id: 'infinity',
    label: 'Infinity',
    kicker: 'Infinity Membership',
    headline: 'There Is A More Powerful Version Of You',
    emphasis: 'Beneath The Noise.',
    tail: '',
    body: 'A few minutes a day. Weekly meditations, transmissions and a tribe of Sovereigns — the daily training ground for a life nothing outside can shake.',
    image: 'hero-infinity',
    imageAlt: 'Star Magic Infinity meditation light field',
    cta: 'Get the free Star Magic Reset',
  },
  {
    id: 'healing',
    label: 'Healing',
    kicker: 'Healing & Transformation',
    headline: 'Change The Code',
    emphasis: 'In The Back End.',
    tail: '',
    body: 'For the body that has tried everything else. Private remote healing and group transmissions that work with the frequency beneath every symptom.',
    image: 'hero-healing',
    imageAlt: 'Star Magic healing transmission light field',
    cta: 'Get the free Star Magic Reset',
  },
  {
    id: 'training',
    label: 'Training',
    kicker: 'Facilitator Training',
    headline: 'Put The Method',
    emphasis: 'In Your Own Hands.',
    tail: '',
    body: 'Awaken the healer within. Tools you can use on yourself, your family and your practice — sovereignty, not dependence on a guru.',
    image: 'hero-training',
    imageAlt: 'Star Magic facilitator training light field',
    cta: 'Get the free Star Magic Reset',
  },
  {
    id: 'events',
    label: 'Events',
    kicker: 'Live Events & Activations',
    headline: 'Feel The Work',
    emphasis: 'Firsthand, Together.',
    tail: '',
    body: 'Online workshops, in-person gatherings and live group healing experiences where the shift stops being an idea and becomes something you feel.',
    image: 'hero-events',
    imageAlt: 'Star Magic live event gathering light field',
    cta: 'Get the free Star Magic Reset',
  },
  {
    id: 'business',
    label: 'Business',
    kicker: 'Business & Leadership',
    headline: 'Lead From The Frequency',
    emphasis: 'Of Abundance.',
    tail: '',
    body: 'Clear the blockages between effort and flow. Laser focus, aligned leadership and business that scales from the inside out.',
    image: 'hero-business',
    imageAlt: 'Star Magic business and leadership light field',
    cta: 'Get the free Star Magic Reset',
  },
];

export interface PersonaPath {
  index: string;
  name: string;
  label: string;
  objection: string;
  answer: string;
  anchor: string;
  quote: string;
  attribution: string;
}

// Four equal entry points — one per ICP persona, each answering its own objection.
export const personaPaths: PersonaPath[] = [
  {
    index: '01',
    name: 'The Abundance Seeker',
    label: 'For business, leadership & flow',
    objection: '“Is this just more woo-woo motivation?”',
    answer: 'A technology for life, not a pep talk. Clear the blockages between effort and flow, and lead from the frequency of abundance in a few minutes a day.',
    anchor: '$40,000 in debt → $1.2M revenue',
    quote: 'I now know how to vibrate and flow in the frequency of abundance.',
    attribution: 'Libby Siebold · Sales Consultant',
  },
  {
    index: '02',
    name: 'The Last Resort Seeker',
    label: 'For physical healing & vitality',
    objection: '“Everything else has failed. Is this safe to try?”',
    answer: 'Start with a free guided reset — no payment, no pressure, no morning routine required. Feel a shift in your own body before deciding anything.',
    anchor: 'Echocardiogram · 20 years of pain',
    quote: 'After the 3rd meditation all my pain was gone!',
    attribution: 'Marianne Craclunescu',
  },
  {
    index: '03',
    name: 'The Galactic Soul',
    label: 'For ascension & remembrance',
    objection: '“I’ve done a million courses. Is there real depth?”',
    answer: 'Stargate keys and codes, galactic initiations and mystery teachings — not to teach you something new, but to remember who you already are.',
    anchor: '2,178 lights · Krystal Flower of Life',
    quote: 'Remembrance of who I AM. Pure liquid star magic.',
    attribution: 'Star Magic VoC',
  },
  {
    index: '04',
    name: 'The Sovereignty Seeker',
    label: 'For the understandably skeptical',
    objection: '“Is this a cult? Am I being sold to?”',
    answer: 'You are the healer. We give YOU the tools so you never need Jerry — and the first experience is free, with nothing to buy and no group to join.',
    anchor: 'Free guided audio · No payment required',
    quote: 'Be sovereign. I had doubts awhile back… but energies don’t lie.',
    attribution: 'Joe Manili',
  },
];

export const pillars = [
  {
    index: '01',
    title: 'Infinity Membership',
    subtitle: 'A consistent Star Magic practice',
    body: 'Weekly meditations, transmissions, live sessions, Frequency Spa access and a tribe of Sovereigns. A few minutes a day for a life nothing outside can shake.',
    image: 'pillar-infinity' as AssetKey,
    cta: 'Explore Infinity',
  },
  {
    index: '02',
    title: 'Live Events & Healing',
    subtitle: 'Experience a deeper energetic shift',
    body: 'Private remote healing, group experiences, online workshops and in-person activations — where you give your time and get back your power.',
    image: 'pillar-events' as AssetKey,
    cta: 'Explore Events',
  },
  {
    index: '03',
    title: 'Facilitator Training',
    subtitle: 'Awaken the healer within',
    body: 'Put the method in your hands. Build the foundation to facilitate your own healing and create transformation across your health, relationships and business.',
    image: 'pillar-training' as AssetKey,
    cta: 'Explore Training',
  },
] as const;

export type ProofCategory = 'all' | 'clinical' | 'abundance' | 'practice' | 'sovereignty';

export interface ProofStory {
  name: string;
  role: string;
  portrait: AssetKey;
  category: Exclude<ProofCategory, 'all'>;
  tag: string;
  anchor: string;
  quote: string;
}

// Verbatim VoC from the live site — segmented by outcome so each ICP persona
// finds their own proof anchor without mining a duplicated carousel.
export const proofStories: ProofStory[] = [
  {
    name: 'Sue',
    role: 'Heart condition',
    portrait: 'portrait-sue',
    category: 'clinical',
    tag: 'Clinical anchor',
    anchor: 'Echocardiogram · open heart surgery expected',
    quote: 'I joined 18 months ago with intentions of healing my poorly heart. I had my latest echocardiogram yesterday. The cardiologist’s words were, on seeing the results…',
  },
  {
    name: 'Nada Haarb',
    role: 'Meditation experience',
    portrait: 'portrait-nada-haarb',
    category: 'practice',
    tag: 'Expanded in mission',
    anchor: 'Hundreds of meditations · tears of euphoria',
    quote: 'I’ve done hundreds of Star Magic Meditations but this one by far is my favorite! I was crying tears of euphoria — super expanded and anchored even more in my mission on the planet.',
  },
  {
    name: 'Marianne Craclunescu',
    role: 'Chronic pain',
    portrait: 'portrait-marianne-craclunescu',
    category: 'clinical',
    tag: 'Physical restoration',
    anchor: '3 meditations · 12 hours of sleep',
    quote: 'After the 3rd meditation all my pain was gone! I can sit down and stand up and after not sleeping for several days, I slept 12 hours.',
  },
  {
    name: 'Mary DeRosa',
    role: 'Left leg',
    portrait: 'portrait-mary-derosa',
    category: 'clinical',
    tag: 'Physical restoration',
    anchor: 'Months of trouble · felt normal again',
    quote: 'I can still feel my bracelet. My left leg has been troubling me for months and it feels normal again.',
  },
  {
    name: 'Libby Siebold',
    role: 'Sales Consultant',
    portrait: 'portrait-libby',
    category: 'abundance',
    tag: 'Business turnaround',
    anchor: '$40,000 in debt → $1.2M revenue',
    quote: 'Your abundance meditations absolutely turned my business around! I had to borrow $40,000 from my mom just to keep from going under. That year my revenues were $1.2 million.',
  },
  {
    name: 'Wendy Saw',
    role: 'Sales Consultant',
    portrait: 'portrait-wendy',
    category: 'abundance',
    tag: 'Business flow',
    anchor: '2 weeks · two referring clients',
    quote: 'Not even two weeks into the Abundance Meditation Challenge and it has created so much for me. Out of nowhere I had two clients who kept referring to me.',
  },
  {
    name: 'Chipo Banda',
    role: 'Health & Fitness Coach',
    portrait: 'portrait-chipo',
    category: 'practice',
    tag: 'Tried other modalities',
    anchor: 'Meditation · sound healing · reiki · acupuncture',
    quote: 'I started with meditation, sound healing, reiki, acupuncture and shamanistic healing sessions. They assisted me but the progress I felt with Star Magic Meditations was on a different level.',
  },
  {
    name: 'Claudia Wilson',
    role: 'Infinity member',
    portrait: 'portrait-claudia-wilson',
    category: 'practice',
    tag: 'Daily practice',
    anchor: 'Visit the Cosmic Meditation Library anytime',
    quote: 'Infinity has taken me to places I was completely unaware of. I feel that I am spiritually grounded for the first time in my life.',
  },
  {
    name: 'Kathryn Aboya',
    role: 'Producer, Writer / Actress',
    portrait: 'portrait-kathryn',
    category: 'sovereignty',
    tag: 'Tools, not a guru',
    anchor: 'Finds the root · gives you your own magic',
    quote: 'Jerry is like a spiritual surgeon who is able to find the root of your trauma and replace it with a frequency that lifts and empowers you. The greatest part is that he helps you to find the magic within you.',
  },
  {
    name: 'Joe Manili',
    role: 'Skeptical member',
    portrait: 'portrait-joe-manili',
    category: 'sovereignty',
    tag: 'Skeptic turned Sovereign',
    anchor: '“I had doubts awhile back…”',
    quote: 'I promise you guys if you buy Infinity membership you won’t regret it. I had doubts awhile back… but it’s the best decision I’ve ever made by far, it changed my life completely.',
  },
];

export const proofFilters: { id: ProofCategory; label: string }[] = [
  { id: 'all', label: 'All experiences' },
  { id: 'clinical', label: 'Physical healing' },
  { id: 'abundance', label: 'Business & abundance' },
  { id: 'practice', label: 'Daily practice' },
  { id: 'sovereignty', label: 'Sovereignty' },
];

export const pressLogos: AssetKey[] = [
  'press-forbes', 'press-gaia', 'press-gq', 'press-la-tribune',
  'press-the-washington-times-logo', 'press-daily-mirror', 'press-msn',
  'press-ap-news', 'press-fox-interviewer', 'press-grit-daily',
  'press-disrupt', 'press-soul-and-spirit',
];

export const resetOutcomes = [
  'Release emotional heaviness',
  'Calm your inner world',
  'Quiet the noise of the mind',
  'Reconnect with inner clarity',
  'Experience your first taste of Star Magic',
  'Unleash your inner genius',
  'Access your power',
  'Reconnect with your tribe',
] as const;

export const exploreLinks = [
  { title: 'About Jerry Sargeant', body: 'From where he began to sovereignty, and why he created Star Magic Healing for the world.', href: '#' },
  { title: 'Ophiuchus Healing Center', body: 'Sanctuaries for deep transformation, rising across the world, together.', href: '#' },
  { title: 'Explore Free Resources', body: 'Teachings, videos, articles and resources to understand the work.', href: '#' },
  { title: 'Private Remote Healing', body: 'One hour of your time for a shift you carry for life, wherever you are.', href: '#' },
  { title: 'Community & Live Connection', body: 'Online workshops, live events and group healing experiences.', href: '#' },
] as const;

export const footerGroups = [
  { title: 'Explore', links: ['Shop', 'Blog and articles', 'Videos & Teachings'] },
  { title: 'Experiences', links: ['Infinity Membership', 'Events', 'Facilitator Training', 'Private Healing'] },
  { title: 'Support', links: ['FAQ', 'Contact us', 'Privacy Policy', 'Terms & Conditions', 'Cancellation Policy'] },
] as const;

export const socials = [
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
  { label: 'Spotify', href: '#', icon: 'spotify' },
] as const;
