/**
 * Long-form content for the three collection pages (/furniture, /curtains, /marble),
 * added for the RuleTheRank audit (Dec 2026): the pages were thin product grids
 * (~277 words) with one-word headings. Each page now carries 900+ words of real
 * service content, FAQs (also emitted as FAQPage JSON-LD) and a WhatsApp quote
 * call-to-action.
 *
 * True facts only — bespoke custom furniture, curtains and marble; Dragon Mart 2
 * showrooms GD-01, GD-45 and GC-47; free consultation and measurement; delivery
 * and installation; open 7 days; phone +971 55 485 0711. No invented prices,
 * discounts, lead times or project claims. Prices are always by written quotation
 * after a free consultation and measurement.
 */

export interface CategoryContentSection {
  heading: string;
  paragraphs: string[];
}

export interface CategoryContentFaq {
  question: string;
  answer: string;
}

export interface CategoryContentLink {
  label: string;
  href: string;
}

export interface CategoryContent {
  slug: 'furniture' | 'curtains' | 'marble';
  /** Keyword heading shown as the page H1. */
  h1: string;
  eyebrow: string;
  introTitle: string;
  introText: string;
  sections: CategoryContentSection[];
  faqs: CategoryContentFaq[];
  /** Internal links to relevant blog guides, the other collections and /our-locations. */
  links: CategoryContentLink[];
  /** WhatsApp quote link, prefilled per collection. */
  whatsappHref: string;
  whatsappText: string;
}

const SHOWROOMS =
  'Visit us at Dragon Mart 2, International City, Dubai — our office is GD-45 and our workshop is GD-01. We are open 7 days: Sunday to Thursday 10:00–22:00, Friday and Saturday 10:00–23:00. Call +971 55 485 0711 or email enquiry@humblehomefurniture.com.';

export const CATEGORY_CONTENT: Record<'furniture' | 'curtains' | 'marble', CategoryContent> = {
  furniture: {
    slug: 'furniture',
    h1: 'Custom Furniture in Dubai',
    eyebrow: 'Bespoke Furniture',
    introTitle: 'Made for Your Space',
    introText:
      'Humble Home makes bespoke furniture in Dubai to your size, fabric and finish — sofas, beds, dining sets and storage, designed and made to order. Prices on this page are shown as “From AED” starting prices; your final price depends on size, fabric and finish and is confirmed in a written quotation after a free consultation and measurement. Visit our office at GD-45 or workshop at GD-01, Dragon Mart 2, International City, Dubai — open Sunday–Thursday 10:00–22:00 and Friday–Saturday 10:00–23:00 — or call +971 55 485 0711.',
    sections: [
      {
        heading: 'Furniture made for your home, not for a warehouse shelf',
        paragraphs: [
          'A ready-made piece comes in a fixed size, a fixed colour and a fixed shape. It either fits your room or it does not — and in Dubai homes, where living rooms are often open-plan, long and narrow, or built around a full-height window, “almost fits” is not good enough. A sofa that is 20 cm too long blocks a walkway. A dining table that is too wide leaves no room to pull out a chair. Custom furniture starts from your room instead, so the piece is made for the space it will live in.',
          'That is what Humble Home does. We design and make bespoke furniture in Dubai — sofas, beds, dining sets, storage and full room designs — to your measurements, your fabric, your finish and your style. Every piece is made to order in our own workshop, so you choose the size, the shape, the materials and the details, and the finished piece belongs in your home in a way no ready-made item can.',
        ],
      },
      {
        heading: 'How custom furniture works at Humble Home',
        paragraphs: [
          'It starts with a free consultation. Tell us what you need — a sofa for the family room, a bed with storage, a dining set for eight — and our team visits your space, takes accurate measurements and understands the requirements firsthand. We look at the room, the light, the doorway and the lift it must pass through, and the furniture it must sit with.',
          'Then you choose the design, materials, fabrics, finishes, colours and details with our team. You receive a clear written quotation based on your selected design and materials, and you approve it before production starts. Once approved, the piece is made in our workshop and then delivered and installed in your home by our team. You deal with one team from the first visit to the finished room.',
        ],
      },
      {
        heading: 'Sofas, beds, dining sets and storage',
        paragraphs: [
          'Sofas are the heart of most living rooms, and the most personal piece of furniture in the home. A straight two- or three-seater suits a normal living room wall; an L-shape or corner sofa suits an open-plan family room where several people sit together; a modular or sectional sofa suits a large room and can be moved around; a sofa with a chaise suits anyone who likes to stretch out. Think about who sits there every day, not only guests — a family room sofa and a formal majlis sofa are used very differently.',
          'Beds, dining sets and storage are made the same way, to your size. A bed can be made with the storage you need underneath; a dining table can be made to seat your family comfortably with room to move around it; storage can be built to fit a wall exactly, instead of leaving gaps on either side. Full room designs bring it together, so the sofa, tables and storage in one room share the same materials, finishes and style.',
        ],
      },
      {
        heading: 'Materials, fabrics and finishes you can choose',
        paragraphs: [
          'Dubai homes need furniture that handles daily use, strong light and air conditioning. That is why the choice of materials matters as much as the design. Choose the fabric in your own light, against your own walls and floor, not only in a showroom: a soft fabric like velvet or boucle for a formal room, a practical woven fabric for daily family use, or leather for a piece that should age well.',
          'Before you order, ask what is inside the piece, not only what it looks like. What is the frame made of? What foam and filling is used, and how firm is it? How is it stitched and finished? A piece that looks good on day one should still sit well after a year. Our team talks you through the frame, foam, stitching and finish for your piece, so you know what you are buying before production starts.',
        ],
      },
      {
        heading: 'Made for Dubai homes and Dubai life',
        paragraphs: [
          'Dubai homes ask a lot of their furniture. Open-plan living rooms need pieces that define a sitting area without blocking the room. Family rooms need fabric and finishes that stand up to children, guests and everyday use. Formal rooms and majlis seating need a different look again — more formal, more detailed, made for receiving people.',
          'Strong sun through large windows fades some fabrics and finishes faster than others, and air conditioning changes how a room feels through the day. We help you choose materials with all of that in mind, so the piece you order is right for the room it will live in, not only for the showroom it was chosen in.',
        ],
      },
      {
        heading: 'Visit us at Dragon Mart 2, International City',
        paragraphs: [
          SHOWROOMS,
          'If you are not sure where to start, start with a visit. Walk through, sit on the pieces, feel the fabrics and talk to the team about your room. Bring your room measurements and a photo of the space if you have them — it makes the free consultation faster and the quotation more accurate. You can also message us on WhatsApp first and send photos of your room; we will take it from there.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does custom furniture cost in Dubai?',
        answer:
          'Prices on this page are “From AED” starting prices. Every piece is then priced by written quotation, because it is made to your size, fabric and finish. It starts with a free consultation and measurement, after which you receive a clear written quotation based on your selected design and materials. You approve the quotation before production starts, so there are no surprises. Message us on WhatsApp with your room size and what you need, and we will take it from there.',
      },
      {
        question: 'How long does custom furniture take?',
        answer:
          'It depends on the design, the materials and the size of the piece. The timing is confirmed in your written quotation after the free consultation and measurement, once the design and materials are chosen. We do not start production until you have approved the quotation.',
      },
      {
        question: 'Do you deliver and install the furniture?',
        answer:
          'Yes. Your piece is delivered and installed in your home by our team. We check the doorway, lift and stairs it must pass through during the measurement visit, so the finished piece reaches its room without a problem.',
      },
      {
        question: 'Can I choose my own fabric, colour and finish?',
        answer:
          'Yes — that is the point of custom furniture. You choose the size, shape, materials, fabrics, finishes, colours and details with our team. We recommend choosing fabric in your own light, against your own walls and floor, and we help you match it to the way the room is used every day.',
      },
      {
        question: 'Do I need to visit the showroom first?',
        answer:
          'No. You can book a free consultation and our team will visit your space, take accurate measurements and understand what you need. Or visit us at Dragon Mart 2, International City, Dubai — office GD-45, workshop GD-01 — open 7 days. You can also start on WhatsApp by sending photos of your room.',
      },
      {
        question: 'Where can I see custom furniture in Dubai?',
        answer:
          'At Humble Home in Dragon Mart 2, International City, Dubai — our office is GD-45 and our workshop is GD-01. We are open 7 days: Sunday to Thursday 10:00–22:00, Friday and Saturday 10:00–23:00. Call +971 55 485 0711 or email enquiry@humblehomefurniture.com before you come if you want to discuss a specific piece.',
      },
    ],
    links: [
      { label: 'Custom sofa guide: choosing size, fabric and shape', href: '/blog/custom-sofa-dubai-choosing-size-fabric-shape' },
      { label: 'Custom majlis seating in Dubai', href: '/blog/custom-majlis-seating-dubai' },
      { label: 'Custom beds in Dubai', href: '/blog/custom-beds-dubai' },
      { label: 'Custom dining tables in Dubai', href: '/blog/custom-dining-tables-dubai' },
      { label: 'Custom coffee tables in Dubai', href: '/blog/custom-coffee-tables-dubai' },
      { label: 'Made-to-measure curtains in Dubai', href: '/curtains' },
      { label: 'Marble furniture and natural stone in Dubai', href: '/marble' },
      { label: 'Visit us at Dragon Mart 2, International City', href: '/our-locations' },
    ],
    whatsappHref:
      'https://wa.me/971554850711?text=Hello%20Humble%20Home%2C%20I%20would%20like%20a%20quote%20for%20custom%20furniture.',
    whatsappText:
      'Send us your room size and a photo on WhatsApp, and we will come back with the next steps and a clear written quotation.',
  },
  curtains: {
    slug: 'curtains',
    h1: 'Custom Curtains in Dubai',
    eyebrow: 'Curtains',
    introTitle: 'Made to Measure. Made for Your Home.',
    introText:
      'Humble Home makes made-to-measure curtains in Dubai — sheer, blackout, wave, roller and pleated — measured, sewn and installed by our own team. Prices on this page are shown as “From AED” starting prices; your final price depends on size, fabric and finish and is confirmed in a written quotation after a free consultation and measurement. Visit our office at GD-45 or workshop at GD-01, Dragon Mart 2, International City, Dubai — open Sunday–Thursday 10:00–22:00 and Friday–Saturday 10:00–23:00 — or call +971 55 485 0711.',
    sections: [
      {
        heading: 'Curtains that fit your windows — and your room',
        paragraphs: [
          'Ready-made curtains come in fixed drops and fixed widths. They either cover your window or they do not — and in Dubai homes, where windows are often full-height, very wide, or shaped around a bay or an arch, “almost” leaves gaps at the sides, fabric pooling on the floor, or a heading that does not sit right. Made-to-measure curtains are cut and sewn for your exact window, so they hang properly from the first day.',
          'That is what Humble Home does. We make custom curtains in Dubai for living rooms, bedrooms, majlis seating and full villas — measured, sewn and installed by our own team. You choose the fabric, the heading, the lining and the finish, and the curtains are made for your windows, your interior style and the way you live in the room.',
        ],
      },
      {
        heading: 'Sheer, blackout, wave, roller and pleated',
        paragraphs: [
          'Sheer curtains soften strong daylight and give privacy without shutting the room in — right for a living room with a good view, or a room that needs light all day. Blackout curtains block the light for bedrooms, so the room stays dark and cool for sleep. Layered curtains combine the two: sheers for the day, blackout behind them for the night.',
          'The heading changes how the curtain hangs and how the room feels. Wave curtains fall in soft, even folds and suit modern rooms and full-height windows. Pleated curtains give a more formal, tailored look. Roller curtains are a clean, simple option where a full curtain is not needed. Our team shows you each option in the showroom and helps you choose the one that suits your window and your room.',
        ],
      },
      {
        heading: 'How made-to-measure curtains work',
        paragraphs: [
          'It starts with a free consultation and measurement. Our team visits your space, measures every window accurately — width, drop, and the space the curtain needs to stack back into — and looks at the light, the wall and the furniture the curtains must sit with.',
          'Then you choose the fabric, heading, lining and finish with our team. You receive a clear written quotation based on your selected design and materials, and you approve it before anything is made. The curtains are then sewn to your measurements and installed in your home by our team, so they hang properly from day one.',
        ],
      },
      {
        heading: 'Choosing fabric for Dubai light and living',
        paragraphs: [
          'Dubai light is strong, and it shapes every curtain choice. A south-facing window needs fabric that handles long hours of sun without fading. A bedroom needs blackout or a good lining for sleep. A living room with a view needs sheers that keep the view and soften the glare. A formal majlis needs a heavier fabric with a richer fall.',
          'Think about how the room is used every day, not only how it looks. Daily family rooms need fabric that is easy to live with and easy to clean. Rooms with air conditioning need curtains that hang well in moving air and do not billow. Choose the fabric against your own walls and floor, in your own light — that is why we help you choose in your home as well as in the showroom.',
        ],
      },
      {
        heading: 'Curtains for every room in the home',
        paragraphs: [
          'Living rooms need curtains that frame the window and finish the room, without shutting out the light you want during the day. Bedrooms need darkness and privacy for sleep. A majlis needs a formal, welcoming look. Dining rooms and entrance halls need curtains that suit the height and shape of the window, and the furniture around it.',
          'For a full villa or an apartment, one team measuring and making every curtain keeps the fabric, heading and finish consistent from room to room, so the home feels planned rather than pieced together. That is how we work: one consultation, one measurement visit, one team from the first window to the last.',
        ],
      },
      {
        heading: 'Visit us at Dragon Mart 2, International City',
        paragraphs: [
          SHOWROOMS,
          'If you are not sure where to start, start with a visit. See the fabrics, feel the weight of the cloth, and see how each heading hangs. Bring your window measurements and a photo of the room if you have them — it makes the free consultation faster and the quotation more accurate. You can also message us on WhatsApp first and send photos of your windows; we will take it from there.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much do custom curtains cost in Dubai?',
        answer:
          'Prices on this page are “From AED” starting prices. Every set is then priced by written quotation, because it is made to your window size, fabric and finish. It starts with a free consultation and measurement, after which you receive a clear written quotation based on your selected design and materials. You approve the quotation before anything is made. Message us on WhatsApp with your window size and what you need, and we will take it from there.',
      },
      {
        question: 'How do I measure my windows for curtains?',
        answer:
          'You do not need to. Our team visits your space and measures every window accurately as part of the free consultation — width, drop, and the space the curtain needs to stack back into. If you want a rough idea first, measure the width of the window and the drop from the rail or track to the floor, and send the numbers to us on WhatsApp.',
      },
      {
        question: 'Which curtains are best for blocking Dubai sun?',
        answer:
          'Blackout curtains, or curtains with a blackout lining, block the most light and help keep a bedroom dark and cool. Sheers alone will not block the sun — they soften it. For most living rooms, layered curtains work best: sheers for the day and blackout behind them for the night. Our team will recommend the right combination for each window.',
      },
      {
        question: 'Do you install the curtains as well?',
        answer:
          'Yes. We measure, sew and install your curtains. Our team fits them in your home, so they hang properly from day one — the right drop, the right fullness, and the heading sitting as it should.',
      },
      {
        question: 'Can the curtains match my furniture and room?',
        answer:
          'Yes. You choose the fabric, colour, heading, lining and finish with our team, and we help you match them to your walls, floor and furniture. Bring a photo of the room, or a fabric sample from your sofa or cushions, and we will work from that.',
      },
      {
        question: 'Where can I see curtain fabrics in Dubai?',
        answer:
          'At Humble Home in Dragon Mart 2, International City, Dubai — our office is GD-45 and our workshop is GD-01. See the fabrics and how each heading hangs, then book a free measurement at your home. We are open 7 days: Sunday to Thursday 10:00–22:00, Friday and Saturday 10:00–23:00. Call +971 55 485 0711 or email enquiry@humblehomefurniture.com.',
      },
    ],
    links: [
      { label: 'Made-to-measure curtains in Dubai: guide', href: '/blog/made-to-measure-curtains-dubai' },
      { label: 'Furnishing a whole villa in Dubai', href: '/blog/furnishing-whole-villa-dubai' },
      { label: 'Bespoke furniture in Dubai', href: '/furniture' },
      { label: 'Marble furniture and natural stone in Dubai', href: '/marble' },
      { label: 'Visit us at Dragon Mart 2, International City', href: '/our-locations' },
    ],
    whatsappHref:
      'https://wa.me/971554850711?text=Hello%20Humble%20Home%2C%20I%20would%20like%20a%20quote%20for%20custom%20curtains.',
    whatsappText:
      'Send us your window size and a photo on WhatsApp, and we will come back with the next steps and a clear written quotation.',
  },
  marble: {
    slug: 'marble',
    h1: 'Marble in Dubai',
    eyebrow: 'Marble & Natural Stone',
    introTitle: 'Naturally Unique',
    introText:
      'Humble Home makes marble furniture and natural stone pieces in Dubai — tables, kitchen islands, consoles and surfaces — cut and finished to your size from a slab you choose with our team. Prices on this page are shown as “From AED” starting prices; your final price depends on size, stone and finish and is confirmed in a written quotation after a free consultation and measurement. Visit our office at GD-45 or workshop at GD-01, Dragon Mart 2, International City, Dubai — open Sunday–Thursday 10:00–22:00 and Friday–Saturday 10:00–23:00 — or call +971 55 485 0711.',
    sections: [
      {
        heading: 'Natural stone, chosen slab by slab',
        paragraphs: [
          'Marble is a natural material, formed over millions of years. Its veining, its colour and its pattern are different in every slab — no two pieces of natural stone are exactly alike. That is what makes a marble table or a marble surface different from anything made in a factory: the piece in your home is the only one like it.',
          'Humble Home works with carefully selected marble and natural stone for furniture, surfaces and statement pieces in Dubai. You choose the slab with our team, so you see the veining and the colour you are buying before anything is cut. The piece is then made to your size and finished for your home.',
        ],
      },
      {
        heading: 'Marble tables, kitchen islands, consoles and surfaces',
        paragraphs: [
          'A marble dining table or coffee table is the centrepiece of a room — the veining does the decorating, and the stone brings a weight and a coolness that no other material has. A marble kitchen island turns the working heart of the kitchen into its best-looking feature. A console in an entrance hall makes the first thing a guest sees a statement in itself.',
          'Because every slab is different, every piece is made to order. A table can be made to seat your family, an island to fit your kitchen, a console to fit a wall exactly. The size, the edge and the finish are chosen with you, so the finished piece fits the room it was made for.',
        ],
      },
      {
        heading: 'How a marble piece is made',
        paragraphs: [
          'It starts with a free consultation. Tell us what you need — a dining table, a kitchen island, a console, a surface — and our team visits your space, takes accurate measurements and understands what the piece must do. Then you choose the slab, the size, the edge and the finish with our team.',
          'You receive a clear written quotation based on your selected stone and design, and you approve it before anything is made. The stone is then cut and finished to your size and installed in your home by our team. You deal with one team from the first visit to the finished piece.',
        ],
      },
      {
        heading: 'Living with marble',
        paragraphs: [
          'Marble is a natural material, and slight variations are normal — in colour, in veining, and in the way the stone takes a finish. That variation is part of its character, and it is why no two marble pieces look the same.',
          'It is also a material that rewards a little care. Wipe up spills when they happen, use coasters under glasses and hot dishes, and clean with a soft cloth. With that, a marble piece keeps its look for years and ages with the home around it. Our team talks you through care for your stone when it is installed.',
        ],
      },
      {
        heading: 'Marble for kitchens, living rooms and entrances',
        paragraphs: [
          'In the kitchen, marble works as an island or a worktop surface — cool to the touch, hard-wearing, and the natural veining makes the kitchen feel finished rather than fitted. In the living room, a marble coffee table or dining table anchors the room and pairs well with wood, fabric and leather around it.',
          'In an entrance hall, a marble console gives a small space a finished, welcoming feel with very little furniture. Because the stone is the decoration, a marble piece suits rooms that are otherwise simple — it does not need much around it to look right.',
        ],
      },
      {
        heading: 'Visit us at Dragon Mart 2, International City',
        paragraphs: [
          SHOWROOMS,
          'If you are not sure where to start, start with a visit. See the stone, feel the finish, and talk to the team about your room. Bring your measurements and a photo of the space if you have them — it makes the free consultation faster and the quotation more accurate. You can also message us on WhatsApp first and send photos of your room; we will take it from there.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a marble table cost in Dubai?',
        answer:
          'Prices on this page are “From AED” starting prices. Every piece is then priced by written quotation, because it depends on the stone you choose, the size and the finish. It starts with a free consultation and measurement, after which you receive a clear written quotation based on your selected stone and design. You approve the quotation before anything is made. Message us on WhatsApp with your size and what you need, and we will take it from there.',
      },
      {
        question: 'Is every marble piece really different?',
        answer:
          'Yes. Marble is a natural material, and no two slabs are exactly alike — the veining, colour and pattern are different in every piece. You choose your slab with our team, so you see the exact stone your piece will be made from before it is cut.',
      },
      {
        question: 'Does marble stain or scratch easily?',
        answer:
          'Marble is a natural stone, so it needs a little care: wipe up spills when they happen, use coasters under glasses and hot dishes, and clean with a soft cloth. Slight variations in the stone are normal. Our team talks you through care for your stone when it is installed.',
      },
      {
        question: 'Do you deliver and install marble pieces?',
        answer:
          'Yes. Your piece is delivered and installed in your home by our team. We check the doorway, lift and stairs it must pass through during the measurement visit, so a heavy stone piece reaches its room safely.',
      },
      {
        question: 'Can marble be made to my size?',
        answer:
          'Yes — that is the point of working with natural stone to order. A table, island, console or surface is cut and finished to your size, so it fits the room it was made for instead of leaving gaps or blocking a walkway.',
      },
      {
        question: 'Where can I see marble slabs in Dubai?',
        answer:
          'At Humble Home in Dragon Mart 2, International City, Dubai — our office is GD-45 and our workshop is GD-01. You choose your slab with our team, so you see the veining and colour before anything is cut. We are open 7 days: Sunday to Thursday 10:00–22:00, Friday and Saturday 10:00–23:00. Call +971 55 485 0711 or email enquiry@humblehomefurniture.com.',
      },
    ],
    links: [
      { label: 'Custom marble furniture in Dubai: guide', href: '/blog/custom-marble-furniture-dubai' },
      { label: 'Custom coffee tables in Dubai', href: '/blog/custom-coffee-tables-dubai' },
      { label: 'Custom dining tables in Dubai', href: '/blog/custom-dining-tables-dubai' },
      { label: 'Bespoke furniture in Dubai', href: '/furniture' },
      { label: 'Made-to-measure curtains in Dubai', href: '/curtains' },
      { label: 'Visit us at Dragon Mart 2, International City', href: '/our-locations' },
    ],
    whatsappHref:
      'https://wa.me/971554850711?text=Hello%20Humble%20Home%2C%20I%20would%20like%20a%20quote%20for%20marble.',
    whatsappText:
      'Send us your size and a photo on WhatsApp, and we will come back with the next steps and a clear written quotation.',
  },
};
