import type { GuideCopy } from '../types';

const DATES = { published: '2026-04-04', updated: '2026-12-28' };
const SW = { label: 'Sherwin-Williams data sheet', url: 'https://www.sherwin-williams.com/document/PDS/en/035777132005/' };

export const PLANNING_GUIDES: GuideCopy[] = [
  {
    ...DATES, slug: 'exterior-vs-stucco-painting-whats-different', service: 'exterior-painting', photo: 'low-modern',
    title: 'Exterior vs. Stucco Painting: What Is Different?',
    description: 'Wood siding and stucco age in different ways, so they need different prep, primer and tools. How to tell what your Los Angeles house needs.',
    h1: 'Exterior Painting vs. Stucco Painting: What Is the Difference?',
    intro: [
      'Exterior painting is the whole outside of the house. Stucco painting is one part of it, the masonry walls. The difference matters because wood and stucco are prepared, primed and coated in different ways, and most Los Angeles homes have both.',
      'When a quote says only "paint exterior", ask which surfaces it means.',
    ],
    sections: [
      { title: 'Wood Moves, Stucco Breathes', body: [
        'Boards swell and shrink across the grain, so paint gives out at joints, end cuts and knots. Prep there is scraping, sanding, caulk and a wood primer.',
        'Stucco is a cement shell. It lets moisture pass and it cracks in fine lines. Prep there is washing, crack filler, texture repair and a masonry primer where the wall is bare or dusty.',
      ] },
      { title: 'Side By Side', body: [
        'Tools: brushes and short-nap rollers for siding, thick rollers or spray and back-roll for stucco. Paint use: moderate on siding, high on rough stucco. Weak points: horizontal trim and window sills on wood, window corners and the base of the wall on stucco.',
        'Repairs: one bad board can be swapped out. A stucco patch has to be textured to match, and it takes practice to make it vanish.',
      ] },
      { title: 'Which One Is Your House?', body: [
        'Knock on the wall. Stucco sounds dull and feels gritty. Wood sounds hollow. Fiber cement looks like wood, feels hard and cold, and is painted more like wood without the swelling.',
        'Then look up. A stucco house usually has wood eaves and fascia, so it needs both kinds of prep.',
      ] },
      { title: 'What To Ask For On The Estimate', body: [
        'Two sections. One for the stucco with cracks, primer and coating. One for wood and metal with scraping, repairs and trim color. If a bid gives one sentence for both, ask for more detail before signing.',
      ] },
    ],
    faqs: [
      { question: 'Can the same paint go on stucco and wood?', answer: 'Often yes, a good exterior acrylic can cover both. The primer underneath is what changes.' },
      { question: 'Which needs repainting sooner?', answer: 'Commonly the wood trim, especially where it faces south or west. You can repaint trim alone between full jobs.' },
      { question: 'Should stucco be flat and trim be glossy?', answer: 'That is the usual pairing. Flat or low sheen softens uneven walls, and satin or semi-gloss sheds dirt from trim.' },
    ],
  },
  {
    ...DATES, slug: 'should-you-paint-ceilings-same-color-as-walls', service: 'ceiling-painting', photo: 'green-room',
    title: 'Should Ceilings Match the Walls? A Painter Explains',
    description: 'When painting the ceiling the same color as the walls works, when white is better, and how to test it before you buy the paint.',
    h1: 'Should You Paint the Ceiling the Same Color as the Walls?',
    intro: [
      'Yes, if the room is small, oddly shaped or meant to feel cozy. Matching the ceiling removes the hard line at the top of the wall, so angles and low ceilings stand out less. Choose white if the room is dark and you need every bit of light.',
      'Neither is a rule. Here is how we talk it through with people standing in the room.',
    ],
    sections: [
      { title: 'Where Matching Works', body: [
        'Powder rooms, attic bedrooms with sloped sides, dens and hallways. In a room with slopes, nobody can agree where the wall ends anyway, so one color solves it.',
        'Pale colors work nearly anywhere. A soft gray or cream carried overhead feels calm, not bold.',
      ] },
      { title: 'Where White Is Still Better', body: [
        'North-facing rooms, basements and rooms with one small window. A white ceiling sends light back down. It is also the safe choice in a house you plan to sell soon.',
      ] },
      { title: 'The Middle Option', body: [
        'Use the wall color mixed lighter, at half or a quarter strength. The ceiling looks related to the walls without feeling heavy. Ask the store to write the percentage on the lid so you can buy it again.',
      ] },
      { title: 'Finish Matters More Than Color', body: [
        'Same color does not mean same can. Ceilings look best flat, because any shine shows the roller path and every joint. Walls can be eggshell. The colors read as one even though the sheen is different.',
        'Glossy ceilings exist and can be beautiful, but the surface has to be close to perfect first.',
      ] },
      { title: 'Test It Before You Commit', body: [
        'Paint a big piece of poster board and tape it to the ceiling. Colors look darker overhead because light hits them from below. Leave it up through one evening with the lamps on.',
      ] },
    ],
    faqs: [
      { question: 'Does a dark ceiling make a room look smaller?', answer: 'It makes it feel closer. In a tall room that can be pleasant. Under eight feet, keep it light unless you want a den.' },
      { question: 'What about the crown molding?', answer: 'If walls and ceiling match, paint the crown to match as well for a clean look, or keep it white as a frame. Skipping between the two is what looks accidental.' },
      { question: 'Should bathroom ceilings match the walls?', answer: 'They can. Use a paint made for damp rooms and run the fan, whichever color you choose.' },
    ],
  },
  {
    ...DATES, slug: 'best-time-of-year-to-paint-a-house-in-los-angeles', service: 'exterior-painting', photo: 'blue-ranch',
    title: 'Best Time of Year to Paint a House in Los Angeles',
    description: 'April to June and September to November are the easy months to paint outside in Los Angeles. What rain, fog and heat do to the plan.',
    h1: 'What Is the Best Time of Year to Paint a House in Los Angeles?',
    intro: [
      'For most of Los Angeles, spring and fall are the easiest times to paint outside: roughly April to June and September to November. The walls are dry, the afternoons are mild and storms are few. Interiors can be painted in any month.',
      'The city is not one climate, though. The answer in Woodland Hills is different from the answer in Santa Monica.',
    ],
    sections: [
      { title: 'What The Rain Numbers Say', body: [
        'Downtown Los Angeles averages about 14 inches of rain a year, and more than 12 of those fall from November to March. February is the wettest month on average. June to September is nearly dry.',
        'Winter painting is still possible. There are long dry spells between storms, and we watch the forecast and keep the job in smaller sections.',
      ] },
      { title: 'Near The Coast, Watch The Fog', body: [
        'May and June can be gray until noon by the water. Paint needs a surface that is at least 5 degrees above the dew point, according to one major maker\'s data sheet. On foggy days that means starting late and stopping early. September and October are often clearer.',
      ] },
      { title: 'In The Valley, Watch The Heat', body: [
        'July through September afternoons are hard on fresh paint, because it skins over before it levels. Crews start early, follow the shade around the house and leave the west side for morning. If your dates are flexible, choose April, May, October or early November.',
      ] },
      { title: 'Santa Ana Days', body: [
        'Dry, gusty wind carries grit onto wet walls and spray onto cars. It can happen from fall into spring. We switch to brush and roller, or to the sheltered side, and wait for it to pass.',
      ] },
      { title: 'When To Call', body: [
        'If you want a spring date, ask in winter. That leaves time for HOA forms, color samples and any wood repair before the good weeks arrive.',
        'If you hang holiday lights, have the eaves and fascia painted before they go up. Hollywood Christmas installs [residential Christmas lights in Los Angeles](https://hollywoodchristmas.co/residential-christmas-lights) and suggests booking by late October or early November, so aim to finish the paint by then.',
      ] },
    ],
    faqs: [
      { question: 'Can you paint a house exterior in December in Los Angeles?', answer: 'Often, yes. Days are short and mornings are damp, so work hours shrink. Rain can move the finish date.' },
      { question: 'How long should walls dry after rain?', answer: 'It depends on sun and shade. Wood in shade can stay damp for days. We check with a moisture meter instead of counting hours.' },
      { question: 'Is it better to paint inside in winter?', answer: 'It is a good time for it. Crews may be easier to book, and most homes here can still open a window.' },
    ],
    sources: [{ label: 'NOAA climate normals, downtown Los Angeles', url: 'https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&startDate=0001-01-01&endDate=9996-12-31&stations=USW00093134&dataTypes=MLY-PRCP-NORMAL&format=json&units=standard' }, SW],
  },
  {
    ...DATES, slug: 'rental-turnover-painting-checklist-los-angeles', service: 'rental-turnover-painting', photo: 'white-bedroom',
    title: 'Rental Turnover Painting Checklist, Los Angeles',
    description: 'A day-by-day painting checklist for Los Angeles rentals, from the notice to the new keys, with the photos and records to keep.',
    h1: 'Rental Turnover Painting Checklist for Los Angeles Units',
    intro: [
      'A smooth turnover is planned before the tenant leaves. Use this list from the day you get notice to the day you hand over new keys. It assumes a one or two bedroom apartment in ordinary condition.',
      'For how to scope and price the work, read our guide to move-out repaint pricing.',
    ],
    sections: [
      { title: 'When Notice Arrives', body: [
        'Find the paint record: brand, color, code, finish. Tell your painter the likely date. If the building is from before 1978, note that too, because lead rules can affect sanding.',
        'Offer the tenant a walk-through before move-out, so they can fix things themselves.',
      ] },
      { title: 'Move-Out Day', body: [
        'Photograph every wall, ceiling, door and closet with the lights on. Open windows. Check behind doors for handle holes, around the thermostat, beneath windows for water marks and above the stove for grease.',
        'Write the room labels: fine, touch-up, repaint.',
      ] },
      { title: 'Before The Painter Starts', body: [
        'Remove nails, hooks, blinds and curtain rods. Finish plumbing and electrical work that opens a wall. Leave power and water on. Confirm parking, building hours and the key or lockbox.',
      ] },
      { title: 'During The Paint Days', body: [
        'First day: wash, patch, sand, spot prime. Second day: ceilings and walls. Third day: doors, trim and touch-ups. A small unit in good shape can be quicker. Smoke, pet odor or dark colors add a primer coat and a day.',
      ] },
      { title: 'Before You Hand Over Keys', body: [
        'Look at every wall from an angle in daylight. Test that windows and doors open and are not painted shut. Put outlet covers back, take the after photos, and label a quart of leftover paint with the unit number.',
        'File the invoice with the photos. You may need both for the deposit statement.',
        'Old keys should stop working too. From Calabasas out to Thousand Oaks, Chandler Locksmith Services does [lock rekeying between tenants](https://clslocksmith.co/services/rekey).',
      ] },
    ],
    faqs: [
      { question: 'How long does it take to paint a one bedroom apartment?', answer: 'Two to three working days is a fair plan for a full repaint of an empty unit. Repairs add to that.' },
      { question: 'Can I show the unit while it is being painted?', answer: 'Late in the day is best, once walls are dry to the touch. Warn visitors about wet trim.' },
      { question: 'Should I repaint before listing photos?', answer: 'Yes, if you can. Plain clean walls photograph well, and you avoid a second round of pictures.' },
    ],
    sources: [{ label: 'California Courts, security deposits', url: 'https://selfhelp.courts.ca.gov/guide-security-deposits-california' }],
  },
  {
    ...DATES, slug: 'cabinet-painting-timeline-how-many-days-does-it-take', service: 'cabinet-painting', photo: 'black-kitchen',
    title: 'How Long Does Cabinet Painting Take? A Day Plan',
    description: 'A typical kitchen cabinet job takes one to two weeks from door removal to rehanging. What happens each day and when you can cook again.',
    h1: 'How Many Days Does It Take to Paint Kitchen Cabinets?',
    intro: [
      'Plan on about one to two weeks for an average kitchen, counted from the day the doors come off to the day they go back. The painting itself is a small part. Cleaning, sanding and waiting between coats fill the calendar.',
      'You can normally use the sink and the refrigerator through most of it. The stove depends on the day.',
    ],
    sections: [
      { title: 'Days One And Two: Take Apart And Clean', body: [
        'Doors and drawer fronts are numbered and removed. Hinges and pulls go in labeled bags. Counters, floors and appliances are covered. Then everything is degreased, because primer needs a clean surface to grip.',
      ] },
      { title: 'Days Three And Four: Sand, Fill And Prime', body: [
        'Surfaces are dulled by sanding. Old handle holes are filled if you are changing hardware. Oak grain can be filled too, if you want it smooth, which adds a day or more. Then a bonding primer goes on.',
      ] },
      { title: 'Days Five To Eight: Finish Coats', body: [
        'Two finish coats are common, with a light sanding between them. Products differ a lot here. One popular cabinet paint can be recoated after about 4 hours, while another asks for 16. That choice alone can move your finish date.',
        'Doors are painted flat, one face and then the other, so each side needs its own drying time.',
      ] },
      { title: 'Days Nine And Ten: Put It Back', body: [
        'Doors are rehung and adjusted, handles go on, small marks are touched up. We leave soft bumpers on the doors so they do not stick.',
      ] },
      { title: 'After We Leave', body: [
        'Dry is not the same as hard. The maker of one well-known cabinet paint says it could take up to 30 days to reach its best hardness. During that time wipe gently, do not hang wet towels over doors and leave shelf liners out.',
      ] },
      { title: 'What Makes It Longer', body: [
        'Glass doors, more than thirty openings, a dark stain going to white, humid weather and decisions made late. Pick the color and the handles before day one.',
      ] },
    ],
    faqs: [
      { question: 'Can I use my kitchen while cabinets are being painted?', answer: 'Partly. Move daily dishes to another room and plan simple meals. We tell you which days the counters are covered.' },
      { question: 'Do I have to empty the cabinets?', answer: 'If only doors and frames are painted, most things can stay behind plastic. Empty the drawers, since their fronts are attached.' },
      { question: 'Is spraying faster than brushing?', answer: 'The coats go on faster, but masking takes longer. Total days are often close.' },
    ],
    sources: [
      { label: 'Sherwin-Williams Emerald Urethane data sheet', url: 'https://www.sherwin-williams.com/document/PDS/en/035777898468/' },
      { label: 'Benjamin Moore Advance data sheet', url: 'https://media.benjaminmoore.com/WebServices/prod/assets/production/datasheets/TDS_0792/20181012%20792%20TDS%20US%20OKF.pdf' },
    ],
  },
  {
    ...DATES, slug: 'drywall-repair-before-painting-what-to-fix', service: 'drywall-repair-paint', photo: 'prep-room',
    title: 'Drywall Repair Before Painting: What to Fix First',
    description: 'Which drywall flaws paint hides, which ones it makes worse, and how to find them with a flashlight before the painters arrive.',
    h1: 'What Drywall Damage Should You Fix Before Painting?',
    intro: [
      'Fix anything you can feel with your hand: dents, raised tape, popped screws, loose edges and old rough patches. Paint hides color, not shape. New paint with some sheen makes bumps easier to see, not harder.',
      'Leave hairline scratches to the painter. They disappear in normal prep.',
    ],
    sections: [
      { title: 'Find Flaws With A Flashlight', body: [
        'Wait until dark, hold a flashlight flat against the wall and shine it along the surface. Every ridge throws a shadow. Mark each one with a bit of painter\'s tape. Do the wall across from your biggest window first, since daylight does the same thing every afternoon.',
      ] },
      { title: 'Fix These First', body: [
        'Water stains, once the leak is repaired and the board is dry. They need a stain-blocking primer or the yellow comes back. Soft or crumbling drywall has to be cut out and replaced.',
        'Loose tape at corners and ceilings. Slice it, remove the loose part, tape again and coat it. Gluing it back down rarely holds.',
        'Screw pops. Drive a new screw an inch away into the framing, then set or remove the old one and fill both.',
      ] },
      { title: 'Match The Texture', body: [
        'A flat patch on an orange peel wall is as visible as the hole was. Small spots can be done with a spray can of texture. Try it on cardboard, let it dry and compare. Bigger areas should be sprayed with a hopper.',
      ] },
      { title: 'Cracks That Are Telling You Something', body: [
        'A thin crack from a door corner is common. A crack that is wider at one end, keeps returning or lines up with a sloping floor or sticking door deserves a look from a contractor or engineer before you spend money on paint.',
      ] },
      { title: 'Prime The Patch', body: [
        'Joint compound absorbs paint faster than the wall around it, which leaves a dull spot called flashing. Prime each patch, and plan on painting the wall from corner to corner instead of dabbing the repair.',
      ] },
    ],
    faqs: [
      { question: 'What size hole can be filled without a patch?', answer: 'Nail holes and dents take filler. Once a hole is bigger than a coin, it needs mesh or a piece of drywall behind it.' },
      { question: 'How long before I can paint over joint compound?', answer: 'Until it is white all the way through and no longer cool to the touch. Thick coats can take a day or longer. Follow the label.' },
      { question: 'Is drywall repair included in painting?', answer: 'Small filling usually is. Holes, water damage and re-texturing should have their own line on the estimate.' },
    ],
  },
];
