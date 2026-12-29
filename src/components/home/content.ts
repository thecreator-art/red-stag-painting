import type { IconName } from './icons';

export const BUSINESS = {
  street: '3211 Cahuenga Blvd W, Ste 207',
  cityLine: 'Los Angeles, CA 90068',
  hours: 'Mon to Sat, 8 AM to 6 PM',
  license: '964664',
  licenseUrl: 'https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=964664',
  google: 'https://www.google.com/maps?cid=1546060090964512284',
  mapEmbed: 'https://www.google.com/maps?cid=1546060090964512284&z=10&hl=en&output=embed',
};

export const PROFILES: { key: IconName; label: string; url: string }[] = [
  { key: 'google', label: 'Google', url: BUSINESS.google },
  { key: 'yelp', label: 'Yelp', url: 'https://www.yelp.com/biz/red-stag-construction-los-angeles' },
  { key: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Redstagconstructioncompany/' },
  { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/redstagcc/' },
];

export const HOME_SERVICES: { slug: string; name: string; icon: IconName }[] = [
  { slug: 'interior-painting', name: 'Interior Painting', icon: 'interior' },
  { slug: 'exterior-painting', name: 'Exterior Painting', icon: 'exterior' },
  { slug: 'cabinet-painting', name: 'Cabinet Painting', icon: 'cabinet' },
  { slug: 'drywall-repair-paint', name: 'Drywall Repair', icon: 'drywall' },
  { slug: 'popcorn-ceiling-removal', name: 'Popcorn Ceilings', icon: 'popcorn' },
  { slug: 'stucco-painting', name: 'Stucco Painting', icon: 'stucco' },
  { slug: 'trim-baseboard-painting', name: 'Trim & Baseboards', icon: 'trim' },
  { slug: 'color-change-repaint', name: 'Color Changes', icon: 'color' },
  { slug: 'rental-turnover-painting', name: 'Rental Turnovers', icon: 'rental' },
  { slug: 'wallpaper-removal', name: 'Wallpaper Removal', icon: 'wallpaper' },
  { slug: 'ceiling-painting', name: 'Ceiling Painting', icon: 'ceiling' },
  { slug: 'garage-painting', name: 'Garage Painting', icon: 'garage' },
  { slug: 'wood-deck-staining', name: 'Wood & Deck Staining', icon: 'deck' },
];

export const TILES = [
  { slug: 'interior-painting', name: 'Interior Painting', photo: '/images/service_interior.png', text: 'Walls, ceilings, doors and trim, one room or the whole house. We patch the drywall and tape the edges before any paint goes on.' },
  { slug: 'exterior-painting', name: 'Exterior Painting', photo: '/images/service_exterior.png', text: 'Stucco, wood siding, eaves and trim. The walkthrough covers cracks, peeling paint and the walls that get the most sun.' },
  { slug: 'cabinet-painting', name: 'Cabinet Painting', photo: '/images/service_cabinet.png', text: 'Kitchen and bath cabinets painted instead of replaced: doors, drawer fronts and frames, in the color and finish you pick.' },
  { slug: 'popcorn-ceiling-removal', name: 'Popcorn Ceiling Removal', photo: '/images/proj_6_after.png', text: 'The old texture comes down, the ceiling gets smoothed, and then we paint it. One company from start to finish.' },
];

export const WHY = [
  `California License #${BUSINESS.license}`,
  '$25,000 Contractor Bond On File',
  "Workers' Comp Insurance On File",
  '5.0 Stars From 10 Google Reviews',
  'Free On-Site Estimates',
  'Owned By Israel Aquino Since 2011',
];

export const STEPS = [
  { icon: 'quote', title: 'Get A Fast Quote', body: 'Pick a day on the form or give us a call. Tell us which rooms or surfaces need paint, and we set a time to see them.' },
  { icon: 'schedule', title: 'Convenient Scheduling', body: 'You get the scope and the price in writing. Once you approve it, we agree on a start date and which rooms go first.' },
  { icon: 'done', title: 'Enjoy Your Home', body: 'We cover the floors and furniture, do the work on your estimate, clean up, and walk the finished job with you.' },
];

// Word for word from the Red Stag Construction Google profile, read on December 28, 2026. An ellipsis marks a sentence left out.
export const REVIEWS = [
  {
    name: 'Rebecca Kitt',
    project: 'Patio And Master Bathroom',
    text: ['Red Stag gave me both a gorgeous patio and master bathroom!', 'Israel, Anthony and Hanniel go above and beyond. They collaborated in the design and did excellent work. They were always available to discuss the project and finished when they said they would.', 'Integrity is their motto!'],
  },
  {
    name: 'Marie Grace Menor',
    project: 'Red Stag Construction',
    text: [
      'We had a great experience with Red Stag Construction. From start to finish, their team was professional, responsive, and detail-oriented. The quality of work exceeded our expectations. Everything was done cleanly, on time, and with real craftsmanship. They communicated clearly throughout the project and made the entire process smooth and stress-free. It’s rare to find a contractor this reliable and consistent.',
      'Highly recommend Red Stag Construction if you’re looking for quality work and a team you can trust.',
    ],
  },
  {
    name: 'Bianca Gomez',
    project: 'ADU Construction',
    text: ['Red Stag Construction built an ADU at my home, and the experience exceeded my expectations. The project was completed on time and within budget, which is rare in construction. … The quality of work was excellent, and the entire process felt smooth and stress-free. I highly recommend them to anyone looking for a reliable and skilled construction team.'],
  },
];

export const PAIRS = [
  { id: 'proj_1', name: 'Living room repaint', y: '62%' },
  { id: 'proj_2', name: 'Exterior repaint', y: '38%' },
  { id: 'proj_3', name: 'Kitchen cabinets', y: '52%' },
];

export const HOME_FAQS = [
  {
    question: 'How much does it cost to paint a house in Los Angeles?',
    answer: 'It depends on the size of the job, the condition of the surfaces, ceiling height, the number of colors, and how much patching comes first. We look at it in person and give you the price in writing. The estimate is free.',
  },
  {
    question: 'How long does it take to paint the inside of a house?',
    answer: 'A few rooms can take a few days, and a whole house takes longer. Most of that time is prep: moving furniture, masking, patching and sanding. Your written estimate lists the planned start date and work days.',
  },
  {
    question: 'Do I need to move my furniture before the painters arrive?',
    answer: 'No. We move furniture away from the walls and cover it along with the floors. Please pack away small things first, such as pictures, lamps and breakables.',
  },
  {
    question: 'What kind of paint do you use?',
    answer: 'Sherwin-Williams and Benjamin Moore. If you already have a brand or a color in mind, tell us at the walkthrough and we can price it that way.',
  },
];
