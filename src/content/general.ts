import { BUSINESS } from '@/components/home/content';
import type { QA } from './types';
import type { PhotoKey } from './photos';

/** Rows of the services page, in the order of the reference. The other services follow as cards. */
export const SERVICE_ROWS: { slug: string; title: string; photo: PhotoKey; text: string[] }[] = [
  { slug: 'interior-painting', title: 'Interior Painting', photo: 'cream-living', text: ['Walls, ceilings, doors, closets and trim, in one bedroom or the entire house. Holes are filled and sanded before color goes on, and the furniture stays covered.', 'If you are still living there, we work room by room so you keep a kitchen and a place to sleep.'] },
  { slug: 'exterior-painting', title: 'Exterior Painting', photo: 'blue-ranch', text: ['Siding, stucco, eaves, fascia, doors and railings. The walkthrough finds peeling paint, soft wood and open joints, and the estimate says which of them are included.'] },
  { slug: 'cabinet-painting', title: 'Cabinet Painting', photo: 'black-kitchen', text: ['Keep the boxes and change the color. Doors and drawer fronts come off, get cleaned, sanded and primed, and go back on their own hinges.', 'It suits solid kitchens where only the finish has aged.'] },
  { slug: 'stucco-painting', title: 'Stucco Painting', photo: 'spanish-dusk', text: ['Most Los Angeles houses wear stucco. We patch cracks, match the texture and pick a coating that suits the wall, whether it is chalky, brand new or painted many times.'] },
  { slug: 'popcorn-ceiling-removal', title: 'Popcorn Ceiling Removal', photo: 'white-view', text: ['An asbestos survey comes first. After that the texture is removed, the ceiling is skimmed smooth and it gets primer and flat paint.'] },
];

export const SERVICE_NOTES: Record<string, string> = {
  'drywall-repair-paint': 'Holes, cracks and water stains, patched and painted to match.',
  'wallpaper-removal': 'Old paper and paste off, walls repaired and primed.',
  'wood-deck-staining': 'Decks, fences, gates and pergolas, cleaned and stained.',
  'trim-baseboard-painting': 'Baseboards, casings, crown and doors in a harder finish.',
  'ceiling-painting': 'Flat, vaulted and beamed ceilings, with stains sealed.',
  'color-change-repaint': 'Dark to light, or light to dark, with the right primer.',
  'garage-painting': 'Garage walls, ceilings and doors.',
  'rental-turnover-painting': 'Units repainted between tenants, for owners and managers.',
};

export const ZONES: { name: string; cities: string[] }[] = [
  { name: 'Westside And Beaches', cities: ['beverly-hills', 'bel-air', 'brentwood', 'pacific-palisades', 'malibu', 'santa-monica', 'culver-city', 'mar-vista', 'manhattan-beach'] },
  { name: 'San Fernando Valley', cities: ['studio-city', 'sherman-oaks', 'encino', 'tarzana', 'woodland-hills', 'calabasas', 'hidden-hills', 'northridge', 'granada-hills', 'san-fernando', 'toluca-lake'] },
  { name: 'Pasadena And Foothills', cities: ['pasadena', 'altadena', 'la-canada-flintridge', 'glendale', 'burbank'] },
  { name: 'Hollywood And Northeast LA', cities: ['west-hollywood', 'los-feliz', 'silver-lake', 'eagle-rock', 'highland-park'] },
];

export const FAQS: QA[] = [
  { question: 'Is Red Stag Painting licensed and insured?', answer: `Our California contractor license is #${BUSINESS.license}, first issued in August 2011. The state record also shows a $25,000 contractor bond and workers' compensation coverage. Anyone can look it up on the Contractors State License Board website, along with the classifications it covers.` },
  { question: 'Is this the same company as Red Stag Construction?', answer: 'Yes. Red Stag Painting is the painting side of Red Stag Construction, owned by Israel Aquino. The office, the phone number and the license are shared, and the Google reviews are for Red Stag Construction.' },
  { question: 'How do I get a painting estimate?', answer: 'Pick a day on our contact page or call (323) 922-4235. We visit, measure, look at the condition of the surfaces and send the scope and price in writing. There is no charge for the visit.' },
  { question: 'What does a painting estimate include?', answer: 'It should list every room or surface, the prep, the paint line and finish, the number of coats, who buys the paint and the total. When you compare bids, compare those lines first and the totals second.' },
  { question: 'How much deposit can a painter ask for in California?', answer: 'State law caps the down payment on a home improvement contract at $1,000 or 10 percent of the price, whichever is less. That applies to every contractor, not only us.' },
  { question: 'Do I need a written contract for a paint job?', answer: 'California requires a written contract for home improvement work above $500. Read it before you sign, and keep a copy with your color list.' },
  { question: 'What days and hours do you work?', answer: 'Our office is open Monday to Saturday, 8 a.m. to 6 p.m. Start times at your house also depend on city noise hours and any HOA rules, so we confirm them with you.' },
  { question: 'Do I have to be home while you paint?', answer: 'No, as long as we can get in and reach you by phone. We do ask you to be there for the first walkthrough and the last one.' },
  { question: 'Can you help me choose colors?', answer: 'Yes. We can put sample patches on your own walls and tell you how a color tends to look in morning and evening light. The final pick is yours.' },
  { question: 'My house was built before 1978. Does that change anything?', answer: 'It can. Homes from before 1978 may have lead paint. Federal rules apply once a job disturbs more than 6 square feet of it in a room or 20 square feet outside, and that work has to be done by a certified firm. Ask for testing before anyone sands or scrapes.' },
  { question: 'Do I need HOA approval to paint?', answer: 'For anything visible outside, check first. Many associations keep a list of allowed colors and want a form signed before work starts. Inside a condo, ask about work hours, elevator use and insurance papers.' },
  { question: 'Can you paint around my work schedule?', answer: 'Tell us your fixed days and quiet hours at the estimate. We can order the rooms around them, for example a home office on Friday and Saturday.' },
  { question: 'What happens if it rains during an exterior job?', answer: 'We stop, cover what is open and wait for the walls to dry. Paint makers give a minimum dry time and temperature on each label, and the schedule moves to fit it.' },
  { question: 'Can you fix the wood or drywall too?', answer: 'Small repairs are part of painting. Bigger ones, such as rotten eaves or a water damaged ceiling, can go to Red Stag Construction, and we price them separately so you can see the difference.' },
];

/** The other Google reviews, word for word, read on December 28, 2026. Two are left out until the client confirms who wrote them. */
export const MORE_REVIEWS: { name: string; text: string[] }[] = [
  { name: 'Liza Arago rubio', text: ['Red Stag Construction exceeded our expectations from start to finish. Their team was professional, reliable, and extremely detail-oriented throughout the entire project. Communication was always clear, timelines were respected, and the quality of workmanship truly stood out. It’s rare to find a construction company that combines honesty, craftsmanship, and great customer service so well. We felt confident every step of the way and would absolutely recommend Red Stag Construction to anyone looking for dependable and high-quality work.'] },
  { name: 'Chase Grant', text: ['Absolutely amazing work! A lot of attention to detail. I couldn’t be happier with Red Stag I highly recommend them!'] },
  { name: 'Carol Cano', text: ['Working with this team was an absolute pleasure from start to finish. Their attention to detail was meticulous, and they consistently delivered on schedule. …'] },
  { name: 'Corey Marr', text: ['Highly recommend Red Stag! Anthony is a very trustworthy and respectable person.'] },
  { name: 'Fernando Payan', text: ['Anthony, Israel, Abram, Hanniel and Zack are the best in the business!  What stands out to me about them is their communication and integrity. They do high quality work and make sure you always understand what’s going on every single step of the way. They always relentlessly go above and beyond for their clients to really give the ultimate experience. There are not many people in the business like them.', 'I’d recommend Red Stag to anyone looking to do any type of project with zero hesitation!'] },
];

export const GALLERY_PAIRS: { before: PhotoKey; after: PhotoKey; name: string }[] = [
  { before: 'pool-before', after: 'white-pool', name: 'Two-story stucco house' },
  { before: 'entry-before', after: 'entry-after', name: 'Small house front' },
  { before: 'kitchen-before', after: 'kitchen-after', name: 'Kitchen wall and island' },
];

export const GALLERY: { title: string; photos: PhotoKey[] }[] = [
  { title: 'House Exteriors', photos: ['spanish-dusk', 'blue-ranch', 'white-front', 'white-modern', 'low-modern', 'courtyard'] },
  { title: 'Living And Dining Rooms', photos: ['cream-living', 'white-dining', 'molding-living', 'french-doors', 'white-view', 'beam-living', 'white-beams', 'green-room'] },
  { title: 'Kitchens, Baths And Built-Ins', photos: ['gray-kitchen', 'black-kitchen', 'white-kitchen', 'navy-bar', 'white-vanity', 'gray-powder'] },
  { title: 'Bedrooms, Stairs And Offices', photos: ['white-bedroom', 'dark-bedroom', 'charcoal-wall', 'blue-ceiling', 'black-stairs', 'white-office'] },
  { title: 'Decks And Outdoor Wood', photos: ['deck-evening', 'deck-steps'] },
];
