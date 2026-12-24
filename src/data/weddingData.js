/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for the whole invitation.
 *  Edit text, dates, venues, photos, audio and map links here only.
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Photos live in  public/assets/images/<folder>/  and are referenced with
 *  img('folder/filename.jpg').  If a file is missing, the site shows an
 *  elegant placeholder instead of a broken image.
 */

const BASE = import.meta.env.BASE_URL; // './' – works on any GitHub Pages path
const img = (path) => `${BASE}assets/images/${path}`;
const media = (path) => `${BASE}assets/${path}`;

export const weddingData = {
  /* ── Page / sharing ─────────────────────────────────────────────────── */
  meta: {
    shareTitle: 'Saurabh & Chaitali | Wedding Invitation',
    shareText:
      'Saurabh & Chaitali joyfully invite you to celebrate their wedding on 2 January 2027.',
  },

  timezone: 'Asia/Kolkata',

  couple: {
    groom: 'Saurabh',
    bride: 'Chaitali',
    monogram: 'S & C',
  },

  /* ── 1. Welcome screen ──────────────────────────────────────────────── */
  welcome: {
    shloka: '॥ श्री गणेशाय नमः ॥',
    eyebrow: 'A Celebration of Love',
    tagline: 'Two Hearts. One Beautiful Beginning.',
    enterLabel: 'Enter Invitation',
    enterWithMusicLabel: 'Enter with music',
  },

  /* ── 2. Hero ────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: 'The Wedding of',
    image: img('hero/hero.jpg'),
    alt: 'Saurabh and Chaitali together',
    // CSS object-position: choose where the crop should focus (x y)
    focusDesktop: '50% 30%',
    focusMobile: '50% 25%',
    lines: [
      'Together with our families,',
      'we joyfully invite you to celebrate our wedding.',
    ],
  },

  /* ── 3. Our story   ─── */
  story: {
    heading: 'OUR STORY',
    subheading: 'Every beautiful story has a beginning.',
    intro:
      'Two families, two journeys, and one beautiful beginning. Here is a little about the two people at the heart of this celebration.',
    people: [
      {
        name: 'Saurabh',
        role: 'The Groom',
        text: 'Saurabh is a software engineer who loves to travel, click photographs and play badminton. He is the more practical one of the two, and good food and a good cup of coffee will always make him smile. Chaitali admires his clear communication and his positive outlook on everything.',
        photo: img('details/saurabh.jpg'),
        alt: 'Portrait of Saurabh',
      },
      {
        name: 'Chaitali',
        role: 'The Bride',
        text: 'Chaitali is a software engineer too. She loves reading, crafting, drawing and painting. She is the more emotional one of the two, and Saurabh treasures her innocence and how readily she accepts things.',
        photo: img('details/chaitali.jpg'),
        alt: 'Portrait of Chaitali',
      },
    ],
    together: {
      photo: img('details/together.jpg'),
      alt: 'Saurabh and Chaitali together',
      quote: 'A practical mind, an emotional heart, and one beautiful beginning.',
    },
    /*
     * Optional milestones. Leave empty to hide. Example:
     * { label: 'Chapter One', title: 'Your title', text: 'Your text…' }
     */
    chaptersHeading: 'How it all came together',
    chapters: [
      {
        label: '28 June 2026',
        title: 'The first meeting',
        text: 'Saurabh and Chaitali met for the first time at her home, the way many lovely stories begin: an arranged meeting between two families.',
      },
      {
        label: '11 July 2026',
        title: 'Coffee, and clarity',
        text: 'Just the two of them, over a cup of coffee. By the end of it, Chaitali felt a quiet clarity that he was the one.',
      },
      {
        label: '16 August 2026',
        title: 'Families meet',
        text: 'Both families came together, and two households slowly started to feel like one.',
      },
      {
        label: '24 October 2026',
        title: 'The engagement',
        text: 'The day it became official, with blessings from everyone who matters most.',
        photos: [
          { src: img('details/ring1.jpg'), alt: 'The engagement day' },
          { src: img('details/engagement.jpg'), alt: 'Saurabh and Chaitali on their engagement day' },
          { src: img('details/ring2.jpg'), alt: 'The engagement day' },
        ],
      },
      {
        label: 'Then came the shopping',
        title: 'Mumbai to Pune, and back',
        text: 'Saurabh lives in Mumbai and Chaitali in Pune, so wedding shopping turned into a little road-trip story. First Saurabh travelled to Pune for his shopping, then Chaitali came to Mumbai for hers.',
        photos: [{ src: img('details/shopping.jpg'), alt: 'Saurabh and Chaitali with their wedding shopping bags' }],
      },
      {
        label: 'Now',
        title: 'The big day is almost here',
        text: 'And now the wedding is just around the corner. We cannot wait to celebrate it with you.',
      },
    ],
  },

  /* ── 4. Pre-wedding memories ────────────────────────────────────────── */
  gallery: {
    eyebrow: 'Pre-Wedding Memories',
    heading: 'THE BEGINNING OF FOREVER',
    subheading: 'A few moments from the road that led us here.',
    /*
     * The frame shape is automatic, from each photo's real size: upright = arch, near-square = round,
     * landscape = rectangle (upright photos take turns as arch, petal and soft rectangle).
     * Optional per photo: shape: 'arch' | 'petal' | 'round' | 'rect',
     * featured: true (full-width opener), mono: true (keep it black and white).
     * type : 'image' (default) or 'video' (add src + poster)
     * Add, remove or reorder entries freely.
     */
    items: [
      { src: img('prewedding/prewedding-03.JPG'), alt: 'Saurabh and Chaitali, pre-wedding moment', caption: '', featured: true },
      { src: img('prewedding/prewedding-01.jpeg'), alt: 'Saurabh and Chaitali, pre-wedding portrait', caption: '' },
      { src: img('prewedding/prewedding-09.jpeg'), alt: 'Saurabh and Chaitali, black and white portrait', caption: '', mono: true },
      { src: img('prewedding/prewedding-02.JPG'), alt: 'Saurabh and Chaitali, pre-wedding moment', caption: '' },
      { src: img('prewedding/chaitali-saree.jpg'), alt: 'Chaitali in a red saree', caption: '' },
      { src: img('prewedding/prewedding-04.jpg'), alt: 'Saurabh and Chaitali, pre-wedding portrait', caption: '' },
      { src: img('prewedding/flowers.jpg'), alt: 'Flowers Saurabh gave to Chaitali', caption: '' },
      { src: img('prewedding/photography-hobby.jpg'), alt: 'Saurabh taking a photograph while Chaitali waits by the temple wall', caption: 'Saurabh, behind the camera' },
      { src: img('prewedding/prewedding-05.jpg'), alt: 'Saurabh and Chaitali, pre-wedding portrait', caption: '' },
      { src: img('prewedding/prewedding-07.jpg'), alt: 'Saurabh and Chaitali, pre-wedding moment', caption: '' },
      { src: img('prewedding/prewedding-10.jpg'), alt: 'Chaitali resting against Saurabh', caption: '' },
      { src: img('prewedding/prewedding-06.jpg'), alt: 'Saurabh and Chaitali, pre-wedding portrait', caption: '' },
      { src: img('details/chaitali-portrait.jpg'), alt: 'Close portrait of Chaitali', caption: '' },
      { src: img('prewedding/prewedding-08.jpeg'), alt: 'Saurabh and Chaitali, pre-wedding portrait', caption: '' },
      // More photos are in the folder (prewedding/a.jpg, b.jpg). Add them here when you want them shown.
    ],
  },

  /* ── Pre-wedding film (YouTube) ────────────────────────────────────────
   * Paste the YouTube link in youtubeUrl (watch, youtu.be, shorts or embed links all work).
   * Leave it empty and the whole section stays hidden.
   * The video loads only when a visitor taps play (fast page, no tracking until then).
   */
  film: {
    enabled: true,
    eyebrow: 'The Film',
    heading: 'OUR PRE-WEDDING FILM',
    subheading: 'Press play and step into our story.',
    youtubeUrl: 'https://youtu.be/AGaD8M918rQ',
    aspect: '16 / 9', // use '9 / 16' for a vertical video
    caption: '',
    playLabel: 'Play the film',
  },

  /* ── 5. Timeline / events ──────────────────────────────────────────── */
  timeline: {
    heading: 'THE CELEBRATION',
    subheading: 'Three days of rituals, music, laughter and togetherness.',
  },

  /*
   * Every event lives here. The timeline, Haldi section, Wedding section and
   * countdown all read from this list.
   *
   *  id          unique id (the Haldi & Wedding sections look up 'haldi' and 'wedding')
   *  theme       'haldi' | 'wedding' | 'generic'
   *  startsAt    ISO date-time WITH +05:30 offset (IST)
   *  enabled     false = hidden. Flip to true after filling in details.
 *  durationMinutes  (optional) length used for 'Add to calendar' (default 180)
   */
  events: [
    {
      id: 'haldi',
      enabled: true,
      durationMinutes: 180,
      theme: 'haldi',
      title: 'Haldi Ceremony',
      startsAt: '2027-01-01T17:00:00+05:30',
      venue: '',
      location: 'Ner, Dhule, Maharashtra',
      mapsUrl: 'https://share.google/F4Y3HyqaZgWL9AoRV',
      description:
        'A beautiful celebration of turmeric, laughter, traditions and togetherness.',
    },
    {
      id: 'wedding',
      enabled: true,
      durationMinutes: 240,
      theme: 'wedding',
      title: 'Wedding Ceremony',
      startsAt: '2027-01-02T17:45:00+05:30',
      venue: 'DDL Lawns & Gautala Lawns & Gautala Resort',
      location: '',
      mapsUrl: '',
      description: 'Join us as we celebrate the beginning of our forever.',
    },

    /* Mehendi & Sangeet: same place as Haldi (Ner, Dhule). Descriptions left blank on purpose. */
    {
      id: 'mehendi-sangeet',
      enabled: true,
      durationMinutes: 240,
      theme: 'generic',
      title: 'Mehendi & Sangeet',
      startsAt: '2026-12-31T18:00:00+05:30',
      venue: '',
      location: 'Ner, Dhule, Maharashtra',
      mapsUrl: 'https://share.google/F4Y3HyqaZgWL9AoRV',
      description: '',
    },
    // To add another function, copy an entry above, give it a unique id and set enabled: true.
  ],
  /* ── 6. Haldi section ───────────────────────────────────────────────── */
  haldi: {
    headingMain: 'HALDI',
    headingSub: 'A LITTLE SUNSHINE BEFORE FOREVER',
    photos: [
      { src: img('haldi/haldi-couple.jpg'), alt: 'Saurabh and Chaitali at their Haldi, smiling in yellow' },
      { src: img('haldi/middle.jpeg'), alt: 'Saurabh and Chaitali standing together by the lake' },
      { src: img('haldi/haldi-chaitali.jpg'), alt: 'Chaitali at the Haldi, wearing a flower necklace' },
    ],
  },

  /* ── 7. Wedding section + location ──────────────────────────────────── */
  wedding: {
    heading: 'THE WEDDING',
    shubhVivah: 'शुभ विवाह',
    headingSub: 'Two souls, two families, one sacred bond.',
    muhuratLabel: 'Shubh Muhurat',
    blessing: '॥ मंगलमस्तु ॥',
    /*
     * Optional "Wedding Day" schedule. Hidden while empty. Add only confirmed items, e.g.
     * { time: '5:45 PM', title: 'Muhurat', text: 'Optional short note' }
     */
    scheduleHeading: 'The Wedding Day',
    schedule: [],
    /*
     * Optional guest notes (parking, dress code, etc.). Hidden while empty. e.g.
     * { title: 'Parking', text: 'Parking is available at the venue.' }
     */
    notesHeading: 'Good to Know',
    notes: [],
    venuePhoto: img('wedding/venue.jpg'),
    venuePhotoAlt: 'The wedding venue',
    location: {
      heading: 'Find Us',
      text: 'We would be honoured to have you with us. Directions will be shared here once the exact venue address is confirmed.',
      /*
       * Map destination (kept configurable on purpose):
       *  1. mapsUrl  – paste a Google Maps "Share" link for the exact venue, OR
       *  2. mapsQuery – an exact address / place name; a directions link is built from it.
       * Leave both empty to show "Directions coming soon".
       */
      mapsUrl: 'https://share.google/srklEps6nts0QHmuk',
      mapsQuery: '',
    },
  },

  /* ── 7b. Contact ───────────────────────────────────────────────────── */
  /* Full-width photo shown between "Memories" and the timeline. Leave src empty to hide it. */
  photoBreak: {
    src: img('prewedding/sunset.jpg'),
    alt: 'Our hands forming a heart around the setting sun',
    caption: 'Two Hearts. One Beautiful Beginning.',
  },

  /* RSVP button (WhatsApp message to the number in `contact`). Set enabled: false to hide. */
  rsvp: {
    enabled: true,
    heading: 'Kindly Respond',
    image: img('details/cartoon-couple.jpg'),
    imageAlt: 'Illustration of Saurabh and Chaitali',
    text: 'Let us know you will be joining us. A quick message is all we need.',
    label: 'RSVP on WhatsApp',
    message: "Namaste! We would love to join Saurabh & Chaitali's celebration.\nName:\nNumber of guests:",
  },

  contact: {
    name: 'Saurabh',
    heading: 'Need help planning your trip?',
    text: 'Call or WhatsApp Saurabh anytime for directions, timings or stay details.',
    phone: '7972227009',
    phoneDisplay: '+91 79722 27009',
    whatsappMessage: 'Hi Saurabh & Chaitali!',
  },

  /* ── 7c. Travel & stay ─────────────────────────────────────────────── */
  travel: {
    heading: 'TRAVEL & STAY',
    subheading: 'How to reach us from Mumbai and Pune.',
    stayNote:
      'All out-of-town guests stay with us at the Haldi venue in Ner, Dhule — one base for the Mehendi, the Haldi and the Wedding.',
    stayHeading: 'Stay with us',
    stayText:
      'Reach the Haldi venue by 1 January and simply stay on: the Mehendi & Sangeet, the Haldi and then the Wedding are all within easy reach of the same address.',
    /*
     * One card per route. distance / time / note are plain text — edit freely.
     *  from / to feed the "Open in Google Maps" directions link.
     *  toEventId: use an event id to pull its venue as the destination.
     * Leave distance or time empty to hide that fact chip.
     */
    routes: [
      {
        title: 'Pune → Haldi venue',
        from: 'Pune, Maharashtra',
        to: 'Ner, Dhule, Maharashtra',
        distance: '≈ 340 km',
        time: '≈ 7 hrs',
        note: 'Comfortable route via Nashik (NH-60). Leave by noon to arrive in time for the evening Haldi.',
      },
      {
        title: 'Mumbai → Haldi venue',
        from: 'Mumbai, Maharashtra',
        to: 'Ner, Dhule, Maharashtra',
        distance: '≈ 330 km',
        time: '≈ 7 hrs',
        note: 'Via the Nashik–Dhule road (NH-3). An early start beats the weekend traffic.',
      },
      {
        title: 'Stay → Wedding venue',
        from: 'Ner, Dhule, Maharashtra',
        toEventId: 'wedding',
        distance: '',
        time: '',
        note: 'A short drive from the stay — everyone travels together from the Haldi venue.',
      },
    ],
  },

  /* ── 8. Countdown ──────────────────────────────────────────────────── */
  countdown: {
    heading: 'COUNTING DOWN',
    subheading: 'Until we begin our forever.',
    targetEventId: 'wedding',
    afterTitle: 'Today, we celebrate.',
    afterLater: 'Thank you for celebrating with us.',
    marriedSub: 'Happily married — and counting.',
  },

  /* ── 9. Family invitation ──────────────────────────────────────────── */
  family: {
    heading: 'WITH LOVE AND BLESSINGS',
    photo: { src: img('details/handholds.jpg'), alt: 'Two hands held together' },
    lines: [
      'Together with our families, we invite you to be part of our special celebration.',
      'Your presence and blessings will make our wedding even more memorable.',
    ],
    signOff: 'With love,',
    /*
     * Optional: list family names / hosts. Leave members empty to hide.
     * { title: 'Family of Saurabh', members: ['Name', 'Name'] }
     */
    families: [
      { title: 'Family of Saurabh', members: [] },
      { title: 'Family of Chaitali', members: [] },
    ],
  },

  /* ── 10. Final thank you ───────────────────────────────────────────── */
  final: {
    heading: 'OUR STORY CONTINUES', // the gallery already uses THE BEGINNING OF FOREVER
    thanks: 'Thank you for being part of our journey.',
    signOff: 'With love,',
    photo: img('wedding/final.jpg'),
    /*
     * Closing photo placement (this photo only):
     *  imageTop / imageTopMobile : margin above the photo, so nobody's head is cut off and the
     *                              text has room above it. Increase it to push the photo lower.
     *  focus / focusMobile       : which part of the photo stays in view (x y). The couple stand
     *                              right of centre, so phones anchor to the right.
     */
    imageTop: '0%',
    imageTopMobile: '16%',
    focus: '72% 0%',
    focusMobile: '100% 50%',
    photoAlt: 'Saurabh and Chaitali standing on a wooden boat on a still lake',
  },

  /* ── Audio ─────────────────────────────────────────────────────────────
   * Two optional tracks. Both start only after a visitor taps something.
   *  entry : plays on the welcome screen if the visitor taps "Play music"
   *  main  : plays inside the invitation; entry crossfades into it on "Enter"
   * Either file may be missing; its controls simply stay hidden.
   */
  audio: {
    entry: { src: media('audio/entry-music.mp3') },
    main: { src: media('audio/wedding-music.mp3') },
    volume: 0.5,
    label: 'Wedding music',
  },
  /* ── Navigation ────────────────────────────────────────────────────── */
  nav: [
    { label: 'Home', target: 'home' },
    { label: 'Our Story', target: 'story' },
    { label: 'Memories', target: 'memories' },
    { label: 'Timeline', target: 'timeline' },
    { label: 'Haldi', target: 'haldi' },
    { label: 'Wedding', target: 'wedding' },
    { label: 'Location', target: 'location' },
    { label: 'Travel', target: 'travel' },
  ],
};










