import { BlogCategory, BlogPost, BlogTag } from '../models';

/*
 * Blog content: the 4 original Livora posts were replaced on 2026-12-07 with original Humble Home
 * content matching their titles, at Sameer's instruction. All placeholder text was removed.
 * No prices, lead times, project names, client names or reviews are invented in these posts.
 */

export const BLOG_CATEGORIES: BlogCategory[] = [{ slug: 'uncategorized', name: 'Uncategorized' }];

export const BLOG_TAGS: BlogTag[] = [
  { slug: 'luxury', name: 'Luxury' },
  { slug: 'performance', name: 'Performance' },
  { slug: 'quality', name: 'Quality' },
];

/**
 * Newest first, in the order of the original blog page. All posts are dated June 22, 2026, so BlogService keeps this
 * order for equal dates — except the first five entries below, new original Humble Home posts dated 2026-12-07
 * ("Custom Sofa in Dubai"), 2026-12-08 ("Made-to-Measure Curtains in Dubai"), 2026-12-11
 * ("Custom Furniture for Hotels in Dubai"), 2026-12-12 ("Custom Marble Furniture in Dubai") and 2026-12-13
 * ("Custom Dining Tables in Dubai"), 2026-12-14 ("Furnishing a Whole Villa in Dubai") and 2026-12-15 ("Custom Majlis Seating in Dubai") and 2026-12-16 ("Custom Beds in Dubai") and 2026-12-17 ("Custom Coffee Tables in Dubai") and 2026-12-18 ("Custom Dining Chairs in Dubai") and 2026-12-19 ("Blackout Curtains in Dubai") and 2026-12-20 ("Custom Console Tables in Dubai") and 2026-12-21 ("Custom Armchairs in Dubai") and 2026-12-23 ("Custom L-Shaped Sofas in Dubai"),
 * written for Humble Home's own services. They are not part of the
 * original Livora set.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "custom-l-shaped-sofa-dubai",
    title: "Custom L-Shaped Sofas in Dubai: How to Plan a Corner Sofa That Fits Your Room",
    excerpt:
      "Custom L-shaped sofas in Dubai, made to measure for your corner: choose the left or right chaise, seat depth, fabric and length of each side so the sofa fits the room and the door. Free consultation at Humble Home, Dragon Mart 2.",
    image: "assets/images/hh-1-15-600x600.jpg",
    date: '2026-12-23',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: "An L-shaped sofa is the hardest sofa to buy ready-made: the long side is too long, the short side blocks the balcony door, or the chaise is on the wrong side for your TV." },
      { type: 'paragraph', text: "Humble Home makes custom L-shaped sofas in Dubai — corner sofas made to measure for your room, made by our own team and delivered and installed in your home. The length of each side, the chaise side, the seat depth and the fabric are chosen with you, not picked from a shelf." },
      { type: 'heading', text: "Left chaise or right chaise?" },
      { type: 'paragraph', text: "This is the first decision, and the one people get wrong in a shop. Sit facing the TV: the chaise should not block a door, walkway or window light. In an open-plan apartment, the return can also divide living from dining. We check this at the site visit, doors open, before anything is made." },
      { type: 'heading', text: "Measure both sides, not just the wall" },
      {
        type: 'list',
        items: [
          "Long side — the main seating run, usually against the longest wall.",
          "Return side — the chaise or second run; keep it clear of doors and curtains.",
          "Seat depth — deep seats lounge well, like the cream corner sofa in the photo above, but a shorter person needs a shallower seat or back cushions so their feet rest flat.",
          "Walking space — leave a clear path around the sofa; filling every centimetre makes the room feel smaller.",
          "Door and lift — a large corner piece must come in sections that fit the lift and the corridor. This is checked before production, not on delivery day.",
        ],
      },
      { type: 'heading', text: "Choose the shape" },
      {
        type: 'list',
        items: [
          "Chaise-end L — one long run with a stretched-out seat at one end; the classic apartment layout.",
          "Corner sectional — seating along both sides of the corner, for families who all sit together.",
          "Modular L — separate pieces that can be moved or added to later, good if you may change homes.",
          "Low, deep lounge L — low back and deep cushions for a calm, modern room; add cushions for back support.",
          "Majlis-style corner run — long seating along two walls for a majlis room, planned to the wall lengths.",
        ],
      },
      { type: 'heading', text: "Choose the fabric" },
      {
        type: 'list',
        items: [
          "Woven fabric — calm and everyday, the cream look in the photo; choose a shade that works in your daylight.",
          "Boucle — textured and warm, hides everyday marks well.",
          "Velvet — rich colour and a formal feel for a villa living room.",
          "Leather — easy to wipe for daily family use, warmer in colour over time.",
        ],
      },
      { type: 'paragraph', text: "Think about who sits there daily. Bring a photo of your rug, curtains and floor so the colour sits with them." },
      { type: 'heading', text: "Comfort details people forget" },
      { type: 'paragraph', text: "The corner seat is the one everyone fights for, so it should be a real seat, not a hard join. A firm seat keeps its shape and is easier to stand from; a soft seat needs good foam so it does not sag. Plan a small side table at the open end for a book or cup." },
      { type: 'heading', text: "How it works at Humble Home" },
      {
        type: 'list',
        items: [
          "Consultation — the room, who sits on the sofa, and the look you want.",
          "Site visit and measurement — both walls, doors, balcony, TV position, lift and corridor access.",
          "Design and selection — chaise side, seat depth, fabric, cushion firmness and leg finish.",
          "Quotation and approval — production starts only after you approve it.",
          "Production — frame, foam and upholstery made to your measurements, in sections that fit your lift.",
          "Delivery and installation — placed, joined and checked in position.",
          "Final handover — checked with you, care explained.",
        ],
      },
      { type: 'paragraph', text: "Final price depends on the size of each side, the shape and the fabric, so it is confirmed by written quotation after measurement." },
      { type: 'heading', text: "Visit Humble Home" },
      { type: 'paragraph', text: "Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Sunday–Thursday 10:00–22:00, Friday–Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free." },
      { type: 'heading', text: "Frequently asked questions" },
      { type: 'heading', text: "Does Humble Home make custom L-shaped sofas in Dubai?" },
      { type: 'paragraph', text: "Yes — made-to-measure L-shaped and corner sofas for apartments, villas and majlis rooms, measured, made, delivered and installed by our own team." },
      { type: 'heading', text: "How do I know if I need a left or right chaise?" },
      { type: 'paragraph', text: "Face your TV: the chaise goes on the side that does not block a door, walkway or window light. We check this with you at the site visit, with the doors open, before the sofa is made." },
      { type: 'heading', text: "Can a large corner sofa fit in my apartment lift?" },
      { type: 'paragraph', text: "It is made in sections sized to your lift and corridor, measured at the site visit and joined in position." },
      { type: 'heading', text: "What fabric is best for a family corner sofa?" },
      { type: 'paragraph', text: "A woven fabric or boucle hides everyday marks well; leather wipes clean. Choose by who sits there daily and the colours already in the room." },
      { type: 'heading', text: "Can the sofa match my curtains and rug?" },
      { type: 'paragraph', text: "Yes. Bring a photo of the rug, curtains and floor, and we choose a fabric that sits with them. Curtains for the same room can be planned at the same time." },
      { type: 'heading', text: "How much does a custom L-shaped sofa cost in Dubai?" },
      { type: 'paragraph', text: "It depends on the length of each side, the shape and the fabric, so the final price is confirmed by written quotation after a free consultation and measurement." },
    ],
  },
  {
    slug: "custom-armchairs-dubai",
    title: "Custom Armchairs in Dubai: How to Choose the Right Size, Fabric and Shape for Your Room",
    excerpt:
      "Custom armchairs in Dubai, made to measure for your living room, bedroom or reading corner: choose the width, seat depth, fabric and shape so the chair fits you and the room. Free consultation at Humble Home, Dragon Mart 2.",
    image: "assets/images/hh-3-10-600x600.jpg",
    date: '2026-12-21',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: "A good armchair is the seat everyone wants: one person, one corner, a book or coffee. The problem with a shop armchair is size — too wide and it eats the room, too deep and your feet do not touch the floor." },
      { type: 'paragraph', text: "Humble Home makes custom armchairs in Dubai — accent chairs and lounge chairs made to measure for your room and your body, made by our own team and delivered and installed in your home. Width, seat depth, back height and fabric are chosen with you, not picked from a shelf." },
      { type: 'heading', text: "Where an armchair works" },
      {
        type: 'list',
        items: [
          "Living room — one or two chairs facing or angled to the sofa, to close the seating circle.",
          "Reading corner — by a window or lamp, with a small side table for a book and coffee.",
          "Bedroom — a soft chair by the window or dressing area, instead of clothes on a bench.",
          "Entry or majlis — a single statement chair that sets the colour of the room.",
          "Hotel and office lounges — matching pairs or sets, sized to the lobby layout.",
        ],
      },
      { type: 'heading', text: "Get the size right first" },
      { type: 'paragraph', text: "Measure the space, then think about the person. Seat depth decides comfort more than width: a deep lounge seat relaxes, but a shorter person needs a shallower seat or a back cushion so their feet rest flat. Back height changes the look — low and rounded for a modern room, higher for reading. Leave walking space, and check door and lift size before ordering a wide piece." },
      { type: 'heading', text: "Choose the shape" },
      {
        type: 'list',
        items: [
          "Rounded boucle lounge chair — soft, sculptural, like the rust chair in the photo above; good as the one colour piece in a neutral room.",
          "Classic armchair with arms — straight or rolled arms, easier to get in and out of, good for older parents.",
          "Curved accent chair — a wrap-around back that feels private, good for a reading corner.",
          "Wing or high-back chair — head and shoulder support, a formal look for a study or bedroom.",
          "Pair of matching chairs — calmer and more formal than one statement piece; plan the rug and side table with them.",
        ],
      },
      { type: 'heading', text: "Choose the fabric" },
      {
        type: 'list',
        items: [
          "Boucle — textured and warm, hides everyday marks well, the current look for lounge chairs.",
          "Velvet — rich colour and a formal feel; choose a shade that works in daylight, not only under showroom light.",
          "Linen and woven fabric — light and calm, good with sheers and pale sofas.",
          "Leather — easy to wipe and ages well, warmer in colour over time.",
        ],
      },
      { type: 'paragraph', text: "Think about who sits there: a daily family chair needs a fabric that cleans easily; a bedroom chair can be softer and paler. Bring a photo of your sofa, rug and curtains so the colour sits with them." },
      { type: 'heading', text: "Comfort details people forget" },
      { type: 'paragraph', text: "Sit in the shape before you commit — back angle, arm height and cushion firmness are felt, not seen in a photo. A firm seat keeps its shape and is easier to stand from; a soft seat can sag if the foam is poor. A lumbar cushion helps on a deep seat." },
      { type: 'heading', text: "How it works at Humble Home" },
      {
        type: 'list',
        items: [
          "Consultation — the room, who sits in the chair, and the look you want.",
          "Site visit and measurement — space, door and lift access, sofa and rug sizes.",
          "Design and selection — shape, fabric, cushion firmness and leg or base finish.",
          "Quotation and approval — production starts only after you approve it.",
          "Production — frame, foam and upholstery made to your measurements.",
          "Delivery and installation — placed and checked in position.",
          "Final handover — checked with you, care explained.",
        ],
      },
      { type: 'paragraph', text: "Final price depends on the size, shape and fabric, so it is confirmed by written quotation after measurement." },
      { type: 'heading', text: "Visit Humble Home" },
      { type: 'paragraph', text: "Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Sunday–Thursday 10:00–22:00, Friday–Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free." },
      { type: 'heading', text: "Frequently asked questions" },
      { type: 'heading', text: "Does Humble Home make custom armchairs in Dubai?" },
      { type: 'paragraph', text: "Yes — made-to-measure armchairs and lounge chairs for living rooms, bedrooms, reading corners and majlis rooms, measured, made, delivered and installed by our own team." },
      { type: 'heading', text: "What size armchair suits a small living room?" },
      { type: 'paragraph', text: "Keep the width and depth in proportion to the sofa and leave clear walking space. A rounded or armless lounge shape looks lighter in a small room. We measure the space, door and lift at the site visit and size the chair to fit." },
      { type: 'heading', text: "Boucle, velvet or leather — which fabric is best for an armchair?" },
      { type: 'paragraph', text: "Boucle is warm, textured and hides marks well. Velvet gives rich colour. Leather wipes clean for daily family use. Choose by who sits there and the room colours." },
      { type: 'heading', text: "Can you make a pair of matching armchairs?" },
      { type: 'paragraph', text: "Yes. Matching pairs, or a chair with ottoman or side table, can be planned together. Curtains for the same room can be planned at the same time." },
      { type: 'heading', text: "Can the chair match my existing sofa?" },
      { type: 'paragraph', text: "It can sit with it without copying it. Bring a photo of the sofa, rug and curtains, and we choose a fabric that is a step darker, lighter or warmer, so the chair looks planned rather than matched by accident." },
      { type: 'heading', text: "How much does a custom armchair cost in Dubai?" },
      { type: 'paragraph', text: "It depends on the size, shape, fabric and cushion, so the final price is confirmed by written quotation after a free consultation and measurement." },
    ],
  },
  {
    slug: "custom-console-tables-dubai",
    title: "Custom Console Tables in Dubai: How to Choose the Right Size, Stone and Shape for Your Entryway",
    excerpt:
      "Custom console tables in Dubai, made to measure for your entryway, hallway or living room: choose the length, depth, stone and base so the piece fits the wall and the walkway. Free consultation at Humble Home, Dragon Mart 2.",
    image: "assets/images/hh-1-19-600x600.jpg",
    date: '2026-12-20',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: "The entryway is the first thing guests see, and in many Dubai homes it is a blank wall with keys and shoes on the floor. A console table fixes that: a slim table against the wall that holds a mirror, a lamp, a vase and the small things you drop when you come in." },
      { type: 'paragraph', text: "Humble Home makes custom console tables in Dubai — marble, travertine and wood — measured for your wall, made by our own team and delivered and installed in your home. Made to measure, its length, depth and height fit your entry, not a shop size." },
      { type: 'heading', text: "Where a console table works" },
      {
        type: 'list',
        items: [
          "Entryway — under a mirror, for keys, mail and a first impression.",
          "Hallway — a slim piece that dresses a long wall without blocking the walk.",
          "Behind a sofa — lamps and books at sofa-back height, in an open-plan living room.",
          "Living or dining room — against a feature wall, under art, for serving or display.",
          "Bedroom — a narrow dressing-style console where a full vanity is too big.",
        ],
      },
      { type: 'heading', text: "Get the size right first" },
      { type: 'paragraph', text: "Measure the wall, then leave breathing room at both ends — a console that runs edge to edge looks squeezed. Depth is the measurement people get wrong: in a narrow entry, a deep table steals walking space and gets knocked by bags and doors. Made to measure means the depth can stay slim while the length still fills the wall." },
      { type: 'paragraph', text: "Height should sit just below the mirror or art above it, and behind a sofa it should match the sofa back. Tell us what will live on top — lamp, vase, tray, books — and the size follows from that." },
      { type: 'heading', text: "Choose the stone or wood" },
      {
        type: 'list',
        items: [
          "Marble — white with grey or gold veining for a bright, formal entry; every slab is different, so you choose your stone.",
          "Travertine — warm, matte and calm, good with wood floors and neutral walls.",
          "Marble top with a wood frame — stone where you see and touch it, warm oak below, with a drawer if you want hidden storage.",
          "Solid wood — softer and warmer, easy to match with existing furniture.",
        ],
      },
      { type: 'paragraph', text: "Stone does not wobble and handles keys and bottles better than thin veneer. Wipe spills quickly and use a tray under bottles, because acid can mark natural stone." },
      { type: 'heading', text: "Choose the base" },
      {
        type: 'list',
        items: [
          "Slab legs — two solid stone panels, like the console in the photo above; sculptural and very steady.",
          "Pedestal or block base — one strong form, good for a statement entry.",
          "Slim metal or wood legs — lighter look, easier to clean under, good for small apartments.",
          "Drawer console — one or two drawers for keys, chargers and mail, so the top stays clean.",
        ],
      },
      { type: 'paragraph', text: "Check the floor too: a heavy stone console needs a level floor, and felt pads protect wood and marble flooring when the piece is placed." },
      { type: 'heading', text: "Style it simply" },
      { type: 'paragraph', text: "A mirror above, one lamp or vase for height, a tray for keys, and empty space — a console looks expensive when it is not crowded. In a dark entry, pale stone and a mirror bounce light back." },
      { type: 'heading', text: "How it works at Humble Home" },
      {
        type: 'list',
        items: [
          "Consultation — the wall, the look and what the console must hold.",
          "Site visit and measurement — wall length, walkway depth, door swing and floor level.",
          "Design and selection — stone or wood, base shape, drawer or open, edge finish.",
          "Quotation and approval — production starts only after you approve it.",
          "Production — cut and finished to your measurements.",
          "Delivery and installation — placed, levelled and checked in position.",
          "Final handover — checked with you, care explained.",
        ],
      },
      { type: 'paragraph', text: "Final price depends on the size, stone and base, so it is confirmed by written quotation after measurement." },
      { type: 'heading', text: "Visit Humble Home" },
      { type: 'paragraph', text: "Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Sunday–Thursday 10:00–22:00, Friday–Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free." },
      { type: 'heading', text: "Frequently asked questions" },
      { type: 'heading', text: "Does Humble Home make custom console tables in Dubai?" },
      { type: 'paragraph', text: "Yes — made-to-measure console tables in marble, travertine and wood for entryways, hallways, living rooms and behind sofas, measured, made, delivered and installed by our own team." },
      { type: 'heading', text: "What size console table suits a narrow entryway?" },
      { type: 'paragraph', text: "Keep the depth slim so the walkway stays clear, and use length to fill the wall instead. We measure the wall, door swing and walkway at the site visit and size the piece to that space." },
      { type: 'heading', text: "Marble or travertine — which is better for a console?" },
      { type: 'paragraph', text: "Marble gives a brighter, more formal look with visible veining; travertine is warmer and more matte. Both are natural stone and both need spills wiped quickly. Choose by the colours already in your entry." },
      { type: 'heading', text: "Can a console table have a drawer?" },
      { type: 'paragraph', text: "Yes. A wood-frame console can include one or two drawers for keys and mail, and a stone top can sit on that frame, so you get storage and a stone surface together." },
      { type: 'heading', text: "Can you match the console to my other furniture?" },
      { type: 'paragraph', text: "Yes — bring a photo of the room or the marble and wood you already have, and we select stone and finishes to sit with them. Curtains and other furniture for the same space can be planned together." },
      { type: 'heading', text: "How much does a custom console table cost in Dubai?" },
      { type: 'paragraph', text: "It depends on the length, depth, stone and base, so the final price is confirmed by written quotation after a free consultation and measurement." },
    ],
  },
  {
    slug: 'blackout-curtains-dubai',
    title: 'Blackout Curtains in Dubai: How to Make a Bedroom Dark, Cool and Quiet',
    excerpt:
      'Blackout curtains in Dubai, made to measure for bedrooms and media rooms: choose the lining, heading, track position and sheer layer so light does not leak at the edges. Free consultation at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-1-13-600x600.jpg',
    date: '2026-12-19',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: "Dubai light is strong and starts early. A bedroom facing the sunrise, a nursery, or a media room needs the light stopped, not just softened. Blackout curtains in Dubai do that when the cloth blocks the light and the fitting stops it leaking around the edges." },
      { type: 'paragraph', text: "Humble Home makes made-to-measure blackout curtains in Dubai — sheer, blackout, wave and pleated — measured, sewn and installed by our own team, with bedroom furniture and marble planned in the same room if you want it." },
      { type: 'heading', text: "How a curtain becomes blackout" },
      { type: 'paragraph', text: "There are two ways. A blackout lining is sewn behind the face fabric you choose, so the room side can be any colour or texture while the lining does the darkening. Or the face fabric itself is a dense, room-darkening cloth, like a heavy velvet or a thick woven drape." },
      { type: 'paragraph', text: "A lining is usually the safer bedroom choice, because you are not forced into a dark colour to get a dark room. A pale taupe drape with a blackout lining looks calm in the day and still closes the room down at night. Hold fabric and lining together against your own window before deciding." },
      { type: 'heading', text: "The fitting decides how dark the room gets" },
      { type: 'paragraph', text: "Most light escapes around the cloth: at the top, sides, centre and hem. Ready-made curtains often fail here — too narrow, too short, hung too low. Made-to-measure blackout curtains fix the edges:" },
      {
        type: 'list',
        items: [
          "Track high — close to the ceiling, so light cannot spill over the top.",
          "Track wide — running past the window frame on both sides, so the closed curtain covers the wall edge, not just the glass.",
          "Centre overlap — the two panels cross where they meet instead of leaving a bright line.",
          "Floor length — finishing at the floor, not above the sill, so light does not run underneath.",
          "Enough fullness — fabric gathered properly across the track, so folds stay closed instead of pulling flat and thin.",
        ],
      },
      { type: 'heading', text: "Layer it: sheer for the day, blackout for the night" },
      { type: 'paragraph', text: "Most bedrooms want two layers: a white sheer for daylight and privacy, the blackout drape closing over it for sleep — the combination in the photo above, taupe bedroom drapes over a full white sheer. The sheer also takes direct sun first, so the heavier fabric fades more slowly." },
      { type: 'heading', text: "Choose the heading" },
      {
        type: 'list',
        items: [
          "Wave / ripple fold — even S-folds on a ceiling track, clean and modern, good for tall apartment windows.",
          "Pinch pleat — tailored, structured folds, good for formal bedrooms and villas.",
          "Eyelet — deep rounded folds on a rod, simpler and more casual; check the top gap, because rings can let light through above the fabric.",
        ],
      },
      { type: 'paragraph', text: "For the darkest room, a ceiling track with wave or pleated heading usually beats a rod, because the fabric starts higher and closer to the wall." },
      { type: 'heading', text: "Blackout is also about heat and quiet" },
      { type: 'paragraph', text: "A lined, heavy curtain also holds back sun heat at the glass, so the room stays cooler, and softens street noise a little. On a west-facing bedroom the difference is felt every afternoon." },
      { type: 'heading', text: "Which rooms need blackout?" },
      {
        type: 'list',
        items: [
          "Bedrooms facing sunrise or street lights, and nurseries for daytime naps.",
          "Media and cinema rooms where screen glare ruins the picture.",
          "Guest rooms where guests sleep at odd hours.",
          "Living rooms with strong afternoon sun — layered, so blackout is there when needed.",
        ],
      },
      { type: 'heading', text: "How it works at Humble Home" },
      {
        type: 'list',
        items: [
          "Consultation — the room, the light problem and the look you want.",
          "Site visit and measurement — window width, drop, track position and side clearance.",
          "Design and selection — face fabric, blackout lining, heading and sheer layer.",
          "Quotation and approval — production starts only after you approve it.",
          "Production — sewn to your measurements.",
          "Delivery and installation — track fitted, curtains hung and dressed.",
          "Final handover — checked with you, care explained.",
        ],
      },
      { type: 'paragraph', text: "Final price depends on the window size, fabric, lining, heading and track, so it is confirmed by written quotation after measurement." },
      { type: 'heading', text: "Visit Humble Home" },
      { type: 'paragraph', text: "Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Sunday–Thursday 10:00–22:00, Friday–Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free." },
      { type: 'heading', text: "Frequently asked questions" },
      { type: 'heading', text: "Does Humble Home make blackout curtains in Dubai?" },
      { type: 'paragraph', text: "Yes — made-to-measure blackout curtains for bedrooms, nurseries and media rooms, measured, sewn and installed by our own team, with a sheer layer if you want soft light in the day." },
      { type: 'heading', text: "Why is light still coming around my blackout curtains?" },
      { type: 'paragraph', text: "Usually the fitting, not the cloth. Light leaks at the top, sides, centre and hem when the track is low or narrow, the panels do not overlap, or the drop is short. A high, wide track and floor-length panels close those gaps." },
      { type: 'heading', text: "Blackout lining or blackout fabric — which is better?" },
      { type: 'paragraph', text: "A blackout lining behind your chosen face fabric gives the most freedom: any colour on the room side, darkness from the lining. A dense room-darkening fabric can work too, especially in heavier drapes. Test both against your window." },
      { type: 'heading', text: "Can blackout curtains be a light colour?" },
      { type: 'paragraph', text: "Yes. With a blackout lining, the face fabric can be pale taupe, sand or cream and the room can still go dark when the curtains are closed." },
      { type: 'heading', text: "Do blackout curtains help with heat?" },
      { type: 'paragraph', text: "Yes, a lined heavy curtain holds back sun heat at the glass and helps the room stay cooler, especially on windows with strong afternoon sun. It also softens noise a little." },
      { type: 'heading', text: "How much do blackout curtains cost in Dubai?" },
      { type: 'paragraph', text: "It depends on the window size, fabric, lining, heading and track, so the final price is confirmed by written quotation after a free consultation and measurement." },
    ],
  },
  {
    slug: 'custom-dining-chairs-dubai',
    title: 'Custom Dining Chairs in Dubai: How to Choose Comfort, Fabric and Size for Your Table',
    excerpt:
      'Custom dining chairs in Dubai, made to measure for your table and room: choose seat height, back shape, fabric and leg finish, with marble tables and curtains in the same plan. Free consultation at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-2-11.jpg',
    date: '2026-12-18',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: 'A dining table gets the attention, but the chairs decide whether people stay at it. A chair too low, too hard or too wide makes every meal shorter. Buy chairs separately and seat height, arm height and width are guesswork. Custom dining chairs in Dubai are measured against your table and room first, then upholstered in your chosen fabric and finish.' },
      { type: 'paragraph', text: 'Humble Home makes custom dining chairs in Dubai — boucle and velvet chairs for marble and stone tables, with curtains planned in the same room.' },
      { type: 'heading', text: 'Start with the table, not the chair' },
      { type: 'paragraph', text: 'Three measurements decide whether a chair works. Seat height: comfortably below the table top, with leg room under the apron. Width: enough table edge per person to eat without touching elbows, so chair count must match table length. Clearance: room behind each chair to pull it out and walk past, which matters most in apartment dining corners.' },
      { type: 'paragraph', text: 'If you own the table, measure its top height, apron height and length first. If the table is also being made, design both together so heights, widths and legs never clash.' },
      { type: 'heading', text: 'Choose the back shape for how long you sit' },
      {
        type: 'list',
        items: [
          'Curved / barrel back — wraps around you, comfortable for long dinners, looks soft with round and oval tables.',
          'High back — formal and supportive, good for long dining rooms and classic marble sets.',
          'Low back — keeps sight lines open in open-plan rooms and slides neatly under many tables.',
          'Armless — the easiest fit where space is tight, and the simplest to move in and out.',
          'With arms — relaxed for the two end chairs; check the arm height clears the table apron.',
        ],
      },
      { type: 'paragraph', text: 'Armless chairs along the sides with two armchairs at the ends is a balanced set. Sit in the shape before committing — back angle and seat depth are felt, not seen in a photo.' },
      { type: 'heading', text: 'Choose the fabric: boucle, velvet or woven' },
      { type: 'paragraph', text: 'Cream boucle is soft and calm next to marble. Velvet, such as rose or deep green, is richer with gold or dark legs. A tight woven fabric is most forgiving for daily family use and hides marks better than plain pale cloth.' },
      { type: 'paragraph', text: 'For children and daily meals, choose a mid-tone woven fabric. For a formal guest dining room, boucle and velvet give the finish. See samples in your own light, next to the table stone and curtains, before the set is cut.' },
      { type: 'heading', text: 'Legs and frame: the part that must last' },
      { type: 'paragraph', text: 'Dining chairs take full body weight on four legs, thousands of times, so frame and joints matter more than fabric. Sit, shift your weight, and lift the chair — a well-built one feels solid. Leg finish sets the style: black sharpens cream, gold warms marble, wood softens a family room.' },
      { type: 'heading', text: 'How many chairs does your table really seat?' },
      { type: 'paragraph', text: 'Count by comfort, not squeezing. A round table suits four to six curved chairs; a long table seats six to eight with room to serve. Two extra matching chairs stored elsewhere beat a crowded set every day.' },
      { type: 'heading', text: 'Plan the dining room as one project' },
      { type: 'paragraph', text: 'Chairs, table and curtains are seen together. The same stone can run from dining table to coffee table. Curtains set the light the fabric is seen in. Choosing fabric, stone and curtain colour in one plan settles the room in one decision.' },
      { type: 'heading', text: 'How it works at Humble Home' },
      {
        type: 'list',
        items: [
          'Consultation — the table, room and look you want.',
          'Site visit and measurement — table size, chair count and walkway clearance.',
          'Design and selection — back shape, fabric, leg finish and seat height.',
          'Quotation and approval — production starts only after you approve it.',
          'Production — made to your measurements and chosen fabric.',
          'Delivery and installation — placed and checked around your table.',
          'Final handover — checked with you, fabric care explained.',
        ],
      },
      { type: 'paragraph', text: 'Final price depends on the chair design, fabric, leg finish and number of chairs, so it is confirmed by written quotation after measurement.' },
      { type: 'heading', text: 'Visit Humble Home' },
      { type: 'paragraph', text: 'Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Sunday–Thursday 10:00–22:00, Friday–Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free.' },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'Can Humble Home make custom dining chairs in Dubai?' },
      { type: 'paragraph', text: 'Yes — upholstered dining chairs made to measure for your table, in boucle, velvet and woven fabrics, with your back shape, seat height and leg finish.' },
      { type: 'heading', text: 'How do I choose the right dining chair size?' },
      { type: 'paragraph', text: 'Match seat height to table top and apron, give each person enough table edge, and leave room to pull chairs out. A site measurement settles size and count.' },
      { type: 'heading', text: 'Which fabric is best for dining chairs?' },
      { type: 'paragraph', text: 'Boucle for a soft, calm look with marble; velvet for a rich, formal set; a mid-tone woven fabric for daily family use, because it hides marks better than plain white.' },
      { type: 'heading', text: 'Can I order chairs for a table I already own?' },
      { type: 'paragraph', text: 'Yes. Measure the table top height, apron height and length, or book a free site visit and Humble Home will measure it and design chairs to fit.' },
      { type: 'heading', text: 'How many dining chairs should I buy?' },
      { type: 'paragraph', text: 'As many as the table seats comfortably — usually four to six for a round table and six to eight for a long table — with walkway clearance behind every chair.' },
      { type: 'heading', text: 'How much do custom dining chairs cost in Dubai?' },
      { type: 'paragraph', text: 'It depends on the design, fabric, leg finish and number of chairs, so the final price is confirmed by written quotation after a free measurement visit.' },
    ],
  },
  {
    slug: 'custom-coffee-tables-dubai',
    title: 'Custom Coffee Tables in Dubai: How to Choose the Right Size, Shape and Stone for Your Sofa',
    excerpt:
      'Custom coffee tables in Dubai, made to measure for your sofa and room: choose the size, shape, stone and base, with curtains in the same plan. Free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-2-01.jpg',
    date: '2026-12-17',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: 'A coffee table looks simple, but it is the piece your living room is arranged around. It sits between the sofa and the chairs, holds tea, books and the remote, and sets the distance everyone walks around. Buy one in a fixed shop size and it is often a little too high, too narrow, or too far from the sofa to reach. A custom coffee table in Dubai is made the other way round: sized to your sofa, your rug and your room first, then cut and finished to match.' },
      { type: 'paragraph', text: 'Humble Home makes custom coffee tables in Dubai — marble, onyx and stone tables, with made-to-measure curtains and bespoke sofas planned in the same room.' },
      { type: 'heading', text: 'Size it to the sofa, not the shop' },
      { type: 'paragraph', text: 'Three measurements decide whether a coffee table works. Length: about two-thirds of the sofa length looks balanced and leaves room at both ends. Height: level with the sofa seat, or a little below it, so a cup is easy to reach and the table never blocks the view across the room. Distance: close enough to reach from the seat, far enough to stretch your legs and walk past.' },
      { type: 'paragraph', text: 'In a large villa living room, a long, low table fills the centre without crowding it. In a smaller apartment, a compact round table keeps the walkway open. Measuring the room first — sofa, rug, chairs and doors — settles the size before any stone is cut.' },
      { type: 'heading', text: 'Choose the shape for how you sit' },
      {
        type: 'list',
        items: [
          'Rectangular — the classic choice for a straight sofa; the most serving surface.',
          'Round or oval — softer with curved and modular sofas, no sharp corners where people walk.',
          'Organic / free-form — a sculptural stone shape that becomes the room\'s feature.',
          'Square — suits a U-shaped or majlis arrangement, where every seat should reach the centre.',
          'Block / plinth — a solid stone form, low and heavy-looking, for a calm, minimal room.',
        ],
      },
      { type: 'paragraph', text: 'If children use the room every day, rounded corners and oval shapes are the safer, easier choice.' },
      { type: 'heading', text: 'Choose the stone: marble, onyx or travertine' },
      { type: 'paragraph', text: 'White marble with grey veining is bright and classic, and pairs with cream, beige and grey sofas. Honey-toned onyx is warmer and richer next to leather and dark wood. Travertine is softer and more matte, good for a calm, natural room. Dark stone makes a strong centre against pale upholstery.' },
      { type: 'paragraph', text: 'Marble is natural, so no two pieces vein the same way. See the actual slab before it is cut, and check the veining in daylight — the pattern you approve is the pattern that arrives. The edge matters too: a straight edge is crisp, a rounded or bevelled edge is softer to touch and to walk past.' },
      { type: 'heading', text: 'The base changes the whole look' },
      { type: 'paragraph', text: 'A solid stone block or plinth gives weight and a sculptural feel. Slim metal legs keep the room light and show more floor, which helps a smaller space. A fluted stone base adds texture without pattern. A wood plinth warms a white marble top. Choose the base with the sofa fabric and curtain colour beside it, not from a photo alone.' },
      { type: 'heading', text: 'Care: stone is easy if you act quickly' },
      { type: 'paragraph', text: 'Wipe spills straight away, especially tea, coffee and citrus, use coasters under cups and mats under hot dishes, and clean with a soft cloth and clean water. Avoid harsh or acidic cleaners on natural stone. Sealed and looked after, a marble coffee table keeps its finish for years.' },
      { type: 'heading', text: 'Plan the room as one project' },
      { type: 'paragraph', text: 'A coffee table rarely arrives alone. The same stone family can run through the dining table, console and vanities. Curtains set the light the stone is seen in — sheers soften it by day, drapes frame it at night. Planning sofa, curtains and table together settles sizes, colours and delivery order in one go.' },
      { type: 'heading', text: 'How it works at Humble Home' },
      {
        type: 'list',
        items: [
          'Consultation — the room, sofa and look you want.',
          'Site visit and measurement — sofa, rug, walkways and access.',
          'Design and selection — size, shape, stone, edge and base.',
          'Quotation and approval — production starts only after you approve it.',
          'Production — cut and finished to your measurements.',
          'Delivery and installation — placed and levelled in the room.',
          'Final handover — checked with you, stone care explained.',
        ],
      },
      { type: 'paragraph', text: 'Final price depends on the stone, size, shape and base, so it is confirmed by written quotation after measurement.' },
      { type: 'heading', text: 'Visit Humble Home' },
      { type: 'paragraph', text: 'Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Open Sunday to Thursday 10:00–22:00, Friday to Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free; book a site visit to measure your living room.' },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'Can Humble Home make a custom coffee table in Dubai?' },
      { type: 'paragraph', text: 'Yes — marble, onyx and stone coffee tables made to measure, in rectangular, round, oval, organic, square and block designs, with your stone, edge and base.' },
      { type: 'heading', text: 'What size coffee table suits my sofa?' },
      { type: 'paragraph', text: 'About two-thirds of the sofa length, level with or just below the seat height, and close enough to reach from the seat while leaving room to walk past. A site measurement settles the exact size.' },
      { type: 'heading', text: 'Which stone is best for a coffee table?' },
      { type: 'paragraph', text: 'White marble for a bright, classic room; honey onyx for warmth with leather and dark wood; travertine for a soft, matte, natural look. See the actual slab before it is cut, because veining is never repeated.' },
      { type: 'heading', text: 'Round or rectangular coffee table?' },
      { type: 'paragraph', text: 'Rectangular gives the most surface with a straight sofa. Round or oval suits curved and modular sofas and removes sharp corners where people walk.' },
      { type: 'heading', text: 'How do I look after a marble coffee table?' },
      { type: 'paragraph', text: 'Wipe spills straight away, use coasters and mats, clean with a soft cloth and clean water, and keep acidic cleaners off the stone.' },
      { type: 'heading', text: 'How much does a custom coffee table cost in Dubai?' },
      { type: 'paragraph', text: 'It depends on the stone, size, shape and base, so the final price is confirmed by written quotation after a free measurement visit.' },
    ],
  },
  {
    slug: 'custom-beds-dubai',
    title: 'Custom Beds in Dubai: How to Choose the Right Size, Headboard, Storage and Fabric',
    excerpt:
      'Custom beds in Dubai, made to measure for your room and mattress: choose the size, headboard, storage and fabric, with curtains in the same plan. Free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-1-06.jpg',
    date: '2026-12-16',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'paragraph', text: 'A bed is the largest piece of furniture in the bedroom, and the one you use longest every day. Yet most ready-made beds come in fixed sizes, with a fixed headboard and no storage. If your room is wider, narrower or taller than standard — as many Dubai bedrooms are — the bed leaves awkward gaps or takes over the room. A custom bed in Dubai is made the other way round: frame to your room and mattress, headboard to your wall, storage to what you need to put away.' },
      { type: 'paragraph', text: 'Humble Home makes custom beds in Dubai — upholstered, storage and full bedroom suites — with made-to-measure curtains in the same plan.' },
      { type: 'heading', text: 'Mattress size first, then the room' },
      { type: 'paragraph', text: 'The frame must fit your mattress exactly — no gap at the sides, no squeeze at the ends — so the first measurement is the mattress: single, queen, king or larger.' },
      { type: 'paragraph', text: 'Then measure the room: walking space on both sides and at the foot, room for bedside tables, doors and curtains opening fully. A tall, wide headboard fills a large villa bedroom wall; a slimmer frame keeps a smaller room open. Access matters too: a large bed arrives in sections, so doorways, stairs and lifts decide section size — checked at the site visit.' },
      { type: 'heading', text: 'Choose the headboard' },
      { type: 'paragraph', text: 'The headboard is what you see first, and what you lean on when you read in bed. The main styles are:' },
      {
        type: 'list',
        items: [
          'Channel headboard — vertical padded channels, clean and hotel-like.',
          'Padded panel or bubble frame — soft, rounded sections wrapping frame and head.',
          'Scalloped headboard — a curved shape, popular for children\'s and guest rooms.',
          'Tall statement headboard — higher, or wider than the bed, for high ceilings.',
        ],
      },
      { type: 'paragraph', text: 'Choose the height with the room: comfortably above the pillows, without fighting the window, curtains or wall panelling behind it. If two single beds share a room, matching headboards make it read as one design.' },
      { type: 'heading', text: 'Storage under the bed, or a clean platform?' },
      { type: 'paragraph', text: 'Under the bed is the largest unused storage space in most bedrooms. A lift-up base opens the whole platform, so duvets, suitcases and winter clothes disappear without another cabinet — ideal where storage is tight, and in children\'s rooms.' },
      { type: 'paragraph', text: 'A platform bed gives a lower, cleaner look where storage is planned elsewhere. Decide first: storage changes the base construction.' },
      { type: 'heading', text: 'Choose fabric for sleep, not just for looks' },
      { type: 'paragraph', text: 'An upholstered bed softens the room, but its fabric is touched daily. Cream, beige and soft grey feel calm and hotel-like; blush and deeper tones make the bed the colour feature. Textured fabrics hide marks better than flat, pale ones.' },
      { type: 'paragraph', text: 'Choose fabric in the bedroom\'s own light, next to curtains and bedding — the room\'s three largest surfaces, read as one design when chosen together.' },
      { type: 'heading', text: 'Curtains in the same plan' },
      { type: 'paragraph', text: 'Most bedrooms want two layers: sheers for daylight and privacy, blackout drapes for real sleep. Made-to-measure curtains follow the full window, including tall, wide openings ready-made curtains cannot cover cleanly.' },
      { type: 'paragraph', text: 'Planning bed and curtains together settles headboard height against curtain drop, colours side by side, and bedside tables sized to the room.' },
      { type: 'heading', text: 'How it works at Humble Home' },
      {
        type: 'list',
        items: [
          'Consultation — the room, size and look you want.',
          'Site visit and measurement — room, windows, doors and access.',
          'Design and selection — frame, headboard, storage or platform, fabric.',
          'Quotation and approval — production starts only after you approve it.',
          'Production — made to your measurements and finishes.',
          'Delivery and installation — assembled in the room, headboard fitted.',
          'Final handover — checked with you, fabric care explained.',
        ],
      },
      { type: 'paragraph', text: 'Final price depends on size, headboard, storage and fabric, so it is confirmed by written quotation after measurement.' },
      { type: 'heading', text: 'Visit Humble Home' },
      { type: 'paragraph', text: 'Visit GD-01, GD-45, GC-47, Dragon Mart 2, International City. Open Sunday to Thursday 10:00–22:00, Friday to Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free; book a site visit to measure your bedroom.' },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'Can Humble Home make a custom bed in Dubai?' },
      { type: 'paragraph', text: 'Yes — upholstered beds, lift-up storage beds and bedroom suites made to measure, in single, queen, king and larger sizes, with your headboard style, fabric and finish.' },
      { type: 'heading', text: 'What size custom bed should I choose?' },
      { type: 'paragraph', text: 'Start from your mattress, then check walking space on both sides and at the foot, room for bedside tables, and doors and curtains opening fully. A site measurement settles the exact size.' },
      { type: 'heading', text: 'Is a storage bed worth it?' },
      { type: 'paragraph', text: 'If storage is tight, yes — a lift-up base stores duvets, suitcases and seasonal clothes under the mattress, with no extra cabinet. In a large bedroom, a clean platform bed may suit better.' },
      { type: 'heading', text: 'What headboard style is best?' },
      { type: 'paragraph', text: 'Channel for a clean, hotel-like look; padded or bubble frames for softness; scalloped for children\'s and guest rooms; tall for a high wall. Choose the height against pillows, window and curtains.' },
      { type: 'heading', text: 'Can curtains be made with the bed?' },
      { type: 'paragraph', text: 'Yes — made-to-measure sheers and blackout curtains can be planned, quoted and installed as one room project with the bed.' },
      { type: 'heading', text: 'How much does a custom bed cost in Dubai?' },
      { type: 'paragraph', text: 'It depends on the size, headboard design, storage and fabric, so the final price is confirmed by written quotation after a free measurement visit.' },
    ],
  },
  {
    slug: 'custom-majlis-seating-dubai',
    title:
      'Custom Majlis Seating in Dubai: How to Plan a Made-to-Measure Majlis Sofa for Your Room',
    excerpt:
      'Custom majlis seating in Dubai, made to measure for your room: plan the layout, seat depth, fabric and cushions, with curtains and marble in the same plan. Free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-2-12-600x600.jpg',
    date: '2026-12-15',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A majlis is not a normal sofa placed against a wall. It is seating planned around the room itself — long runs along two or three walls, so family and guests can sit together, face each other and stay for hours. That is why custom majlis seating in Dubai is almost always made to measure: no ready-made sofa follows your walls, your corners and your door openings exactly.',
      },
      {
        type: 'paragraph',
        text: 'Humble Home makes custom majlis seating in Dubai, with made-to-measure curtains and marble planned in the same room, by the same team.',
      },
      {
        type: 'heading',
        text: 'Start with how the majlis will be used',
      },
      {
        type: 'paragraph',
        text: "Before sizes, decide the job of the room. How many people sit there on a normal Friday, and how many at a family gathering? Is it formal, for guests, or also the family's everyday sitting room?",
      },
      {
        type: 'paragraph',
        text: 'Those answers set the layout: a U shape along three walls for a formal room, an L shape for a smaller room, or two facing runs in a long, narrow room. Count the seats you truly need first, then design the seating to that number.',
      },
      {
        type: 'heading',
        text: 'Measure the walls, corners and openings',
      },
      {
        type: 'paragraph',
        text: 'Majlis seating lives or dies on measurement. Each wall run must be measured end to end, including corners, columns, window positions, door swings, sockets and air-conditioning vents. A run that is even a few centimetres too long will not sit tight; too short, and the gap shows every day.',
      },
      {
        type: 'paragraph',
        text: 'Access matters too: long seating is delivered in sections, so doorways, corridors, stairs and lifts decide how large each section can be. This is checked at the site visit, before anything is made.',
      },
      {
        type: 'heading',
        text: 'Seat depth, height and firmness',
      },
      {
        type: 'paragraph',
        text: 'Guests sit upright for a long time, often with a cup in hand, so the seat should support the back rather than swallow the sitter. Choose seat depth, height and firmness together: too deep and shorter guests cannot reach the backrest; too soft and people sink.',
      },
      {
        type: 'paragraph',
        text: 'Back cushions and arm cushions (bolsters) complete the run, supporting the back and marking each seat. Matching ottomans in the centre add flexible seating and a place for trays.',
      },
      {
        type: 'heading',
        text: 'Choose fabric for real use',
      },
      {
        type: 'paragraph',
        text: 'Light fabrics — white, cream, beige, soft grey — feel calm and formal, but show marks sooner. If children use the majlis daily, a mid-tone or textured fabric hides wear better.',
      },
      {
        type: 'paragraph',
        text: "Look at the fabric in the room's own light, next to the curtain fabric and carpet — the three largest surfaces in the room. Chosen together, they read as one design.",
      },
      {
        type: 'heading',
        text: 'Curtains, carpet and marble in the same plan',
      },
      {
        type: 'paragraph',
        text: 'A majlis window often needs two layers: sheers for daylight and privacy, heavier drapes for evening and strong sun. Made-to-measure curtains follow the full window, including arched openings ready-made curtains cannot cover cleanly.',
      },
      {
        type: 'paragraph',
        text: 'In the centre, a marble coffee table gives the room its serving surface; using the same stone family as the dining top or vanities ties the rooms together.',
      },
      {
        type: 'heading',
        text: 'How custom majlis seating works at Humble Home',
      },
      {
        type: 'list',
        items: [
          'Consultation — the room, how many people it must seat, and the look you want.',
          'Site visit and measurement — every wall run, corner, window, door and access route.',
          'Design and selection — layout, seat depth and height, fabric, cushions and ottomans.',
          'Quotation and approval — production starts only after you approve the quotation.',
          'Production — made to your measurements and finishes.',
          'Delivery and installation — sections brought in, fitted tight to the walls, cushions placed.',
          'Final handover — checked with you, with care explained for the fabric.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The final price depends on the total length of seating, the layout, the fabric and the cushions and ottomans included, so it is confirmed in a written quotation after measurement.',
      },
      {
        type: 'heading',
        text: 'Visit Humble Home',
      },
      {
        type: 'paragraph',
        text: 'Visit Humble Home at GD-01, GD-45, GC-47, Dragon Mart 2, International City. Open Sunday to Thursday 10:00–22:00, Friday to Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free; book a site visit to measure your majlis room.',
      },
      {
        type: 'heading',
        text: 'Frequently asked questions',
      },
      {
        type: 'heading',
        text: 'Can Humble Home make custom majlis seating in Dubai?',
      },
      {
        type: 'paragraph',
        text: 'Yes — majlis sofas made to measure for your room, in straight, L-shaped or U-shaped layouts along two or three walls, with matching back cushions, arm cushions and ottomans.',
      },
      {
        type: 'heading',
        text: 'Why does majlis seating need to be made to measure?',
      },
      {
        type: 'paragraph',
        text: 'Because it follows the walls of one specific room. Wall lengths, corners, columns, doors and windows differ in every home, so ready-made sizes leave gaps or block openings.',
      },
      {
        type: 'heading',
        text: 'How many people can a majlis seat?',
      },
      {
        type: 'paragraph',
        text: 'It depends on the total length of the seating runs and the layout. At the consultation, tell the team how many guests the room must hold, and the layout is planned to that number.',
      },
      {
        type: 'heading',
        text: 'What fabric is best for a majlis sofa?',
      },
      {
        type: 'paragraph',
        text: "Light, formal fabrics suit a guest majlis; a mid-tone or textured fabric hides daily wear better in a family room. Choose the fabric in the room's light, together with the curtains and carpet.",
      },
      {
        type: 'heading',
        text: 'Can curtains and a marble table be made with the majlis?',
      },
      {
        type: 'paragraph',
        text: 'Yes — made-to-measure curtains for the majlis windows and a marble coffee table can be planned, quoted and delivered as one room project.',
      },
      {
        type: 'heading',
        text: 'How much does custom majlis seating cost in Dubai?',
      },
      {
        type: 'paragraph',
        text: 'It depends on the length of the runs, layout, fabric, cushions and ottomans, so the final price is confirmed by written quotation after a free measurement visit.',
      },
    ],
  },
  {
    slug: 'furnishing-whole-villa-dubai',
    title:
      'Furnishing a Whole Villa in Dubai: Bespoke Furniture, Curtains and Marble from One Supplier',
    excerpt:
      'Furnishing a whole villa in Dubai? Plan bespoke furniture, made-to-measure curtains and marble room by room with one supplier. Free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-3-17-600x600.jpg',
    date: '2026-12-14',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'Furnishing a whole villa in Dubai is a different job from buying one sofa. A villa has a majlis, family living room, dining room, bedrooms and bathrooms — each with different sizes, light and use. Bought piece by piece from different shops, rooms rarely sit well together. Planned as one project, the same fabrics, timbers and stone run through the home, so it reads as one design.',
      },
      {
        type: 'paragraph',
        text: 'That is the case for bespoke furniture for a villa: each piece is made to the measurements of its room, and the furniture, curtains and marble are agreed together, not one after another.',
      },
      {
        type: 'paragraph',
        text: 'Humble Home furnishes villas in Dubai with bespoke furniture, made-to-measure curtains and marble furniture — one supplier, one finish schedule, one delivery sequence.',
      },
      { type: 'heading', text: 'Start with a room-by-room list, not a shopping list' },
      {
        type: 'paragraph',
        text: 'List every room and what it must do. How many people sit in the majlis on a Friday? Does the dining table seat eight daily, or twelve when family gathers? Which bedrooms need blackout curtains, and which only sheers?',
      },
      {
        type: 'paragraph',
        text: 'Commission the pieces that carry daily life and define a room: majlis and living-room sofas, dining table and chairs, beds and headboards, curtains for every window, and marble coffee tables, tops, consoles and vanities. Exact size matters most here, and ready-made sizes often fail in larger, taller villa rooms.',
      },
      { type: 'heading', text: 'Set one palette for the whole villa' },
      {
        type: 'paragraph',
        text: 'Mixed-source rooms usually look mixed because of the order they were bought in. Set the palette first: two or three timber finishes, one metal finish, a family of fabrics, and one or two marble stones. Then make every piece inside that palette.',
      },
      {
        type: 'paragraph',
        text: 'Choose sofa, curtain and dining-chair fabrics side by side, not months apart. Match coffee-table marble to the dining top and vanities. Keep curtain tracks and headings consistent, even when fabrics change. One palette makes a large villa feel calm, not busy.',
      },
      { type: 'heading', text: 'Measure every room before anything is made' },
      {
        type: 'paragraph',
        text: 'Villa rooms punish guesswork. A showroom sofa can look small against a long majlis wall; curtains ordered from window size alone can fall short or pool. Ceiling heights, window widths, door swings and access routes decide what can be made and brought in.',
      },
      {
        type: 'paragraph',
        text: 'Measure the whole villa room by room before production. Draw sizes to the room — sofa to the wall, dining table to the guest list, curtain drop to the finished floor. Approve fabric, timber and marble samples first, so there are no surprises at delivery.',
      },
      { type: 'heading', text: 'Curtains and marble belong in the same plan' },
      {
        type: 'paragraph',
        text: 'Living rooms usually want sheers for daylight and privacy, with heavier drapes where sun is strong. Bedrooms want blackout lining for real sleep. Agreeing every window in one plan keeps headings, tracks and drops consistent.',
      },
      {
        type: 'paragraph',
        text: 'One stone family for dining table, coffee tables, consoles and vanities ties the ground floor and bathrooms together. See the actual slab before it is cut — no two pieces of natural marble are alike.',
      },
      { type: 'heading', text: 'How furnishing a whole villa works at Humble Home' },
      {
        type: 'list',
        items: [
          'Consultation — the rooms, how you live in them, and the look you want.',
          'Site visit and measurement — room by room, including windows and access.',
          'Design and selection — sizes, fabrics, timbers and marble inside one palette.',
          'Quotation and approval — production starts only after you approve the quotation.',
          'Production — made to your measurements and finishes.',
          'Delivery and installation — room by room, each room finished as a room.',
          'Final handover — checked with you, with care explained for each piece.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Starting prices are shown with each product. Rooms, sizes, fabrics and stone change the final price, which is confirmed in a written quotation — no discount on custom work.',
      },
      { type: 'heading', text: 'One supplier, or many?' },
      {
        type: 'paragraph',
        text: 'For developers and hotels, the same logic repeats one specification across units, with delivery staged around handover. For a villa owner, one supplier means one measurement visit, one palette, one quotation and one team to call after handover.',
      },
      { type: 'heading', text: 'Visit Humble Home' },
      {
        type: 'paragraph',
        text: 'Visit Humble Home at GD-01, GD-45, GC-47 and Dragon Mart 2, International City. Open Sunday to Thursday 10:00–22:00, Friday to Saturday 10:00–23:00. Call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. Consultation is free; book a site visit to measure your villa.',
      },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'Can Humble Home furnish a whole villa in Dubai?' },
      {
        type: 'paragraph',
        text: 'Yes — bespoke furniture, made-to-measure curtains and marble for living rooms, majlis, dining rooms, bedrooms and bathrooms, planned room by room with one palette.',
      },
      { type: 'heading', text: 'What should be made to measure first in a villa?' },
      {
        type: 'paragraph',
        text: 'Sofas, dining table and chairs, beds and headboards, curtains for every window, and marble tables, tops and vanities.',
      },
      { type: 'heading', text: 'Why use one supplier for furniture, curtains and marble?' },
      {
        type: 'paragraph',
        text: 'One measurement visit, one palette across every room, one quotation, and room-by-room delivery — so the villa reads as one design.',
      },
      { type: 'heading', text: 'How much does it cost to furnish a whole villa in Dubai?' },
      {
        type: 'paragraph',
        text: 'It depends on rooms, sizes, fabrics, timbers and marble, so starting prices are shown with each product and the final price is confirmed by quotation after a free measurement visit.',
      },
      { type: 'heading', text: 'Does Humble Home measure the villa before making the furniture?' },
      {
        type: 'paragraph',
        text: 'Yes — walls, windows, ceiling heights and access, room by room. Samples are approved before production.',
      },
      { type: 'heading', text: 'Does Humble Home deliver and install villa furniture?' },
      {
        type: 'paragraph',
        text: 'Yes, planned room by room, with a final handover check with you.',
      },
    ],
  },
  {
    slug: 'custom-dining-tables-dubai',
    title:
      'Custom Dining Tables in Dubai: How to Choose the Right Size, Shape and Top for Your Dining Room',
    excerpt:
      'A custom dining table in Dubai, made to measure: choose the right size for your guests, the right shape for your room, and a marble or timber top that lasts. Free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-2-08-600x600.jpg',
    date: '2026-12-13',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'The dining table is the piece a family gathers around every day — meals, homework, and the long Friday gatherings that define hosting in Dubai. It is also the hardest piece to buy ready-made: a standard table comes in a fixed size, and Dubai dining rooms are rarely standard.',
      },
      {
        type: 'paragraph',
        text: 'That is why so many buyers choose a custom dining table instead — built to your room and your guest list, not the nearest size on a showroom floor.',
      },
      {
        type: 'paragraph',
        text: 'Humble Home makes custom dining tables in Dubai, in marble and timber, made to the measurements of your dining room.',
      },
      { type: 'heading', text: 'What size dining table do you need?' },
      {
        type: 'paragraph',
        text: 'Size follows from two numbers: how many people you seat on a normal day, and how many at your biggest gathering.',
      },
      {
        type: 'paragraph',
        text: 'A simple rule buyers use is 60 cm of table edge per person, so elbows do not clash and every guest has a real place. From there, the common sizes are:',
      },
      {
        type: 'list',
        items: [
          'Seats 6: about 180–200 cm long',
          'Seats 8: about 220–240 cm long',
          'Seats 10: about 280–300 cm long',
          'Seats 12: about 320–340 cm long',
          'A width of 100–120 cm suits most rooms: wide enough for serving dishes, narrow enough for conversation.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Then check the room around the table. Leave at least 90 cm of clear space behind every chair, so a guest can pull the chair back, stand up, and someone can pass behind them. Measure the room, take 90 cm off each side, and what is left is the largest table the room will take.',
      },
      { type: 'heading', text: 'Which shape: rectangular, round or oval?' },
      {
        type: 'paragraph',
        text: 'Rectangular tables are the most versatile. They suit long dining rooms, seat the most people for their length, and work well for formal dining. Most Dubai villas with a separate dining room choose rectangular.',
      },
      {
        type: 'paragraph',
        text: 'Round tables suit square rooms and conversation — everyone can see everyone. A round table seats 6 at about 150 cm across, and 8 at about 180 cm. Oval tables sit between the two: the soft shape of a round table with the seating capacity of a rectangular one.',
      },
      {
        type: 'paragraph',
        text: 'The shape should follow the room. A long, narrow room wants a rectangular table. A square room wants a round or oval one.',
      },
      { type: 'heading', text: 'Marble or timber: which top is right for you?' },
      {
        type: 'paragraph',
        text: 'Marble is the statement choice. No two pieces of natural marble are alike — the veining in your slab is yours alone. White marble with grey veining, such as Calacatta and Carrara, suits bright, classic rooms. Warmer stones suit rooms with timber and warm light. Marble needs a little care: wipe up spills straight away, use coasters and mats, and keep the surface sealed. Ask to see the actual slab before it is cut.',
      },
      {
        type: 'paragraph',
        text: 'Timber is the warm, forgiving choice. A solid timber top can be sanded and refinished over the years, so it ages well in a home that is used hard.',
      },
      {
        type: 'paragraph',
        text: 'Choose the base with the chairs in mind, so chair arms slide under the table.',
      },
      { type: 'heading', text: 'The chairs matter as much as the table' },
      {
        type: 'paragraph',
        text: 'A dining table is only comfortable if the chairs fit it: seat height about 45–47 cm for a standard 75 cm table, and seat depth about 42–45 cm.',
      },
      {
        type: 'paragraph',
        text: 'Chairs can be upholstered in fabric or leather to match the room, or built in timber to match the table. Ordering the table and chairs together means the heights, the finish and the fabric are agreed once, and everything arrives as one set.',
      },
      { type: 'heading', text: 'How ordering a custom dining table works at Humble Home' },
      {
        type: 'list',
        items: [
          'Consultation — tell us what you need: the room, how many people you seat, and how you use the table.',
          'Site visit and measurement — we visit your home and measure the dining room, so the table is made to fit.',
          'Design and selection — you choose the shape, the size, the top material, the edge and the base, and see the design before anything is made.',
          'Quotation and approval — you receive a quotation for the table as specified, and production starts only after you approve it.',
          'Production — the table is made to your measurements and finish.',
          'Delivery and installation — the finished table is delivered and installed in your home.',
          'Final handover — we check the table with you in place, and explain how to care for it.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Starting prices are shown with each table. Every table is different, so the final price is confirmed by quotation — no discount is offered on custom work.',
      },
      { type: 'heading', text: 'Dining tables for villas, developers and hotels' },
      {
        type: 'paragraph',
        text: 'A dining table works best when it is planned as part of a whole project. For a villa, the same stone or timber can run through the dining table, the coffee tables and the bathroom vanities, so the home reads as one design. For developers and hotels, the same table and chair specification can repeat across units and dining rooms.',
      },
      { type: 'heading', text: 'Visit Humble Home' },
      {
        type: 'paragraph',
        text: 'See dining tables in person at Humble Home’s showrooms: GD-01, GD-45, GC-47 and Dragon Mart 2, International City. Open Sunday to Thursday 10:00–22:00, Friday to Saturday 10:00–23:00. To start a custom dining table, call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. A consultation is free, and a site visit can be booked to measure your dining room.',
      },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'What size dining table do I need for 8 people?' },
      {
        type: 'paragraph',
        text: 'Allow about 60 cm of table edge per person. A table for 8 is usually about 220–240 cm long and 100–110 cm wide. Leave at least 90 cm of clear space behind every chair so guests can pull back and stand.',
      },
      { type: 'heading', text: 'What is the best shape for a dining table?' },
      {
        type: 'paragraph',
        text: 'Rectangular tables suit long dining rooms and seat the most people. Round tables suit square rooms and conversation — 6 people at about 150 cm across, 8 at about 180 cm. Oval tables sit between the two.',
      },
      { type: 'heading', text: 'Is a marble dining table practical for everyday use?' },
      {
        type: 'paragraph',
        text: 'Yes, with a little care: wipe up spills straight away, use coasters and mats, clean with a soft cloth and a mild pH-neutral cleaner, and keep the surface sealed. Ask to see the actual slab before it is cut.',
      },
      { type: 'heading', text: 'How much does a custom dining table cost in Dubai?' },
      {
        type: 'paragraph',
        text: 'The price depends on the size, the top material (marble or timber), the base and the finish, so Humble Home shows a starting price with each product and confirms the final price by quotation. Send your room measurements, or book a free site visit, and you will receive a quotation for the table as specified.',
      },
      { type: 'heading', text: 'Can Humble Home make a dining table to fit my dining room?' },
      {
        type: 'paragraph',
        text: 'Yes. Humble Home measures your room first, then makes the table to your size — rectangular, round or oval — to seat the number of people you need, with the top, edge and base you choose.',
      },
      { type: 'heading', text: 'Does Humble Home deliver and install dining tables?' },
      {
        type: 'paragraph',
        text: 'Yes. Delivery and installation are part of the service, and the finished table is checked with you at handover.',
      },
    ],
  },
  {
    slug: 'custom-marble-furniture-dubai',
    title:
      'Custom Marble Furniture in Dubai: Dining Tables, Coffee Tables and Vanities Made to Measure',
    excerpt:
      'Custom marble furniture in Dubai, made to measure: marble dining tables, coffee tables, console tables and vanities. See how Humble Home designs, measures and installs natural stone for villas and hotels.',
    image: 'assets/images/product-image-27-600x600.jpg',
    date: '2026-12-12',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'Marble is the one material that makes a room feel finished. A marble dining table becomes the centre of the room. A marble coffee table lifts a simple sofa. A marble vanity turns a bathroom into something calm and solid. But marble only works when it fits the room — the right size, the right stone, the right edge — and that is why so many buyers in Dubai choose custom marble furniture instead of a ready-made piece.',
      },
      {
        type: 'paragraph',
        text: 'Humble Home makes custom marble furniture in Dubai: dining tables, coffee tables, console tables, side tables, kitchen islands and vanities, made to the measurements of your home.',
      },
      { type: 'heading', text: 'Why choose custom marble furniture instead of ready-made?' },
      {
        type: 'paragraph',
        text: 'A ready-made marble table comes in fixed sizes. If your dining room is a little wider than normal, or your living room needs a low, long coffee table instead of a square one, the ready-made piece will always be a compromise. Custom marble furniture is built the other way round: the room is measured first, then the piece is made to fit it.',
      },
      {
        type: 'paragraph',
        text: 'That matters most in Dubai villas and apartments, where rooms are rarely standard. A dining table that seats eight needs a different length from one that seats six. A coffee table has to leave enough space to walk around the sofa. A console table has to fit the exact wall it stands against. When the piece is made to measure, none of that is left to chance.',
      },
      {
        type: 'paragraph',
        text: 'Custom also means you choose the stone itself. No two pieces of natural marble are exactly alike — the veining in one slab is never the same as in the next. Seeing the stone before it is cut is part of the process, and it is the only way to be sure the finished piece looks the way you imagined it.',
      },
      { type: 'heading', text: 'What marble furniture can Humble Home make?' },
      {
        type: 'paragraph',
        text: 'Humble Home’s marble range covers the pieces buyers ask for most:',
      },
      {
        type: 'list',
        items: [
          'Marble dining tables — round, rectangular or square, made to seat your family and your guests, with a base in timber or metal to suit the room.',
          'Marble coffee tables — the centrepiece of the living room, sized to the sofa it sits with.',
          'Marble console tables — slim pieces for hallways and entrance walls.',
          'Marble side tables — small tables beside a sofa or bed.',
          'Marble kitchen islands — a working surface and a statement piece in one.',
          'Marble vanities and bathroom tops — cut to the bathroom, with space for basins and storage below.',
          'Marble sideboards — storage with a stone top, for dining rooms and living rooms.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Each piece is made to order, so the size, the stone and the finish are agreed with you before production starts.',
      },
      { type: 'heading', text: 'How to choose the right marble for your home' },
      {
        type: 'paragraph',
        text: 'Buyers usually ask three questions about marble. Here is how to think about each one.',
      },
      {
        type: 'paragraph',
        text: 'Which stone? White marbles with grey veining, such as Calacatta and Carrara, suit bright, classic rooms. Warmer stones, such as travertine and Emperador, suit rooms with timber and warm light. Dark marble makes a strong statement in a large room. There is no single best stone — the right one is the one that matches your room, your furniture and your light.',
      },
      {
        type: 'paragraph',
        text: 'Polished or honed? A polished finish is smooth and shiny, and it shows the veining at its best. A honed finish is soft and matte, and it hides small marks better. For a dining table that is used every day, many buyers prefer honed; for a console or a feature piece, polished shows the stone off.',
      },
      {
        type: 'paragraph',
        text: 'What edge? The edge of the table is the detail you touch every day. A straight edge is clean and modern. A bullnose edge is rounded and soft. A bevelled edge catches the light. Your designer will show you the options and help you choose the one that fits the room.',
      },
      {
        type: 'paragraph',
        text: 'The most important step is to see the actual slab before it is cut — especially where two pieces need to match, such as a pair of vanities or a dining table with a matching console. Ask to see the stone, not just a catalogue photo.',
      },
      { type: 'heading', text: 'How to look after marble in Dubai' },
      {
        type: 'paragraph',
        text: 'Marble is a natural stone, and it needs a little care. A few simple habits keep it looking good for years:',
      },
      {
        type: 'list',
        items: [
          'Wipe up spills straight away, especially citrus juice, wine and coffee.',
          'Use coasters under glasses and mats under hot dishes.',
          'Clean with a soft cloth and a mild, pH-neutral cleaner — never use vinegar or harsh chemicals.',
          'Have the surface sealed, and ask how often the sealer should be renewed. Sealing protects the stone from stains and from Dubai’s humidity.',
          'Lift, never drag, heavy objects across a marble top.',
        ],
      },
      {
        type: 'paragraph',
        text: 'With that care, a marble table only gets better with age. It is a piece you keep, not a piece you replace.',
      },
      { type: 'heading', text: 'How ordering custom marble furniture works at Humble Home' },
      {
        type: 'paragraph',
        text: 'Ordering a custom marble piece follows the same clear steps as all Humble Home work:',
      },
      {
        type: 'list',
        items: [
          'Consultation — tell us what you need: the room, the piece, and how you will use it.',
          'Site visit and measurement — we visit your home and measure the room, so the piece is made to fit.',
          'Design and selection — you choose the stone, the size, the edge and the base, and see the design before anything is cut.',
          'Quotation and approval — you receive a quotation for the piece as specified, and production starts only after you approve it.',
          'Production — the stone is cut, finished and fitted to its base.',
          'Delivery and installation — the finished piece is delivered and installed in your home.',
          'Final handover — we check the piece with you in place, and explain how to care for it.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Starting prices are shown with each piece. Every piece is different — the stone, the size and the base all change the final price, confirmed by quotation. No discount is offered on custom work.',
      },
      { type: 'heading', text: 'Marble for villas, developers and hotels' },
      {
        type: 'paragraph',
        text: 'Marble works best when it is planned as part of a whole project. For a villa, the same stone can run through the dining table, the coffee tables and the bathroom vanities, so the home reads as one design. For developers and hotels, the same stone and finish can repeat across rooms and units, with spares held so a damaged piece can be replaced to match.',
      },
      {
        type: 'paragraph',
        text: 'Humble Home supplies marble furniture for whole villas, whole buildings and hotels in Dubai, alongside bespoke furniture and made-to-measure curtains — one supplier, one finish schedule, one delivery sequence.',
      },
      { type: 'heading', text: 'Visit Humble Home' },
      {
        type: 'paragraph',
        text: 'See marble furniture in person at Humble Home’s showrooms in Dubai: GD-01, GD-45 and GC-47, and Dragon Mart 2, International City. Opening hours are Sunday to Thursday 10:00–22:00 and Friday to Saturday 10:00–23:00. To start a custom marble piece, call or WhatsApp +971 55 485 0711, or email enquiry@humblehomefurniture.com. A consultation is free, and a site visit can be booked to measure your room.',
      },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'What is custom marble furniture?' },
      {
        type: 'paragraph',
        text: 'Custom marble furniture is made to order for your room: you choose the stone, the size, the edge and the base, and the piece is cut and finished to your measurements, instead of bought in a fixed size from a shop.',
      },
      { type: 'heading', text: 'How much does a custom marble dining table cost in Dubai?' },
      {
        type: 'paragraph',
        text: 'The price depends on the stone, the size, the thickness and the base, so Humble Home shows a starting price with each product and confirms the final price by quotation. Send your measurements, or book a free site visit, and you will receive a quotation for the piece as specified.',
      },
      { type: 'heading', text: 'Is real marble better than marble-effect porcelain?' },
      {
        type: 'paragraph',
        text: 'Real marble is natural stone, so no two pieces are alike — the veining is unique to your piece. Marble-effect porcelain and sintered stone copy the look of marble but are man-made materials. Ask the supplier to tell you exactly what the piece is made from before you order.',
      },
      { type: 'heading', text: 'How do I look after a marble table?' },
      {
        type: 'paragraph',
        text: 'Wipe up spills straight away, use coasters and mats, clean with a soft cloth and a mild pH-neutral cleaner, and keep the surface sealed. Never use vinegar or harsh chemicals on marble.',
      },
      { type: 'heading', text: 'Can Humble Home make a marble table to fit my dining room?' },
      {
        type: 'paragraph',
        text: 'Yes. Humble Home measures your room first, then makes the table to your size — round, rectangular or square — to seat the number of people you need, with the stone, edge and base you choose.',
      },
      { type: 'heading', text: 'Does Humble Home deliver and install marble furniture?' },
      {
        type: 'paragraph',
        text: 'Yes. Delivery and installation are part of the service, and the finished piece is checked with you at handover.',
      },
    ],
  },
  {
    slug: 'custom-hotel-furniture-dubai',
    title:
      'Custom Furniture for Hotels in Dubai: What Procurement Teams Should Ask Before They Order',
    excerpt:
      'Custom furniture for hotels in Dubai — sofas, beds, dining sets, curtains and marble, made to your drawings and finish schedule. Consultation, site visit, quotation and installation by Humble Home.',
    image: 'assets/images/hero-bg-image.jpg',
    date: '2026-12-11',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A hotel is not a home. The same sofa, the same bed, the same curtain has to repeat room after room and still look new after years of daily use. That is why hotels in Dubai order custom furniture instead of buying ready-made pieces.',
      },
      { type: 'heading', text: 'What is in a hotel furniture package?' },
      {
        type: 'paragraph',
        text: 'A hotel furniture package — often called an FF&E schedule — is the room-by-room list of everything the hotel needs: guest-room furniture, lobby and lounge seating, restaurant tables and chairs, curtains and marble pieces, with quantities, sizes, materials and finishes for each item.',
      },
      {
        type: 'list',
        items: [
          'Guest rooms: custom beds and headboards, bedside tables, dining tables and chairs, sofas and lounge chairs.',
          "Lobby and lounge: custom sofas, armchairs, coffee tables and console pieces made to the lobby's size and style.",
          'Restaurants: dining tables, dining chairs and banquette seating built for daily commercial use.',
          'Curtains for every window: made-to-measure curtains cut to each window, in the same fabric room after room — sheer, blackout or a double layer, as the room needs.',
          'Marble pieces: marble dining tables, coffee tables and vanity tops, chosen from the actual slab so the stone matches across rooms.',
        ],
      },
      { type: 'heading', text: 'How to order custom hotel furniture — step by step' },
      {
        type: 'list',
        items: [
          'Consultation — tell us about the project: the hotel type, the number of rooms, the room types and the style you want. Bring your drawings, your FF&E schedule or reference pictures if you have them.',
          'Site visit and measurement — we visit the site and measure the rooms, so the furniture is made to the real space, not to a plan alone.',
          'Design and selection — furniture, curtains and marble are designed around the measured rooms. You choose the fabric, timber finish and marble from real samples, not from a catalogue picture.',
          'Quotation and approval — you receive a quotation for approval before production starts. Prices are by quotation only, because every hotel project is different in size, material and finish.',
          'Production — the furniture is made to the approved sizes, fabrics and finishes, with the same finish schedule repeated across every room, so the first room and the hundredth room match.',
          'Delivery and installation — delivery and installation are staged around the hotel’s fit-out and handover plan, room by room, so furniture arrives when the room is ready for it.',
          'Final handover — the finished rooms are checked with you before handover, so any snag is fixed before the hotel opens.',
        ],
      },
      { type: 'heading', text: 'What to ask before you order' },
      {
        type: 'list',
        items: [
          'Can you work from our drawings and FF&E schedule? A custom maker should build to your approved drawings and finish schedule, not ask you to pick from a catalogue.',
          'Can we approve a sample room first? One finished room — a mock-up room — approved before the full production run settles the finishes, sizes and details while changes are still easy.',
          'Are samples approved before production? Fabric, timber and marble samples should be signed off first, so there are no surprises at delivery.',
          'What is included in the quotation? Ask what the price covers — fabric, lining, curtain track and fitting, marble cutouts and edges, delivery and installation — and what aftercare covers.',
          'Can delivery be staged to our opening date? Hotel opening dates do not move. Delivery should be planned backwards from handover, in stages, not all at once.',
          'Can you repeat the same finish months later? A damaged curtain or a scratched table should be replaceable to match. Ask whether the same fabric and finish can be re-ordered later.',
        ],
      },
      { type: 'heading', text: 'Why one supplier for furniture, curtains and marble' },
      {
        type: 'paragraph',
        text: 'When furniture, curtains and marble come from one supplier, one finish schedule runs through the whole hotel. The fabric in the guest room matches the curtain in the same room, and the marble on the vanity matches the marble on the coffee table. One team is responsible from the first drawing to the final handover, so nothing falls between two suppliers.',
      },
      { type: 'heading', text: 'Visit Humble Home' },
      {
        type: 'paragraph',
        text: 'Humble Home showrooms are at GD-01, GD-45 and GC-47, Dragon Mart 2, International City, Dubai. Call +971 55 485 0711 or email enquiry@humblehomefurniture.com to book a consultation for your hotel or development project. Open Sunday to Thursday 10:00–22:00, Friday and Saturday 10:00–23:00.',
      },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'What is hotel FF&E?' },
      {
        type: 'paragraph',
        text: 'FF&E means furniture, fixtures and equipment — the room-by-room schedule of everything a hotel needs to open: beds, sofas, tables, chairs, curtains and marble pieces, listed with quantities, sizes, materials and finishes.',
      },
      { type: 'heading', text: 'Does Humble Home make custom furniture for hotels in Dubai?' },
      {
        type: 'paragraph',
        text: 'Yes. Humble Home makes custom furniture, made-to-measure curtains and marble in Dubai for hotels, serviced apartments and developers, built to the project’s own drawings, sizes, fabrics and finishes.',
      },
      { type: 'heading', text: 'How does ordering custom hotel furniture work?' },
      {
        type: 'paragraph',
        text: 'Consultation, site visit and measurement, design and selection, quotation and approval, production, delivery and installation, then final handover. Samples are approved before production, and delivery is staged around the hotel’s handover plan.',
      },
      { type: 'heading', text: 'How much does custom hotel furniture cost in Dubai?' },
      {
        type: 'paragraph',
        text: 'Prices are by quotation only. Every hotel project is different in size, material and finish, so contact Humble Home on +971 55 485 0711 or enquiry@humblehomefurniture.com for a quotation for your project.',
      },
      { type: 'heading', text: 'Where is Humble Home in Dubai?' },
      {
        type: 'paragraph',
        text: 'Showrooms at GD-01, GD-45 and GC-47, Dragon Mart 2, International City, Dubai. Open Sunday to Thursday 10:00–22:00 and Friday to Saturday 10:00–23:00.',
      },
    ],
  },
  {
    slug: 'made-to-measure-curtains-dubai',
    title:
      'Made-to-Measure Curtains in Dubai: How to Choose the Right Fabric, Style and Fit for Your Windows',
    excerpt:
      'Choosing made-to-measure curtains in Dubai? Learn how to pick the right fabric, style and fit for your windows — with free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/hh-1-02-600x600.jpg',
    date: '2026-12-08',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      { type: 'heading', text: 'Why made-to-measure, not ready-made' },
      {
        type: 'paragraph',
        text: 'Ready-made curtains come in fixed sizes. Made-to-measure curtains are cut and sewn for your exact windows — your width, your height, your ceiling.',
      },
      {
        type: 'paragraph',
        text: 'That matters in Dubai homes, where windows are often floor-to-ceiling, very wide, or in a bay or corner shape. A curtain that is a few centimetres too short looks wrong every day. Made-to-measure avoids that, because it starts from your measurements.',
      },
      { type: 'heading', text: '1. Measure first — width, drop, and the space around the window' },
      {
        type: 'paragraph',
        text: 'Before you choose a fabric or a colour, measure:',
      },
      {
        type: 'list',
        items: [
          'The width of the window, and how far the curtain should extend past it on each side.',
          'The drop — from the top of the track or rod to the floor, or to the sill if the curtain stops there.',
          'The ceiling height. Many Dubai villas and apartments have high ceilings, and a made-to-measure curtain can be made to the full height.',
          'The space beside the window, so the curtain can open fully without covering the glass.',
        ],
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, this is the site visit and measurement step. Our team visits your space, takes accurate measurements, and understands the requirements firsthand, before anything is made.',
      },
      { type: 'heading', text: '2. Choose the fabric for light, privacy, and daily life' },
      {
        type: 'paragraph',
        text: 'The fabric decides how the room feels. Ask yourself:',
      },
      {
        type: 'list',
        items: [
          'Do you want light or darkness? Sheers let soft daylight in and keep some privacy. Blackout curtains block the light for bedrooms and media rooms.',
          'Is it for a bedroom, a living room, or a formal majlis? Bedrooms usually need blackout or a layered sheer and blackout pair. Living rooms often suit sheers, linen, or light drapes. A formal room suits a heavier fabric such as velvet.',
          'How much sun does the window get? Strong afternoon sun needs a fabric and lining that can handle it.',
          'Do you have children or pets? Choose a fabric that is easy to look after and stands up to daily use.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Choose the fabric in your own light, against your own walls and floor, not only in a showroom. That is why Humble Home helps you choose the design, materials, fabrics, finishes, colours and details in the design and selection step.',
      },
      { type: 'heading', text: '3. Choose the style — how the curtain hangs' },
      {
        type: 'paragraph',
        text: 'The heading style changes the whole look of the window:',
      },
      {
        type: 'list',
        items: [
          'Pleated drapes: neat folds, a classic look, good for living rooms and bedrooms.',
          'Ripple-fold / wave: smooth, even waves, a modern look, good for wide and open-plan windows.',
          'Side panels with voile: a sheer layer for daylight with heavier panels at the sides for the evening.',
          'Floor-to-ceiling sheers: light and airy, good for large windows and villa living rooms.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Choose a style that moves easily on its track or rod, and suits how you open and close the curtains every day.',
      },
      { type: 'heading', text: '4. Check the lining, track, and finish — not only the fabric' },
      {
        type: 'paragraph',
        text: 'A curtain that looks good on day one should still hang well after a year. Before you order, ask about the lining and light control, the track or rod and whether it is strong enough for the weight, how the curtain is finished, and who measures, makes, and installs it.',
      },
      {
        type: 'paragraph',
        text: 'A clear written quotation helps here. At Humble Home you receive a clear quotation based on your selected design and materials, and you approve it before production starts. Starting prices are shown with each curtain product — the final price depends on your window size, fabric, lining, and style.',
      },
      { type: 'heading', text: '5. Order in the right steps' },
      {
        type: 'paragraph',
        text: 'Our process at Humble Home is:',
      },
      {
        type: 'list',
        items: [
          'Consultation — tell us what you have in mind: style, requirements, budget and space.',
          'Site visit and measurement — we visit, measure, and understand the windows firsthand.',
          'Design and selection — choose design, materials, fabrics, finishes, colours and details.',
          'Quotation and approval — clear quotation, approved by you.',
          'Production — your curtains are carefully prepared to your specifications.',
          'Delivery and installation — we deliver and install them, ensuring they fit and finish beautifully.',
          'Final handover — we make sure you are happy, and everything is completed.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Do not skip the measurement and approval steps. They are what make made-to-measure curtains fit the first time.',
      },
      { type: 'heading', text: 'Visit Humble Home' },
      {
        type: 'paragraph',
        text: 'Humble Home — custom furniture, curtains and marble in Dubai. Showrooms: GD-01, GD-45 and GC-47, Dragon Mart 2, International City, Dubai. Phone / WhatsApp: +971 55 485 0711. Email: enquiry@humblehomefurniture.com. Hours: Sunday to Thursday 10:00–22:00, Friday to Saturday 10:00–23:00. Book a free visit and consultation.',
      },
      { type: 'heading', text: 'Frequently asked questions' },
      { type: 'heading', text: 'How much do made-to-measure curtains cost in Dubai?' },
      {
        type: 'paragraph',
        text: 'Starting prices are shown with each product. The final cost depends on your window size, the fabric, the lining, the heading style, and the track. Humble Home gives a clear written quotation after a free consultation and site measurement.',
      },
      { type: 'heading', text: 'What is the difference between sheer and blackout curtains?' },
      {
        type: 'paragraph',
        text: 'Sheer curtains let soft daylight through while keeping some privacy. Blackout curtains block the light and are best for bedrooms, media rooms, and anyone who works night shifts.',
      },
      { type: 'heading', text: 'Can made-to-measure curtains fit floor-to-ceiling windows?' },
      {
        type: 'paragraph',
        text: 'Yes. Made-to-measure curtains are cut to your exact window height, including full-height windows in Dubai villas and apartments with high ceilings.',
      },
      { type: 'heading', text: 'Does Humble Home measure, make, and install the curtains?' },
      {
        type: 'paragraph',
        text: 'Yes. Humble Home visits your space to measure, makes the curtains to your specifications, then delivers and installs them, and completes a final handover.',
      },
    ],
  },
  {
    slug: 'custom-sofa-dubai-choosing-size-fabric-shape',
    title:
      'Custom Sofa in Dubai: How to Choose the Right Size, Fabric and Shape for Your Living Room',
    excerpt:
      'Choosing a custom sofa in Dubai? Measure your room, pick the right shape and fabric, and order in the right steps — free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/custom-sofa-cream.jpg',
    date: '2026-12-07',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A ready-made sofa comes in a fixed size. A custom sofa is made for your room — your wall length, your doorway, the way your family sits.',
      },
      {
        type: 'paragraph',
        text: 'That matters in Dubai homes, where living rooms are often open-plan, or long and narrow, or have a full-height window on one side. A sofa that is 20 cm too long blocks a walkway. A sofa that is too deep is hard to sit on. A custom sofa avoids that, because it starts from your measurements.',
      },
      { type: 'heading', text: '1. Measure first — the room, the doorway, and the walkway' },
      {
        type: 'paragraph',
        text: 'Before you choose a colour or a fabric, measure the wall where the sofa will sit, end to end; the depth you have in front of it, leaving space to walk past comfortably; the doorway, lift and stairs it must pass through — a sofa that fits the room but not the door is no use; and the other furniture it must sit with, such as a coffee table, TV unit or side tables.',
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, this is the site visit and measurement step. Our team visits your space, takes accurate measurements, and understands the requirements firsthand, before anything is made.',
      },
      { type: 'heading', text: '2. Choose the shape for how you live' },
      {
        type: 'list',
        items: [
          'Straight 2- or 3-seater: best for a normal living room wall, and for a formal sitting area.',
          'L-shape / corner sofa: best for an open-plan living room, or a family room where several people sit together.',
          'Modular / sectional: best when you want to move pieces, or when the room is large.',
          'Sofa with chaise: best if you like to stretch out, and you have the depth for it.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Think about who sits there every day, not only guests. A family room sofa and a formal majlis sofa are used very differently.',
      },
      { type: 'heading', text: '3. Choose fabric for Dubai life' },
      {
        type: 'paragraph',
        text: 'Dubai homes need fabric that handles daily use, strong light, and air conditioning. Ask yourself: is it for daily family use, or for a formal room? Do you have children or pets? Is the sofa near a window with strong sun? Do you want a soft fabric like velvet or boucle, a practical woven fabric, or leather?',
      },
      {
        type: 'paragraph',
        text: 'Choose the fabric in your own light, against your own walls and floor, not only in a showroom. That is why Humble Home helps you choose the design, materials, fabrics, finishes, colours and details in the design and selection step.',
      },
      { type: 'heading', text: '4. Check the frame, foam and finish — not only the look' },
      {
        type: 'paragraph',
        text: 'A sofa that looks good on day one should still sit well after a year. Before you order, ask what is inside it: what is the frame made of, what foam and filling is used and how firm is it, how is it stitched and finished, and what happens if something needs repair?',
      },
      {
        type: 'paragraph',
        text: 'A clear written quotation helps here. At Humble Home you receive a clear quotation based on your selected design and materials, and you approve it before production starts.',
      },
      { type: 'heading', text: '5. Order in the right steps' },
      {
        type: 'list',
        items: [
          'Consultation — tell us what you have in mind: style, requirements, budget and space.',
          'Site visit and measurement — we visit, measure, and understand the room firsthand.',
          'Design and selection — choose design, materials, fabrics, finishes, colours and details.',
          'Quotation and approval — clear quotation, approved by you.',
          'Production — your sofa is carefully prepared to your specifications.',
          'Delivery and installation — we deliver and install it, ensuring it fits and finishes beautifully.',
          'Final handover — we make sure you are happy, and everything is completed.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Do not skip the measurement and approval steps. They are what make a custom sofa fit the first time.',
      },
      { type: 'heading', text: 'How do I choose the right size for a custom sofa in Dubai?' },
      {
        type: 'paragraph',
        text: 'Measure the wall, the depth in front of it, and the doorway and lift it must pass through. Leave walking space in front of the sofa. A free site measurement confirms the size before production.',
      },
      { type: 'heading', text: 'What shape of custom sofa is best for an open-plan living room?' },
      {
        type: 'paragraph',
        text: 'An L-shape or modular sectional usually works best, because it defines the sitting area without a wall. A straight sofa works best against a single wall.',
      },
      { type: 'heading', text: 'What fabric should I choose for a sofa in Dubai?' },
      {
        type: 'paragraph',
        text: 'Choose for daily use first: how many people sit there, children or pets, and sun near the window. Then choose colour and texture. See the fabric in your own room light before you decide.',
      },
      { type: 'heading', text: 'Does Humble Home deliver and install a custom sofa?' },
      {
        type: 'paragraph',
        text: 'Yes. Humble Home delivers and installs your pieces, ensuring they fit and finish beautifully, then completes a final handover. Visit us at Dragon Mart 2, International City, Dubai — showrooms GD-01, GD-45 and GC-47 — or call +971 55 485 0711, or email enquiry@humblehomefurniture.com. Starting prices are shown with each product; the final price is confirmed by quotation after a free consultation and measurement.',
      },
    ],
  },
  {
    slug: 'modern-interior-trends',
    title: 'Modern Interior Trends',
    excerpt:
      'What is trending in Dubai homes now? Warm neutrals, natural stone, soft fabrics, and furniture made for your room — simple, timeless pieces from Humble Home.',
    image: 'assets/images/post-1-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'Modern interior trends in Dubai are moving towards calm, warm and timeless homes — not loud or fussy rooms. The homes people love most now feel soft, natural and easy to live in, with furniture that fits the room properly.',
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, we see the same trends in the pieces people ask for: bespoke furniture made to their measurements, made-to-measure curtains that soften a room, and marble and natural stone that add a timeless, elegant touch.',
      },
      { type: 'heading', text: 'Warm neutrals and natural materials' },
      {
        type: 'paragraph',
        text: 'Warm whites, soft beige, light wood and natural stone are replacing cold grey. They work well in Dubai light, and they make a living room feel welcoming in the day and calm in the evening. A marble coffee table, a wooden dining table, or a soft fabric sofa in a warm neutral can carry the whole room.',
      },
      { type: 'heading', text: 'Soft shapes and comfortable seating' },
      {
        type: 'paragraph',
        text: 'Curved sofas, rounded coffee tables and soft, deep seating are popular now, because people want their living room to feel comfortable, not formal. Choose a shape that suits how you sit every day, and a fabric that feels good to touch — velvet, boucle, or a practical woven fabric.',
      },
      { type: 'heading', text: 'Floor-to-ceiling curtains' },
      {
        type: 'paragraph',
        text: 'In Dubai apartments and villas, floor-to-ceiling curtains make a room feel taller and softer. Light sheers give privacy in the day while keeping the view, and blackout curtains give darkness and rest at night. Made-to-measure curtains fit the window exactly, so they hang properly from the first day.',
      },
      {
        type: 'paragraph',
        text: 'A trend is only useful if it suits your home. Before you follow a trend, check the size of your room, the light in it, and how your family uses it. At Humble Home, we help you choose the design, materials, fabrics, finishes, colours and details that suit your space — then we make the piece for you, deliver it, and install it.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'Visit Humble Home at Dragon Mart 2, International City, Dubai — showrooms GD-01, GD-45 and GC-47 — or call +971 55 485 0711, or email enquiry@humblehomefurniture.com. Book a free visit and consultation. Starting prices are shown with each product; the final price is confirmed by quotation after a free consultation and measurement.',
      },
    ],
  },
  {
    slug: 'home-styling-tips',
    title: 'Home Styling Tips',
    excerpt:
      'Simple home styling tips that work in Dubai homes: start with size, add light and softness, and choose pieces that fit your room and your daily life.',
    image: 'assets/images/post-2-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'Good home styling does not need a lot of decoration. It starts with the right size, the right light, and a few pieces you love — then everything else falls into place.',
      },
      { type: 'heading', text: 'Start with size, not decoration' },
      {
        type: 'paragraph',
        text: 'Measure your room before you buy anything. A sofa that is too big blocks the walkway, a dining table that is too small looks lost, and curtains that are too short make a window look unfinished. At Humble Home, our team visits your space, takes accurate measurements, and understands the requirements firsthand.',
      },
      { type: 'heading', text: 'Add softness with curtains and fabric' },
      {
        type: 'paragraph',
        text: 'Curtains, cushions and a soft sofa change the whole feeling of a room. Light sheers soften strong Dubai daylight, blackout curtains help you sleep, and a fabric in a warm colour makes a room feel lived-in. Choose the fabric in your own light, against your own walls and floor.',
      },
      { type: 'heading', text: 'Keep it simple' },
      {
        type: 'list',
        items: [
          'Choose one main piece for the room — a sofa, a dining table, or a marble table — and build around it.',
          'Keep colours calm and let one or two pieces add character.',
          'Leave empty space. A room with space to walk and breathe looks bigger and calmer.',
          'Add light: a floor lamp, a table lamp, or sheers that let daylight in.',
          'Use comfortable seating and functional storage, so the room works every day, not only for guests.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Styling is personal. Your home should feel like yours — your space, your style. At Humble Home, we focus on delivering elegant furniture collections that blend beauty, quality and everyday function, made for your space.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'Visit Humble Home at Dragon Mart 2, International City, Dubai — showrooms GD-01, GD-45 and GC-47 — or call +971 55 485 0711, or email enquiry@humblehomefurniture.com. Book a free visit and consultation. Starting prices are shown with each product; the final price is confirmed by quotation after a free consultation and measurement.',
      },
    ],
  },
  {
    slug: 'furniture-care-guides',
    title: 'Furniture Care Guides',
    excerpt:
      'How to care for your furniture in Dubai: simple daily care for wood, fabric, leather and marble, so your pieces stay beautiful for years.',
    image: 'assets/images/post-3-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'Caring for your furniture with regular cleaning and proper care helps preserve its beauty, comfort and durability. In Dubai, strong sun, dust and air conditioning are the main things to look out for — a little regular care goes a long way.',
      },
      { type: 'heading', text: 'Wood furniture' },
      {
        type: 'paragraph',
        text: 'Dust wood regularly with a soft, dry cloth. Wipe spills straight away, and keep wood away from direct, strong sun where you can. Use coasters under hot cups and plates, so heat and water do not mark the surface.',
      },
      { type: 'heading', text: 'Fabric sofas and chairs' },
      {
        type: 'paragraph',
        text: 'Vacuum fabric gently and regularly to remove dust. Turn and plump cushions often, so they wear evenly. Blot spills straight away with a clean cloth — do not rub hard. Keep fabric out of strong, direct sun, which can fade colour over time.',
      },
      { type: 'heading', text: 'Leather' },
      {
        type: 'paragraph',
        text: 'Dust leather with a soft, dry cloth and wipe it with a slightly damp cloth when needed. Keep leather away from strong sun and heat, and do not use harsh cleaners. A little regular care keeps leather soft and keeps its finish.',
      },
      { type: 'heading', text: 'Marble and natural stone' },
      {
        type: 'paragraph',
        text: 'Wipe marble with a soft cloth and clean water, and dry it after. Wipe spills straight away, especially tea, coffee and juice, so they do not stain. Use coasters and mats under cups, plates and hot dishes, and do not use harsh or acidic cleaners on stone.',
      },
      {
        type: 'paragraph',
        text: 'With premium-quality craftsmanship, Humble Home furniture is designed to elevate your home with timeless elegance and everyday functionality. Regular care protects that quality — and if you are unsure how to care for a piece, ask us when you visit.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'Visit Humble Home at Dragon Mart 2, International City, Dubai — showrooms GD-01, GD-45 and GC-47 — or call +971 55 485 0711, or email enquiry@humblehomefurniture.com.',
      },
    ],
  },
  {
    slug: 'space-saving-ideas',
    title: 'Space-Saving Ideas',
    excerpt:
      'Space-saving ideas for Dubai apartments and villas: measure first, choose furniture that fits, and use light, storage and curtains to make a small room feel bigger.',
    image: 'assets/images/post-4-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A small room does not need small thinking — it needs the right size and the right plan. When furniture fits the room properly, a small apartment or a small bedroom can feel calm, open and easy to live in.',
      },
      { type: 'heading', text: 'Measure first, then choose' },
      {
        type: 'paragraph',
        text: 'Measure the wall, the floor space, and the doorway before you choose anything. A custom piece made to your measurements uses every centimetre, instead of leaving dead space or blocking a walkway. At Humble Home, our team visits your space, takes accurate measurements, and understands the requirements firsthand.',
      },
      { type: 'heading', text: 'Choose pieces that do more than one job' },
      {
        type: 'list',
        items: [
          'Choose a sofa that fits the wall exactly, with storage underneath if you need it.',
          'Choose a dining table that fits your family, not a bigger one that fills the room.',
          'Use a storage cabinet or cupboard that fits floor to ceiling, so nothing is wasted.',
          'Keep the floor clear — furniture with legs, or wall-mounted pieces, makes a room look bigger.',
          'Use light colours and light sheers, so daylight reaches the whole room.',
        ],
      },
      { type: 'heading', text: 'Use light and curtains well' },
      {
        type: 'paragraph',
        text: 'Light sheers make a small room feel brighter and taller, while still giving privacy in the day. Made-to-measure curtains that hang from ceiling to floor make a window — and the whole room — feel bigger. Keep the window clear, and let the light in.',
      },
      {
        type: 'paragraph',
        text: 'When choosing furniture, focus on quality materials, practical design, and comfort. Premium furniture not only enhances your interior but also creates a relaxing and stylish environment for everyday living.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, we believe every home deserves furniture that combines comfort, beauty, and modern craftsmanship. Our collections are designed to transform your spaces into elegant and functional living environments. Visit us at Dragon Mart 2, International City, Dubai — showrooms GD-01, GD-45 and GC-47 — or call +971 55 485 0711, or email enquiry@humblehomefurniture.com. Starting prices are shown with each product; the final price is confirmed by quotation after a free consultation and measurement.',
      },
    ],
  },
];
