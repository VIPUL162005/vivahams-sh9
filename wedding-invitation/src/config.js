export const WEDDING_CONFIG = {
  groom:       "CHENNA",
  bride:       "BRUNDA",
  dateDay:     "24",
  dateMonth:   "JUN",
  dateYear:    "2026",
  dateISO:     "2026-06-24T18:00:00",
  day:         "Wednesday",
  time:        "6:00 PM Onwards",
  venue:       "Pushpa Raj Function Hall",
  location:    "Kurnool, Andhra Pradesh, India",
  rsvpDeadline: "June 1, 2026",

  // ── API ───────────────────────────────────────────────────────────────────
  // weddingId: bride-initial + groom-initial (lowercase). Used to tag RSVPs.
  weddingId:    'sh',
  rsvpEndpoint: 'https://api.vivahams.com/rsvp',

  // ── Background scroll behaviour ───────────────────────────────────────────
  // The main background image is fully visible on the Cover and Our Story
  // sections. Once the user scrolls past Our Story it fades to `hiddenOpacity`
  // so the content sections (Events, Gallery, RSVP …) are easier to read.
  //
  // hiddenOpacity — opacity applied after Our Story scrolls out of view:
  //   0    → background fully disappears
  //   0.1  → very dim  (default — recommended)
  //   0.25 → lightly visible
  //   1    → no change / effect disabled
  backgroundScroll: {
    hiddenOpacity: 0.09,
  },
  contact: {
    phone1:    "+91 9980212543",
    phone2:    "+91 9177596446",
    email:     "hello@sh4.vivahams.com",
    instagram: "@BrundaChenna"
  },
  dressCode:       "Cocktail / Festive",
  liveStreamUrl:   '',  // set when stream link is available
  liveStreamStart: '9:30 AM IST',
  dateMonthFull:   'June',

  // ── Gallery photos ─────────────────────────────────────────────────────────
  galleryPhotos: [
    { src: '/assets/g1.webp', alt: 'Chenna & Brunda',  span: 'wide'   },
    { src: '/assets/g2.webp', alt: 'Together',           span: 'tall'   },
    { src: '/assets/g3.webp', alt: 'A Moment Together',  span: 'normal' },
    { src: '/assets/g4.webp', alt: 'Portrait',           span: 'normal' },
    { src: '/assets/g5.webp', alt: 'Forever',            span: 'wide'   },
    { src: '/assets/g6.webp', alt: 'Our Story',          span: 'tall'   },
  ],

  // ── Events Timeline ──────────────────────────────────────────────────────────
  events: [
    { date: 'June 21, 2026', name: 'Haldi',                     time: '9:00 AM onwards',    venue: "Bride's Residence, Amadaguntla", description: 'Golden turmeric applied with love — a vibrant blessing of beauty and joy for the bride.',         image: '/assets/haldi.webp',      alt: 'Haldi Ceremony' },
    { date: 'June 21, 2026', name: 'Mehandi',                   time: '6:00 PM onwards',    venue: "Bride's Residence, Amadaguntla", description: 'Henna ceremony to begin the celebrations.',    image: '/assets/mehandi.webp',    alt: 'Mehandi Ceremony' },
    { date: 'June 23, 2026', name: 'Pellikuthuru',               time: '7:00 AM – 12:00 PM', venue: "Bride's Residence, Amadaguntla", description: 'Time-honoured rituals marking the bride\'s final days at home — filled with emotion, music, and family warmth.', image: '/assets/pellikuturu.webp', alt: 'Pellikuthuru Ceremony' },
    { date: 'June 23, 2026', name: 'Engagement',                 time: '7:30 PM – 11:00 PM', venue: 'Pushpa Raj Function Hall',      description: 'Rings exchanged amid family blessings — the formal union of two hearts and two families.',          image: '/assets/engagement.webp', alt: 'Engagement Ceremony', mobileFit: 'cover', mobilePosition: 'center bottom' },
    { date: 'June 24, 2026', name: 'Muhurtham',                  time: '9:30 AM – 1:00 PM',  venue: 'Pushpa Raj Function Hall',      description: 'The auspicious muhurtham — timeless vows exchanged under divine blessings, witnessed by all who love them.',                    image: '/assets/muhurtham.webp',  alt: 'Muhurtham Ceremony' },
    { date: 'June 25, 2026', name: 'Reception',                  time: '6:00 PM – 10:00 PM', venue: 'Pushpa Raj Function Hall',      description: 'An elegant evening celebrating the newlyweds — join us for dinner, music, and joyful togetherness.', image: '/assets/reception.webp',  alt: 'Reception Ceremony' },
    { date: 'June 24, 2026', name: 'Sathyanarayanaswami Pooja',  time: '9:30 AM – 1:00 PM',  venue: 'Pushpa Raj Function Hall',      description: 'A heartfelt prayer of gratitude and blessings as the couple steps together into their beautiful new beginning.', image: '/assets/satya.webp',      alt: 'Sathyanarayanaswami Pooja' },
  ],

  // ── Section copy ────────────────────────────────────────────────────────────
  venueSubtitle:     'Where the Celebrations Unfold',
  countdownSubtitle: 'Until We Say “I Do”',
  countdownQuote:    '“Every second brings us closer to the most beautiful day of our lives.”',
  countdownArrived:  'The Day Has Arrived',
  shareSubtitle:     'Spread the Joy',
  shareInvitedLabel: "You're Invited",
  shareMoreOptions:  'More Options',
  shareVerse:        '“The more, the merrier — share the joy with those you love.”',
  liveStreamSubtitle:    "Can't make it in person? Watch the celebration live from wherever you are.",
  liveStreamQuote:       '“Distance is just a number when love brings us together”',
  liveStreamWatchLabel:  'Watch Live',
  liveStreamComingSoon:  'Stream Link Coming Soon',
  liveStreamCopyLabel:   'Copy Stream Link',
  liveStreamCopied:      'Link Copied',
  liveStreamFooterNote:  'The live stream link will be shared here 30 minutes before the ceremony begins. Bookmark this page and join us virtually!',

  // ── Cover section ────────────────────────────────────────────────────────────
  coverTagline:   'Together with their families',
  coverSubtitle:  'Invite you to celebrate their wedding',
  coverSwipeCta:  'Swipe up to begin',
  coverSound:     '',   // set to '/assets/om.mp3' to enable
  // Cover dismiss animation: 'slide-up' (full page slides up) | 'temple-doors' (left/right split)
  coverAnimation: 'slide-up',

  // ── Venue section (grouped entries with map location) ────────────────────────
  venueEvents: [
    { name: 'Mehandi & Haldi', date: 'June 21, 2026', time: '9:00 AM onwards',    venue: "Bride's Residence",        location: 'Amadaguntla' },
    { name: 'Pellikuthuru',    date: 'June 23, 2026', time: '7:00 AM – 12:00 PM', venue: "Bride's Residence",        location: 'Amadaguntla' },
    { name: 'Engagement',      date: 'June 23, 2026', time: '7:30 PM – 11:00 PM', venue: 'Pushpa Raj Function Hall', location: 'Kurnool' },
    { name: 'Muhurtham',       date: 'June 24, 2026', time: '9:30 AM – 1:00 PM',  venue: 'Pushpa Raj Function Hall', location: 'Kurnool' },
    { name: 'Reception',       date: 'June 25, 2026', time: '6:00 PM – 10:00 PM', venue: 'Pushpa Raj Function Hall', location: 'Kurnool' },
  ],

  // ── Our Story section ────────────────────────────────────────────────────────
  ourStory: {
    coupleImage: '/assets/couple_os.webp',
    quote1: '\u201cEvery wedding is beautiful,\nbut ours is my favorite...\u201d',
    quote2: '\u201cTwo souls, one heart \u2014\nwe joyfully request the honour of your presence\nas we begin this beautiful journey together\u201d',
    timeline: [
      {
        date:    '2025',
        heading: 'How It Began',
        sub:     'A Chance Meeting',
        body:    'Fate brought two hearts together in the most unexpected of ways. A moment that seemed ordinary became the beginning of something extraordinary \u2014 a connection written in the stars long before either of them knew it.',
        align:   'left',
      },
      {
        date:    '2025',
        heading: 'Family Blessings',
        sub:     'Two Families, One Dream',
        body:    'With warm blessings from elders and the joy of families uniting, the engagement ceremony sealed a promise \u2014 binding two households through love, tradition, and shared dreams for a golden future.',
        align:   'right',
      },
      {
        date:    'June 2026',
        heading: 'The Wedding',
        sub:     'Forever Begins',
        body:    'Surrounded by family and friends, under an auspicious muhurtham, they will take their sacred vows and begin a lifelong journey of love, laughter, and togetherness \u2014 and we want you there to witness it.',
        align:   'left',
      },
    ],
  },

  // ── Theme ─────────────────────────────────────────────────────────────────────
  // Edit this block to customise the entire look of the invitation.
  // After changing any colour, also update googleFontsUrl if you change fonts.
  theme: {
    // Primary accent — deep teal
    primaryText:   '#0D5060',
    // RGB of the accent used in translucent fills
    primaryRgb:    '13, 80, 96',
    // Lotus-pink glow from the flower accents
    glowRgb:       '217, 139, 164',
    // Pale blue-white paper from the lotus artwork
    cream:         '#eef9fb',
    creamRgb:      '238, 249, 251',
    // App background matching the watercolor blue base
    background:    '#cfe7ee',
    backgroundRgb: '207, 231, 238',

    // Pick a font preset by name — the matching entry in fontPresets loads automatically.
    // No need to edit index.html; the Google Fonts link is swapped at runtime.
    fontPreset: 'cinzel-playfair', // 'cinzel-playfair' | 'cormorant'

    fontPresets: {
      // ── Classic Indian Elegance ────────────────────────────────────────────
      'cinzel-playfair': {
        display: '"Cinzel Decorative", serif', // large decorative names on cover
        heading: 'Cinzel, serif',              // section titles, labels, UI text
        body:    '"Playfair Display", serif',  // italic quotes, body paragraphs
        serif:   '"Playfair Display", serif',  // event descriptions, fine print
        googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
      },
      // ── Romantic Serif ────────────────────────────────────────────────────
      'cormorant': {
        display: '"Cormorant Garamond", serif',
        heading: '"Cormorant Garamond", serif',
        body:    '"Cormorant Garamond", serif',
        serif:   '"Cormorant Garamond", serif',
        googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&display=swap',
      },
    },
  },
}
