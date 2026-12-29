import type { GuideCopy } from '../types';

const AQMD = { label: 'South Coast AQMD Rule 1403 questions', url: 'https://www.aqmd.gov/docs/default-source/compliance/Asbestos-Demolition-/1403-frequently-asked-questions.pdf' };
const DATES = { published: '2026-04-04', updated: '2026-12-28' };

export const PRICE_GUIDES: GuideCopy[] = [
  {
    ...DATES, slug: 'how-much-does-interior-painting-cost-los-angeles', service: 'interior-painting', photo: 'white-dining',
    title: 'Interior Painting Cost in Los Angeles: What Sets It',
    description: 'What makes one Los Angeles interior paint bid double another: surfaces, prep, height, colors and access, and how to compare them fairly.',
    h1: 'How Much Does Interior Painting Cost in Los Angeles?',
    intro: [
      'The price of an interior paint job in Los Angeles depends mostly on labor hours, and most of those hours go to preparation, trim and ceilings instead of rolling walls. That is why two homes of the same size can get very different bids.',
      'We do not publish a price per square foot. A single figure would be wrong for most of the people reading it. Here is what we count when we walk a home, so you can estimate your own job and read any bid you receive.',
    ],
    sections: [
      { title: 'Count Surfaces, Not Square Feet', body: [
        'Stand in one room and list what gets painted: four walls, a ceiling, baseboard, window casings, a door and its frame, a closet. An empty living room with one window may be less work than a small bedroom with two closets and three doors.',
        'Doors are the item people forget. Each one has two faces, edges and a frame, and a panel door takes longer than a flat one.',
      ] },
      { title: 'Condition Changes The Hours', body: [
        'Nail holes are quick. Long cracks, old wallpaper glue, grease and thick drips from a past job are slow. Glossy trim has to be dulled before new paint can grip.',
        'If a bid seems low, ask how much sanding and patching it allows. A vague answer is the usual reason.',
      ] },
      { title: 'Height, Color And Paint Line', body: [
        'A stairwell or a vaulted living room needs a platform. A jump from dark red to white needs a primer and maybe another coat. Every extra color means another round of cutting in by hand.',
        'Better paint costs more per gallon, yet paint is a small share of the total. Moving up a line seldom changes the decision.',
      ] },
      { title: 'An Empty Home Costs Less To Paint', body: [
        'Furniture has to be moved, covered and moved back. If you can paint between moving out and moving in, do. If you cannot, clearing shelves and pictures yourself still saves time.',
      ] },
      { title: 'How To Compare Three Bids', body: [
        'Give every painter the same list of rooms and surfaces. Then check four lines on each bid: prep, number of coats, paint name and what is excluded. Ask whether closets, ceilings and doors are in the number.',
        'In California, a home improvement contract over $500 has to be in writing, and the deposit cannot go above $1,000 or 10 percent, whichever is less.',
        'If one online form brought calls from several painters, it was probably a lead site. The form on a painter\'s own website usually goes to that painter alone. Ours was built by Vaultio, which does [marketing for painting companies](https://vaultio.co/painting-marketing).',
      ] },
    ],
    faqs: [
      { question: 'Is it cheaper to paint the whole interior at once?', answer: 'Per room, yes in most cases. Setup, masking and cleanup happen once instead of five times.' },
      { question: 'Do painters charge extra for ceilings?', answer: 'They are often a separate line. Ask, because some bids say walls only.' },
      { question: 'Can I buy the paint myself?', answer: 'You can. Agree first on who is responsible for the quantity and for a wrong color.' },
    ],
    sources: [{ label: 'CSLB, home improvement contracts', url: 'https://www.cslb.ca.gov/Consumers/Hire_A_Contractor/Home_Improvement_Contracts/What_Is_A_Contract.aspx' }],
  },
  {
    ...DATES, slug: 'stucco-painting-cost-los-angeles', service: 'stucco-painting', photo: 'spanish-dusk',
    title: 'Stucco Painting Cost in Los Angeles: 6 Price Factors',
    description: 'Six things that move the price of painting a stucco house in Los Angeles, and the questions that show whether a bid is complete.',
    h1: 'What Does It Cost to Paint a Stucco House in Los Angeles?',
    intro: [
      'Painting stucco takes more paint and more washing than painting smooth siding, so price follows texture, cracks and access more than floor area. A rough lace finish can use far more paint than a smooth wall of the same size.',
      'These are the six things we look at before writing a number for a stucco house.',
    ],
    sections: [
      { title: '1. How Rough The Texture Is', body: ['Run your hand over the wall. Deep texture has more surface, so it drinks more paint and needs a thick-nap roller worked in several directions. Smooth plaster is faster to coat and less forgiving of bad patching.'] },
      { title: '2. Whether It Is Chalky', body: ['Wipe the wall with a dark cloth. If it comes away white, the old coating is breaking down. The wall then needs a harder wash and a masonry primer or sealer, which adds a full coat over the house.', 'If the walls only look gray and nothing rubs off, they may need a wash more than paint. WashPro SFV does low pressure [house washing in Los Angeles](https://www.washprosfv.com/services/house-washing/) and Ventura County, stucco included.'] },
      { title: '3. The Cracks', body: ['A few thin cracks are ordinary. Dozens of them, or wide ones at window corners, take a day or more of routing, filling and re-texturing. Hollow or loose stucco is a plaster repair and should be priced apart from paint.'] },
      { title: '4. What Is Around The House', body: ['Cactus against the wall, a narrow side yard, a steep slope or a pool below the bedroom windows all change how we set ladders. A flat lot with space on every side is the easy case.'] },
      { title: '5. Everything That Is Not Stucco', body: ['Eaves, fascia, window trim, gates, garage doors and iron can take as long as the walls. Look for these on the estimate by name. They are where cheap bids leave holes.'] },
      { title: '6. The Coating You Choose', body: ['Standard acrylic suits most walls. Elastomeric is thicker, bridges fine cracks and costs more to buy and apply. It also holds moisture in a wall that is already damp, so ask why it is being recommended before paying for it.'] },
      { title: 'Is New Stucco Different?', body: ['Yes, it needs time before paint. One major paint maker asks for at least 30 days and another for at least 60. Follow the product you are using, and plan the painting date with your plasterer.'] },
    ],
    faqs: [
      { question: 'Can you paint over stucco that was never painted?', answer: 'Yes. Raw colored stucco is porous, so it needs a primer or a product made for bare masonry. Remember that once it is painted, it needs repainting in the future.' },
      { question: 'Is spraying enough for stucco?', answer: 'Spraying followed by rolling pushes paint into the texture. Spray alone can leave pinholes on rough walls.' },
      { question: 'Does a color coat cost less than paint?', answer: 'A fresh stucco color coat, or fog coat, is a plaster trade job. It makes sense on unpainted stucco. It does not bond well over paint.' },
    ],
    sources: [
      { label: 'Sherwin-Williams data sheet', url: 'https://www.sherwin-williams.com/document/PDS/en/035777132005/' },
      { label: 'Benjamin Moore stucco guide', url: 'https://www.benjaminmoore.com/en-us/contractors/job-solutions/professional-how-to-guides/painting-stucco' },
    ],
  },
  {
    ...DATES, slug: 'wallpaper-removal-cost-los-angeles', service: 'wallpaper-removal', photo: 'gray-powder',
    title: 'Wallpaper Removal Cost in Los Angeles, Explained',
    description: 'Wallpaper removal prices in Los Angeles depend on the wall behind the paper. A simple corner test tells you what kind of job you have.',
    h1: 'What Decides the Cost of Wallpaper Removal in Los Angeles?',
    intro: [
      'The wall behind the paper decides the cost. If it was primed before the paper went up, removal is quick and repairs are light. If it was bare drywall, the paper face can tear and the wall may need a skim coat.',
      'Nobody can tell which you have from a photo of the pattern. A corner test can.',
    ],
    sections: [
      { title: 'Do This Test First', body: [
        'Find a corner behind a door or inside a closet. Lift a seam with a putty knife and pull slowly. Dry peeling in a sheet is good news. If only the top layer peels, dampen the backing with warm water, wait ten minutes and scrape gently.',
        'If brown fuzz comes away with it, stop. That is the drywall face, and pulling harder makes the repair larger.',
      ] },
      { title: 'What Pushes The Price Up', body: [
        'Several layers. Paper that has been painted over. Foil or vinyl that blocks water. High stairwells. Bathrooms with a toilet and vanity in the way. Paper glued to bare drywall is the biggest one.',
      ] },
      { title: 'What Brings It Down', body: [
        'An empty room, one layer, peelable vinyl and a wall you plan to re-paper instead of paint. New paper hides small flaws that paint would show.',
      ] },
      { title: 'Three Prices, Not One', body: [
        'Ask for removal, wall repair and painting as separate lines. Removal can be priced fairly well after a test. Repair is the uncertain part, so ask how it is charged if the wall turns out worse than expected.',
      ] },
      { title: 'Should You Do It Yourself?', body: [
        'One small room with vinyl paper is a reasonable weekend project. Think again if the house was built before 1978, since scraping may disturb lead paint, or if the paper is bonded to drywall. If you start and it goes badly, leave the rest up. A half-finished wall is still easier to save than a torn one.',
      ] },
    ],
    faqs: [
      { question: 'Can you paint over wallpaper instead?', answer: 'It is possible with an oil or shellac primer, but seams show and the next removal is much harder. We suggest it only where removal would destroy the wall.' },
      { question: 'Do I have to remove the glue?', answer: 'Yes, before paint. Leftover paste can crackle or stain under a water-based finish.' },
      { question: 'How do I know the glue is gone?', answer: 'Wet the wall and rub it with your fingers. If it feels slick, wash it again.' },
    ],
    sources: [{ label: 'EPA lead-safe renovation rules', url: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program' }],
  },
  {
    ...DATES, slug: 'garage-painting-cost-los-angeles', service: 'garage-painting', photo: 'white-garage',
    title: 'Garage Painting Cost in Los Angeles: What Counts',
    description: 'Garage painting costs in Los Angeles depend on bare drywall, stored boxes, the door and the floor. How to plan the job in a weekend or less.',
    h1: 'How Much Should You Budget to Paint a Garage in Los Angeles?',
    intro: [
      'Budget by surface. Garage walls and ceiling are one job, the big door is another, and the floor is a third with its own prep. Many owners only need the first.',
      'The surprise in most garages is that the drywall was never painted. Bare board and rough tape joints soak up the first coat, so a garage can need more material than a bedroom twice as nice.',
    ],
    sections: [
      { title: 'Walls And Ceiling', body: [
        'Check whether the drywall is finished. Fire tape alone, with the seams showing, was enough for many builders. You can paint over it as is and get a clean, bright utility room, or pay for the joints to be coated and sanded so it looks like the rest of the house.',
        'A bright white in satin is practical: it bounces light and wipes down.',
      ] },
      { title: 'The Garage Door', body: [
        'Metal doors need cleaning, light sanding and a thin even coat. Wood doors move with the weather and need their edges sealed. Read the door maker\'s advice before going dark on a sunny side, because some insulated doors should not be painted a deep color.',
      ] },
      { title: 'The Floor', body: [
        'We leave floor coatings out of a normal paint quote. Oil, moisture and hot tires all matter there, and the slab has to be ground or etched. If you want an epoxy floor, get that priced by someone who does it every week.',
      ] },
      { title: 'The Real Cost Is The Stuff', body: [
        'Moving thirty boxes, a freezer and a workbench takes longer than masking. Rent a small container for the week or pile everything in the center so the walls are clear by three feet. An empty garage may be a one-day job.',
        'If half of it is going to the dump, book the haul before the paint. Around Pasadena, Henry\'s Junk Removal does [garage clean outs](https://junkremovalpasadena.com/garage-clean-outs-in-pasadena/) and carries everything out.',
      ] },
      { title: 'If You Are Converting It', body: [
        'Turning a garage into living space needs permits and inspections, and paint is one of the last steps. Red Stag Construction builds ADUs and conversions, so ask for that conversation first and leave the color for later.',
      ] },
    ],
    faqs: [
      { question: 'Do you need primer on garage drywall?', answer: 'On bare drywall, yes. Use a drywall primer, or the seams will show dull stripes through the paint.' },
      { question: 'Can I park inside the same night?', answer: 'Leave the car out until the walls are dry to the touch and the smell is gone. If the door was painted, keep it open for as long as its label says.' },
      { question: 'What paint should I use on garage walls?', answer: 'An interior acrylic in satin or semi-gloss is enough for a dry garage. Exterior paint is not needed.' },
    ],
  },
  {
    ...DATES, slug: 'popcorn-ceiling-removal-cost-los-angeles', service: 'popcorn-ceiling-removal', photo: 'smooth-ceiling',
    title: 'Popcorn Ceiling Removal Cost in Los Angeles',
    description: 'Popcorn ceiling removal in Los Angeles starts with an asbestos survey. See what you pay for at each stage and when covering it costs less.',
    h1: 'Popcorn Ceiling Removal Cost in Los Angeles: What You Pay For',
    intro: [
      'You pay for four things: an asbestos survey, removal, smoothing and paint. The survey result matters most, because a positive test moves the removal to a specialist and changes the price more than any other factor.',
      'So the first call to make is to a testing consultant, and the first bill is usually the smallest one.',
    ],
    sections: [
      { title: 'Stage One: The Survey', body: [
        'South Coast AQMD, the air agency for Los Angeles County\'s basin, says a popcorn ceiling needs an asbestos survey before removal. Its published answers do not give a build year that lets you skip it. There is an exception for less than 100 square feet in a single-unit home, but hiring a contractor changes which exemptions apply to owners.',
        'The survey is done by a certified consultant who takes samples and sends them to a lab. Hire that person yourself so the result is independent.',
      ] },
      { title: 'Stage Two: Taking It Down', body: [
        'If asbestos is found, an abatement contractor handles it, with notices, sealed rooms and disposal. If not, the room is wrapped in plastic, the texture is softened and scraped, and the debris is bagged.',
        'Paint matters here. Texture that has been painted resists water and comes off in hard chips, which can double the scraping time.',
      ] },
      { title: 'Stage Three: Making It Smooth', body: [
        'What lies underneath was never meant to be seen. Joints are taped again, screws are set and the whole surface gets one or more thin coats of compound. Rooms with big windows need the most work.',
      ] },
      { title: 'Stage Four: Primer And Paint', body: [
        'Fresh compound needs primer. Then a flat ceiling paint goes on. If the walls need painting, do them in the same visit, since the room is already masked.',
        'We clean up our own work. If you would like the whole home detailed before you move back in, Post Construction Cleaners does [post-renovation cleaning in Los Angeles](https://postcleaners.com/services/post-construction), drywall dust included.',
      ] },
      { title: 'When Covering Makes Sense', body: [
        'New drywall can be hung over the old ceiling. It avoids most of the scraping but adds weight, lowers the ceiling slightly and leaves the old material above. If that material has asbestos, you have to disclose it when you sell, and screwing through it is still a disturbance. Get advice from the consultant before choosing this.',
      ] },
    ],
    faqs: [
      { question: 'Can I take a sample myself?', answer: 'We advise against it. A certified consultant knows how to take it safely and how many samples the rule calls for.' },
      { question: 'Does removing popcorn add value to a house?', answer: 'Buyers often ask for smooth ceilings, but no one can promise a figure. Ask your agent what sells on your street.' },
      { question: 'Can we live at home during the work?', answer: 'For a clean test and one room at a time, many people do. For asbestos work, follow the abatement contractor\'s instructions.' },
    ],
    sources: [AQMD],
  },
  {
    ...DATES, slug: 'how-to-price-a-move-out-repaint-for-landlords', service: 'rental-turnover-painting', photo: 'empty-living',
    title: 'Move-Out Repaint Pricing for Los Angeles Landlords',
    description: 'How Los Angeles landlords can scope and price a repaint between tenants, and what California lets you take from the security deposit.',
    h1: 'How Do Landlords Price a Move-Out Repaint in Los Angeles?',
    intro: [
      'Start with the condition of each room, not with a flat price for the unit. Mark every room as fine, touch-up or full repaint, count the doors, and you have a scope any painter can price the same way.',
      'Then separate the repaint you owe the property from the damage a tenant caused. California treats those differently.',
    ],
    sections: [
      { title: 'Walk It With Three Labels', body: [
        'Fine means no visible marks from six feet away in daylight. Touch-up means small scuffs, and you have the same paint in the same finish. Repaint means stains, patches, an odd color or paint more than a few years old, since touch-up will flash.',
        'Most units come out mixed: repaint the living room and hallway, touch up the bedrooms, leave the closets.',
      ] },
      { title: 'What You Can Take From The Deposit', body: [
        'A deposit can cover damage beyond ordinary wear, such as large holes or paint the tenant put up without permission. It cannot pay for scuffs and fading that come with living there. The refund or an itemized statement is due within 21 days of move-out.',
        'State law now also calls for photos of the unit after move-out and again after repairs. Take them before the painter opens a can. For a dispute, ask a lawyer or the court\'s self-help center.',
      ] },
      { title: 'Make Every Unit The Same', body: [
        'Pick one wall color, one ceiling white and one trim white for the whole building and write down brand, code and sheen. The second turnover costs less than the first because touch-ups work.',
      ] },
      { title: 'Vacancy Is Part Of The Price', body: [
        'A cheaper painter who starts nine days later may cost more than the difference in lost rent. Book when notice is given, not when the keys come back, and hold the date loosely until you have seen inside.',
      ] },
      { title: 'Order The Trades', body: [
        'Repairs, then paint, then flooring, then cleaning. Cleaners who come before painters come twice.',
      ] },
    ],
    faqs: [
      { question: 'Do I have to repaint between tenants in California?', answer: 'We know of no statewide rule that sets a repaint schedule. Local rent rules and your lease may say more, so check with your city\'s housing department.' },
      { question: 'What finish is best for a rental?', answer: 'Satin or eggshell on walls and semi-gloss on trim. Flat hides more but marks when it is scrubbed.' },
      { question: 'Can you price several units together?', answer: 'Yes. One color list and one site visit make the pricing simpler for everyone.' },
    ],
    sources: [{ label: 'California Courts, security deposits', url: 'https://selfhelp.courts.ca.gov/guide-security-deposits-california' }, { label: 'Assembly Bill 2801', url: 'https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202320240AB2801' }],
  },
];
