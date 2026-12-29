import type { LocalCopy } from '../types';
import { CENSUS } from '../cities/shared';

const AQMD = { label: 'South Coast AQMD Rule 1403 questions', url: 'https://www.aqmd.gov/docs/default-source/compliance/Asbestos-Demolition-/1403-frequently-asked-questions.pdf' };

export const LOCAL_INSIDE: LocalCopy[] = [
  {
    service: 'interior-painting', city: 'glendale', slug: 'interior-painting-glendale', name: 'Interior Painting in Glendale',
    title: 'Interior Painting Glendale, CA | Red Stag Painting',
    description: 'Interior painters in Glendale for condos, apartments and 1920s homes. Plaster, trim, closets and doors. Free estimate: (323) 922-4235.',
    h1: 'Top Rated Interior Painting in Glendale, CA',
    checks: ['Condos And Family Homes', 'Plaster And Drywall', 'Closets, Doors And Trim', 'Elevator And Hall Covered'],
    label: 'Interior Painting in Glendale, CA', lead: 'Every Room Priced On Its Own Line',
    intro: [
      'We paint interiors in Glendale, from two-room apartments to houses in the hills. Our estimate lists each room separately, so you can drop the guest room or add the hallway and see what it does to the total.',
      'Most homes in the city are in multi-unit buildings. That makes neighbors, hallways and parking part of the job.',
    ],
    photo: 'cream-living', benefitsTitle: 'Inside Glendale Homes',
    benefits: [
      { title: 'Apartments And Condos', body: ['We protect the common hallway, book the freight elevator and keep the front door closed while sanding. Tools go home with us at night.'] },
      { title: 'Rooms With Coved Ceilings', body: ['Many 1920s and 1930s homes have a curve where the wall meets the ceiling. We help you decide where the wall color stops, then strike a level line around the room.'] },
      { title: 'Big Families, Busy Kitchens', body: ['We degrease kitchen walls before painting and suggest a satin finish near the stove. Dining furniture is moved and covered, not pushed into a wet wall.'] },
    ],
    second: { photo: 'molding-living', title: 'Rooms For Company', body: [
      'Formal living and dining rooms are often the first to be painted before a holiday or a wedding. Give us the date of the event and we count back from it.',
      'Panel molding, niches and crown can be picked out in a second finish of the same color for a quiet, dressed-up look.',
    ] },
    notes: [
      { title: 'Plan For Drying, Not Only Painting', body: ['In a closed-up condo with no cross breeze, paint dries slowly. We bring fans, and we ask you to leave closet doors open for a day after they are painted.'] },
      { title: 'Rental Units', body: ['If you own in Glendale and rent it out, ask for our turnover pricing. We can skip the rooms that are fine and touch up only what shows.'] },
    ],
    workTitle: 'Interiors We Finished', work: ['white-dining', 'dark-bedroom', 'french-doors'],
    areaTitle: 'Interior Painting In Glendale', faqTitle: 'Glendale Interior Questions',
    faqs: [
      { question: 'Do you paint one room at a time?', answer: 'Yes. A single bedroom or a hallway is fine. If you plan more later, tell us, and we note the colors for next time.' },
      { question: 'What time do you start in an apartment building?', answer: 'We follow the building\'s rules first. Many managers allow work from 8 or 9 in the morning. Send us the house rules with your request.' },
      { question: 'Can you paint around built-in cabinets and tile?', answer: 'Yes. We tape and cut in by hand along tile, stone and wood. Tell us if any of those pieces are being replaced, so we paint behind them.' },
    ],
    closing: 'Ready To Paint Inside Your Glendale Home?', sources: [CENSUS],
  },
  {
    service: 'interior-painting', city: 'santa-monica', slug: 'interior-painting-santa-monica', name: 'Interior Painting in Santa Monica',
    title: 'Interior Painting Santa Monica, CA | Red Stag Painting',
    description: 'Interior painters in Santa Monica for condos, apartments and beach cottages. Low-odor paint and tidy crews. Call (323) 922-4235.',
    h1: 'Top Rated Interior Painting in Santa Monica, CA',
    checks: ['Low-Odor Paint On Request', 'Condos And Beach Cottages', 'Saturday Interior Work', 'Small Rooms Done Well'],
    label: 'Interior Painting in Santa Monica, CA', lead: 'Paint That Works With Beach Light',
    intro: [
      'We paint inside Santa Monica condos, apartments and cottages. Rooms near the ocean get soft gray mornings and gold late afternoons, and one color has to look right in both.',
      'We put a large sample on two walls and ask you to look at it at breakfast and again around sunset. It costs a day and saves a repaint.',
    ],
    photo: 'white-view', benefitsTitle: 'Interior Work Near The Beach',
    benefits: [
      { title: 'Windows Left Open', body: ['Sea air leaves a film near windows and sliders. We wash those walls before priming, or the paint may not hold well there.'] },
      { title: 'Low-Odor Products', body: ['Close neighbors and shared vents make smell a real issue. Ask for a zero VOC wall paint. We also keep solvent products to a minimum and lids closed.'] },
      { title: 'Cottage Paneling', body: ['Beadboard and tongue-and-groove walls soak up paint in the grooves. We brush those first and roll the faces, so there are no bare lines.'] },
    ],
    notes: [
      { title: 'When We Can Work', body: ['City construction hours are 8 a.m. to 6 p.m. on weekdays and 9 a.m. to 5 p.m. on Saturdays. For a small condo, a Friday and Saturday can sometimes cover it. Ask your HOA if Saturdays are allowed.'] },
      { title: 'Renters And Owners', body: ['About three quarters of homes in the city are rented. If you rent, get your landlord\'s approval for the color in writing. If you own the unit, ask us about pricing a full repaint between tenants.'] },
      { title: 'Making Eight Hundred Feet Feel Larger', body: ['Use one wall color all the way through and paint the doors to match. Fewer lines mean fewer edges for the eye to stop at.'] },
    ],
    workTitle: 'Light, Open Rooms', work: ['white-dining', 'white-bedroom', 'white-office'],
    areaTitle: 'Interior Painting In Santa Monica', faqTitle: 'Santa Monica Interior Questions',
    faqs: [
      { question: 'What is the best white for a beach condo?', answer: 'One with a little warmth, since coastal light runs cool for much of the day. Compare three on your own wall before choosing.' },
      { question: 'Is zero VOC paint really odor free?', answer: 'It smells far less, but not always of nothing. Tint and other ingredients can add some odor. Airing the room for a day or two still helps.' },
      { question: 'Can you paint while I work from home?', answer: 'Yes. We set up in one room, close the door and move on when it is finished. Tell us your call times and we save the sander for the gaps.' },
    ],
    closing: 'Ready For Brighter Rooms In Santa Monica?', sources: [CENSUS, { label: 'Santa Monica construction noise', url: 'https://www.santamonica.gov/programs/noise' }],
  },
  {
    service: 'interior-painting', city: 'sherman-oaks', slug: 'interior-painting-sherman-oaks', name: 'Interior Painting in Sherman Oaks',
    title: 'Interior Painting Sherman Oaks, CA | Red Stag Painting',
    description: 'Interior painters in Sherman Oaks. Condos updated, ranch homes opened up, stairwells and ceilings painted. Call (323) 922-4235.',
    h1: 'Top Rated Interior Painting in Sherman Oaks, CA',
    checks: ['Condo Updates', 'Ranch House Interiors', 'Stairwells And Vaults', 'Colors Kept On Record'],
    label: 'Interior Painting in Sherman Oaks, CA', lead: 'New Walls Without A New Mortgage',
    intro: [
      'We paint interiors in Sherman Oaks, usually for one of three reasons: you just moved in, you are about to sell, or you have been looking at the same tan wall since 2005.',
      'Each needs a different plan. Moving in means speed. Selling means neutral. Staying means color you love.',
    ],
    photo: 'white-dining', benefitsTitle: 'Three Kinds Of Interior Job',
    benefits: [
      { title: 'Just Bought It', body: ['Paint goes in after the old carpet comes out and before the new floor goes down. Send us your closing date, and we can look at the house during the inspection period if the seller agrees.'] },
      { title: 'About To Sell It', body: ['We talk with your agent, keep to one or two neutral colors and put the money where the photos are taken: entry, living room, kitchen and main bedroom.'] },
      { title: 'Staying Put', body: ['Take your time. We can do one room this month and another in spring, and match the trim color so it all belongs together in the end.'] },
    ],
    second: { photo: 'white-kitchen', title: 'Kitchens Open To Everything', body: [
      'In remodeled ranch homes the kitchen, dining and family rooms run together. We choose a stopping point for each color at an inside corner or a beam, so nothing ends in the middle of a wall.',
      'If the cabinets need paint as well, do them before the walls.',
    ] },
    notes: [
      { title: 'Two-Story Townhomes', body: ['The stairwell is the hardest wall in a townhome and the one everybody touches. We use a washable finish there, and we ask you to sleep upstairs or down for the night it is wet.'] },
      { title: 'Texture', body: ['Orange peel is the common wall texture in Valley homes from the 1970s on. Patches have to be sprayed to match and then painted, or they show as flat coins in the afternoon sun.'] },
    ],
    workTitle: 'Rooms Our Team Finished', work: ['charcoal-wall', 'green-room', 'black-stairs'],
    areaTitle: 'Interior Painting In Sherman Oaks', faqTitle: 'Sherman Oaks Interior Questions',
    faqs: [
      { question: 'What should I paint before selling my house?', answer: 'The entry, main living area and any room with a strong color. Then the front door. Ask your agent before painting bedrooms nobody will photograph.' },
      { question: 'Should new floors go in before or after painting?', answer: 'Paint first, except for the final touch-up on baseboards after the floor is in. It is easier to protect an old floor than a new one.' },
      { question: 'Can you match the texture on a repaired wall?', answer: 'Yes. We spray a test on cardboard, compare it with your wall in side light and adjust until it blends.' },
    ],
    closing: 'Ready To Paint Inside In Sherman Oaks?',
  },
  {
    service: 'interior-painting', city: 'encino', slug: 'interior-painting-encino', name: 'Interior Painting in Encino',
    title: 'Interior Painting Encino, CA | Red Stag Painting',
    description: 'Interior painters in Encino for large homes: high foyers, crown, doors and whole-house color plans in phases. Call (323) 922-4235.',
    h1: 'Top Rated Interior Painting in Encino, CA',
    checks: ['High Foyers And Vaults', 'Whole-House Color Plans', 'Crown, Doors And Built-Ins', 'One Wing At A Time'],
    label: 'Interior Painting in Encino, CA', lead: 'Forty Doors Is A Project Of Its Own',
    intro: [
      'We paint interiors in Encino, where homes run larger than most of the Valley. In a big house the walls are quick. The doors, casings, crown and closets are where the days go.',
      'We count every door and window at the estimate. It is the honest way to price a large interior, and it lets you decide which trim can wait.',
    ],
    photo: 'molding-living', benefitsTitle: 'Large Interiors, Kept Under Control',
    benefits: [
      { title: 'A Color Plan On One Page', body: ['We list each room with its wall, ceiling and trim color, finish and number of coats. You approve it, the crew works from it and you keep a copy.'] },
      { title: 'High Walls', body: ['For foyers and vaulted rooms we bring a rolling platform or scaffold, and protect stone and wood floors with rigid board beneath the wheels.'] },
      { title: 'Living There Meanwhile', body: ['We keep one route clear from the bedrooms to the kitchen, shut off the vents in the area being sanded, and finish each wing before starting another.'] },
    ],
    notes: [
      { title: 'Dark Wood To Light', body: ['Libraries and bars from the 1980s often have dark stained paneling. It can be painted after cleaning, sanding and a stain-blocking primer. Do the trim test in the least visible corner first.'] },
      { title: 'Gated Streets And Condos', body: ['Many Encino communities want a contractor list at the gate and proof of insurance on file. Send us the contact at your association, and we deal with the paperwork before the start date.'] },
      { title: 'Lighting Makes Or Breaks It', body: ['Recessed cans close to a wall throw long shadows from every bump. If yours are like that, ask for extra skim coating on those walls and a flat finish.'] },
    ],
    workTitle: 'Larger Rooms By Our Team', work: ['beam-living', 'navy-bar', 'white-view'],
    areaTitle: 'Interior Painting In Encino', faqTitle: 'Encino Interior Questions',
    faqs: [
      { question: 'How long does a full interior repaint take in a large home?', answer: 'Often two to four weeks when ceilings, trim and doors are included. The room list on the estimate shows the order and planned days.' },
      { question: 'Do we have to empty the house?', answer: 'No. We need small things packed and shelves cleared in the rooms being painted. We move and cover large furniture.' },
      { question: 'Can you paint just the trim and doors?', answer: 'Yes. It is a common request where walls are fine but the trim has yellowed. We match or change the white throughout.' },
    ],
    closing: 'Ready For A Whole-House Plan?',
  },
  {
    service: 'popcorn-ceiling-removal', city: 'glendale', slug: 'popcorn-ceiling-removal-glendale', name: 'Popcorn Ceiling Removal in Glendale',
    title: 'Popcorn Ceiling Removal Glendale, CA | Red Stag',
    description: 'Popcorn ceiling removal in Glendale condos and homes. Survey first, then smoothing and paint. HOA paperwork help. Call (323) 922-4235.',
    h1: 'Top Rated Popcorn Ceiling Removal in Glendale, CA',
    checks: ['Asbestos Survey Comes First', 'Condo Board Paperwork', 'Smooth Ceilings, Then Paint', 'Hallways Kept Clean'],
    label: 'Popcorn Ceiling Removal in Glendale, CA', lead: 'In A Condo, The Paperwork Is Step One',
    intro: [
      'We turn popcorn ceilings into smooth, painted ones in Glendale homes. About a third of the city\'s homes are owner occupied and most buildings are multi-unit, so many of these jobs happen in a condo with a board to satisfy.',
      'The steps are the same everywhere: a survey by a certified asbestos consultant, a decision based on the result, removal, smoothing, primer and paint.',
    ],
    photo: 'white-view', benefitsTitle: 'How It Goes In A Glendale Condo',
    benefits: [
      { title: 'The Survey', body: ['South Coast AQMD requires an asbestos survey before popcorn ceilings are scraped by a hired contractor, and it gives no build year that skips it. Keep the report. Your board and your future buyer may ask for it.'] },
      { title: 'If It Is Positive', body: ['A contractor registered for asbestos work removes it under the agency\'s rules. We come in after clearance to repair, smooth and paint.'] },
      { title: 'If It Is Clear', body: ['We seal the room, take the texture down, fill the joints and sand. The ceiling is primed and checked under a low light before the finish coat.'] },
    ],
    second: { photo: 'smooth-ceiling', title: 'What Smooth Really Means', body: [
      'A ceiling seen by a wide window needs more skim coating than one in a hallway. We ask which rooms matter most to you and put the effort there.',
      'Flat ceiling paint is kinder to small flaws than eggshell.',
    ] },
    notes: [
      { title: 'Questions To Ask Your Association', body: ['Is there an earlier asbestos report for the building? What are the work hours? Who has to be notified? Where can debris be loaded? The answers can save a week.'] },
      { title: 'Concrete Ceilings', body: ['In some mid-rise buildings the texture was sprayed straight onto concrete. It scrapes differently and the slab may have rough seams. We look at an open closet ceiling to find out.'] },
    ],
    workTitle: 'Homes With Smooth Ceilings', work: ['white-office', 'french-doors', 'white-bedroom'],
    areaTitle: 'Popcorn Ceiling Removal In Glendale', faqTitle: 'Glendale Popcorn Ceiling Questions',
    faqs: [
      { question: 'Can my HOA stop me from removing a popcorn ceiling?', answer: 'It can set conditions, such as testing, insurance, hours and sound rules. Read your CC&Rs and get written approval before booking.' },
      { question: 'How many days does it take?', answer: 'For a small condo, plan on several days after the survey is back, since compound has to dry between coats. Testing time comes on top.' },
      { question: 'Should I scrape a small spot to check?', answer: 'No. Leave the texture alone until a certified consultant has taken the sample.' },
    ],
    closing: 'Ready To Plan Your Ceiling?', sources: [AQMD, CENSUS],
  },
  {
    service: 'popcorn-ceiling-removal', city: 'pasadena', slug: 'popcorn-ceiling-removal-pasadena', name: 'Popcorn Ceiling Removal in Pasadena',
    title: 'Popcorn Ceiling Removal Pasadena, CA | Red Stag',
    description: 'Popcorn ceiling removal in Pasadena houses and condos. Texture over old plaster, asbestos survey, repair, paint. Call (323) 922-4235.',
    h1: 'Top Rated Popcorn Ceiling Removal in Pasadena, CA',
    checks: ['Texture Over Old Plaster', 'Survey Before Any Scraping', 'Crown And Coves Protected', 'Plaster Repair And Paint'],
    label: 'Popcorn Ceiling Removal in Pasadena, CA', lead: 'There May Be A Lovely Ceiling Under There',
    intro: [
      'We remove popcorn texture in Pasadena and finish the ceiling underneath. In older houses the spray was often added in the 1960s or 1970s to hide cracks in the original plaster.',
      'That means two questions at once: what is in the texture, and what is the plaster like beneath it. The first is answered by a lab. The second we look at together once a small area is cleared.',
    ],
    photo: 'white-view', benefitsTitle: 'What Is Different In An Older House',
    benefits: [
      { title: 'Plaster, Not Drywall', body: ['Plaster can stand moisture, so clear-tested texture can soften well. Loose plaster has to be re-secured before we smooth it, and hairline cracks get tape as well as filler.'] },
      { title: 'Coved And Beamed Rooms', body: ['We protect picture rail, crown and stained beams with film and tape, and bring the smooth finish right into the curve of the cove.'] },
      { title: 'Lead As Well As Asbestos', body: ['In a home from before 1978, the paint under or over the texture may contain lead. Ask the consultant to test for both on the same visit.'] },
    ],
    notes: [
      { title: 'The Rule On Testing', body: ['The regional air agency, South Coast AQMD, wants an asbestos survey before a hired contractor scrapes a popcorn ceiling. There is a small exception for under 100 square feet in a single-unit home, and we go over whether it fits your job before relying on it.'] },
      { title: 'Repair Or Cover', body: ['If the plaster is badly cracked, a layer of new drywall may be the better value. It hides old damage and gives a flat start, though it can crowd original crown molding. We price both when it is close.'] },
      { title: 'Interior Work And City Review', body: ['Pasadena\'s historic review deals with exteriors in most cases. If your home has a Mills Act contract or a protected interior, check with the planning office before changing ceilings.'] },
    ],
    workTitle: 'Rooms With Clean Ceilings', work: ['white-dining', 'cream-living', 'white-office'],
    areaTitle: 'Popcorn Ceiling Removal In Pasadena', faqTitle: 'Pasadena Popcorn Ceiling Questions',
    faqs: [
      { question: 'My house was built in 1925. Can the popcorn still have asbestos?', answer: 'Yes, because the texture was probably added decades after the house was built. Only a lab test can tell.' },
      { question: 'What happens to the cracks under the texture?', answer: 'They are opened slightly, filled, taped where needed and skimmed. Old houses move, so a fine line may come back in time.' },
      { question: 'Can original plaster be saved?', answer: 'Often. We tap across the ceiling and listen for hollow areas. If most of it is firm, repair makes sense.' },
    ],
    closing: 'Ready To See What Is Under The Popcorn?', sources: [AQMD],
  },
];
