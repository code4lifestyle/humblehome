export interface SeoLandingSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface SeoLandingPage {
  h1: string;
  crumb: string;
  homeCrumb: string;
  rtl?: boolean;
  image?: string;
  imageAlt?: string;
  intro: string[];
  sections: SeoLandingSection[];
  linksHeading: string;
  links: { label: string; link: string }[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  ctaHeading: string;
  ctaText: string;
  whatsappLabel: string;
  whatsappText: string;
  visitHeading: string;
  visitLines: string[];
}

const VISIT_EN = [
  'Humble Home — GD-45 (office) and GD-01 (workshop), Dragon Mart 2, International City, Dubai.',
  'Open 7 days: Sunday–Thursday 10 AM–10 PM; Friday–Saturday 10 AM–11 PM.',
  'WhatsApp / call +971 55 485 0711 · enquiry@humblehomefurniture.com',
];

export const SEO_LANDING_PAGES: Record<string, SeoLandingPage> = {
  majlis: {
    h1: 'Custom Majlis Seating in Dubai',
    crumb: 'Custom Majlis in Dubai',
    homeCrumb: 'Home',
    image: 'assets/images/hh-2-12-600x600.jpg',
    imageAlt: 'Custom majlis seating made by Humble Home in Dubai',
    intro: [
      'Humble Home makes custom majlis seating in Dubai, measured to your room and made to the layout, fabric and cushions you choose. A majlis follows the walls of the room — along two or three sides — so it is planned and made to measure rather than bought ready-made.',
      'Our office is GD-45 and our workshop is GD-01, both in Dragon Mart 2, International City, Dubai. Message us on WhatsApp at +971 55 485 0711 to start with a consultation and measurement.',
    ],
    sections: [
      {
        heading: 'Majlis shapes and layout planning',
        paragraphs: [
          'The layout starts with how the room is used: how many people sit there normally, and how many at a family gathering. From that, the seating is planned to the room — a U shape along three walls for a formal majlis, an L shape for a smaller room, or two facing runs in a long, narrow room.',
          'Every wall run is measured end to end, including corners, columns, windows, door swings and sockets, so the seating sits tight to the walls. Access is checked at the same visit, because long seating is delivered in sections through doorways, corridors and lifts.',
        ],
        list: [
          'U-shaped, L-shaped and facing-run layouts planned to your walls',
          'Seat depth, height and firmness chosen for sitting upright for a long time',
          'Back cushions, arm cushions (bolsters) and matching ottomans',
          'Made-to-measure curtains and a marble coffee table planned in the same room, if you want them',
        ],
      },
      {
        heading: 'Choosing majlis fabric',
        paragraphs: [
          'Fabric sets the look and how the majlis wears. Light fabrics — white, cream, beige, soft grey — feel calm and formal but show marks sooner; a mid-tone or textured fabric hides everyday wear better if children use the room daily. Look at the fabric in the room’s own light, next to the curtain fabric and carpet, so the three largest surfaces read as one design.',
        ],
      },
      {
        heading: 'How ordering works',
        paragraphs: [
          'Consultation, then a site visit and measurement of every wall run, corner and access route. Then layout, seat depth and fabric are selected, and production starts only after you approve the quotation. The finished sections are delivered, fitted tight to the walls and checked with you at handover.',
          'The final price depends on the total length of seating, the layout, the fabric and the cushions and ottomans included, so it is confirmed in a written quotation after measurement. Product pages on this website show “From AED” starting prices; the final price for any piece is confirmed by size, fabric and finish.',
        ],
      },
    ],
    linksHeading: 'Explore more',
    links: [
      { label: 'Guide: Custom Majlis Seating in Dubai', link: '/blog/custom-majlis-seating-dubai' },
      { label: 'Bespoke Furniture in Dubai', link: '/furniture' },
      { label: 'Made-to-Measure Curtains in Dubai', link: '/curtains' },
      { label: 'Marble Furniture in Dubai', link: '/marble' },
      { label: 'Visit Us in Dragon Mart 2', link: '/our-locations' },
    ],
    faqHeading: 'Custom majlis questions',
    faqs: [
      {
        question: 'Does Humble Home make custom majlis seating in Dubai?',
        answer:
          'Yes. Humble Home makes majlis seating to measure in Dubai — planned to your room layout, with your choice of fabric, cushions and ottomans. Our office is GD-45 and our workshop is GD-01 in Dragon Mart 2, International City.',
      },
      {
        question: 'What majlis shapes can be made?',
        answer:
          'U-shaped seating along three walls, L-shaped seating for a smaller room, or two facing runs in a long room. The layout is planned around how many people the room must seat and measured to your walls, corners and door openings.',
      },
      {
        question: 'How much does a custom majlis cost in Dubai?',
        answer:
          'The final price depends on the total length of seating, the layout, the fabric and the cushions included, so it is confirmed in a written quotation after measurement. Message +971 55 485 0711 on WhatsApp to arrange a consultation.',
      },
      {
        question: 'Can curtains and marble be made for the same majlis room?',
        answer:
          'Yes. Made-to-measure curtains and marble pieces such as a coffee table can be planned, quoted and installed in the same room by the same team.',
      },
    ],
    ctaHeading: 'Plan your majlis with us',
    ctaText:
      'Send us your room size and how many people it must seat on WhatsApp, and we will arrange a consultation and measurement.',
    whatsappLabel: 'WhatsApp +971 55 485 0711',
    whatsappText: 'Hello Humble Home, I would like custom majlis seating in Dubai.',
    visitHeading: 'Visit Humble Home',
    visitLines: VISIT_EN,
  },

  'holiday-home': {
    h1: 'Holiday Home Furnishing in Dubai',
    crumb: 'Holiday Home Furnishing',
    homeCrumb: 'Home',
    intro: [
      'Humble Home furnishes holiday homes and short-stay apartments in Dubai with bespoke furniture, made-to-measure curtains and marble — made to the size of each room instead of bought ready-made.',
      'Our scope is furniture, curtains and marble. We do not supply wardrobes or TV units, so those are arranged separately; everything in our scope can be planned, quoted and installed by one team. Our office is GD-45 and our workshop is GD-01, both in Dragon Mart 2, International City, Dubai.',
    ],
    sections: [
      {
        heading: 'What we furnish for a holiday home',
        paragraphs: [
          'Living and dining furniture sized to the room, beds and bedroom furniture, made-to-measure curtains for each window — sheer, blackout or a double layer as the room needs — and marble pieces such as dining tables, coffee tables and consoles.',
          'Because pieces are made to measure, a small apartment does not have to accept furniture that is too large for it, and the same fabric and finish can run through the whole home so the listing photographs read as one design.',
        ],
        list: [
          'Sofas, chairs, dining sets, beds and storage furniture made to size',
          'Made-to-measure curtains, measured, sewn and installed per window',
          'Marble dining tables, coffee tables and consoles',
          'One finish palette across rooms, chosen from real fabric and stone samples',
        ],
      },
      {
        heading: 'How the process works',
        paragraphs: [
          'Consultation — tell us about the property, the rooms and the look you want. Measurement — we measure the rooms and windows so pieces are made to the real space. Making — furniture, curtains and marble are made to the approved sizes, fabrics and finishes. Installation — pieces are delivered, curtains are fitted, and the finished rooms are checked with you.',
          'Product pages on this website show “From AED” starting prices. The final price for a holiday home is confirmed by quotation, based on the size, fabric and finish of each piece.',
        ],
      },
    ],
    linksHeading: 'Explore more',
    links: [
      { label: 'Bespoke Furniture in Dubai', link: '/furniture' },
      { label: 'Made-to-Measure Curtains in Dubai', link: '/curtains' },
      { label: 'Marble Furniture in Dubai', link: '/marble' },
      { label: 'Furnishing a Whole Villa in Dubai', link: '/blog/furnishing-whole-villa-dubai' },
      { label: 'Visit Us in Dragon Mart 2', link: '/our-locations' },
    ],
    faqHeading: 'Holiday home furnishing questions',
    faqs: [
      {
        question: 'Does Humble Home furnish holiday homes and Airbnb-style stays in Dubai?',
        answer:
          'Yes. Humble Home makes bespoke furniture, made-to-measure curtains and marble for holiday homes and short-stay apartments in Dubai, measured to each room and installed by one team.',
      },
      {
        question: 'What is included, and what is not?',
        answer:
          'Our scope is furniture, curtains and marble. Wardrobes and TV units are not part of our scope and are arranged separately.',
      },
      {
        question: 'How does furnishing a holiday home work?',
        answer:
          'Consultation, measurement of the rooms and windows, making to the approved sizes, fabrics and finishes, then delivery and installation, checked with you at the end.',
      },
      {
        question: 'How much does it cost to furnish a holiday home in Dubai?',
        answer:
          'Product pages show “From AED” starting prices, and the final price is confirmed by quotation based on size, fabric and finish. Message +971 55 485 0711 on WhatsApp or email enquiry@humblehomefurniture.com for a quotation.',
      },
    ],
    ctaHeading: 'Furnish your holiday home',
    ctaText:
      'Send us the property size, the rooms and reference pictures if you have them, and we will arrange a consultation and measurement.',
    whatsappLabel: 'WhatsApp +971 55 485 0711',
    whatsappText: 'Hello Humble Home, I would like to furnish a holiday home in Dubai.',
    visitHeading: 'Visit Humble Home',
    visitLines: VISIT_EN,
  },

  hotel: {
    h1: 'Hotel Furniture in Dubai',
    crumb: 'Hotel Furniture',
    homeCrumb: 'Home',
    intro: [
      'Humble Home makes custom furniture, made-to-measure curtains and marble for hotels in Dubai, built to the project’s drawings, sizes, fabrics and finishes — the same specification repeated room after room.',
      'Our office is GD-45 and our workshop is GD-01, both in Dragon Mart 2, International City, Dubai. For a quotation, message +971 55 485 0711 on WhatsApp or email enquiry@humblehomefurniture.com.',
    ],
    sections: [
      {
        heading: 'Hotel FF&E: furniture, curtains and marble',
        paragraphs: [
          'A hotel furniture package — the FF&E schedule — is the room-by-room list of what the hotel needs, with quantities, sizes, materials and finishes for each item. We work from your drawings and finish schedule within our scope: furniture, curtains and marble.',
        ],
        list: [
          'Guest rooms: beds and headboards, bedside tables, tables and chairs, sofas and lounge chairs',
          'Lobby and lounge: sofas, armchairs, coffee tables and console pieces made to size',
          'Restaurants: dining tables, dining chairs and banquette seating',
          'Curtains cut to each window, in the same fabric room after room — sheer, blackout or double layer',
          'Marble dining tables, coffee tables and vanity tops, chosen from the actual slab',
        ],
      },
      {
        heading: 'Quote process for procurement teams',
        paragraphs: [
          'Consultation — the project, room types and quantities, with your drawings or FF&E schedule if you have them. Site visit and measurement of the rooms. Design and selection from real fabric, timber and marble samples. Quotation and approval before production starts. Production to the approved finish schedule, then delivery and installation staged around the fit-out and handover plan, and a final check with you.',
          'Prices are by quotation only, because every hotel project differs in size, material and finish. Ask what the quotation covers — fabric, lining, curtain track and fitting, marble cutouts and edges, delivery and installation — so scopes compare like for like.',
        ],
      },
    ],
    linksHeading: 'Explore more',
    links: [
      { label: 'Guide: Custom Furniture for Hotels in Dubai', link: '/blog/custom-hotel-furniture-dubai' },
      { label: 'Bespoke Furniture in Dubai', link: '/furniture' },
      { label: 'Made-to-Measure Curtains in Dubai', link: '/curtains' },
      { label: 'Marble Furniture in Dubai', link: '/marble' },
      { label: 'Visit Us in Dragon Mart 2', link: '/our-locations' },
    ],
    faqHeading: 'Hotel furniture questions',
    faqs: [
      {
        question: 'What is hotel FF&E?',
        answer:
          'FF&E means furniture, fixtures and equipment — the room-by-room schedule of everything a hotel needs to open, listed with quantities, sizes, materials and finishes.',
      },
      {
        question: 'Does Humble Home make custom furniture for hotels in Dubai?',
        answer:
          'Yes. Humble Home makes custom furniture, made-to-measure curtains and marble in Dubai for hotels and serviced apartments, built to the project’s own drawings, sizes, fabrics and finishes.',
      },
      {
        question: 'How does the quotation process work?',
        answer:
          'Consultation with your drawings or FF&E schedule, site visit and measurement, selection from real samples, then a quotation for approval before production. Delivery and installation are staged around the handover plan.',
      },
      {
        question: 'How much does custom hotel furniture cost in Dubai?',
        answer:
          'Prices are by quotation only, because every project differs in size, material and finish. Contact +971 55 485 0711 on WhatsApp or enquiry@humblehomefurniture.com for a quotation.',
      },
    ],
    ctaHeading: 'Request a hotel quotation',
    ctaText:
      'Send your drawings, FF&E schedule or room list, and we will arrange a consultation and site measurement.',
    whatsappLabel: 'WhatsApp +971 55 485 0711',
    whatsappText: 'Hello Humble Home, I would like a quotation for hotel furniture in Dubai.',
    visitHeading: 'Visit Humble Home',
    visitLines: VISIT_EN,
  },

  ar: {
    h1: 'أثاث وستائر ورخام حسب الطلب في دبي',
    crumb: 'العربية',
    homeCrumb: 'الرئيسية',
    rtl: true,
    intro: [
      'تصنع Humble Home أثاثًا وستائر ورخامًا حسب الطلب في دبي. نصمّم كل قطعة على مقاس غرفتك، ونختار معك القماش والتشطيب، ثم نصنعها ونركّبها.',
      'مكتبنا GD-45 وورشتنا GD-01 في دراغون مارت 2، المدينة العالمية (International City)، دبي. راسلنا على واتساب ‎+971 55 485 0711‎ لحجز استشارة وقياس.',
    ],
    sections: [
      {
        heading: 'خدماتنا',
        paragraphs: [
          'أثاث حسب الطلب: كنب ومجالس وأسرّة وطاولات طعام وكراسٍ تُصنع على مقاس الغرفة. ستائر حسب الطلب: شفافة أو معتمة أو طبقتين، نقيسها ونخيطها ونركّبها لكل نافذة. رخام: طاولات طعام وطاولات قهوة وقطع رخامية من الحجر الطبيعي.',
        ],
        list: [
          'تفصيل مجلس في دبي على مقاس الغرفة وباختيارك للقماش',
          'أثاث حسب الطلب للفلل والشقق وبيوت العطلات والفنادق',
          'ستائر حسب الطلب مع القياس والتركيب',
          'رخام طبيعي لطاولات الطعام والقهوة وغيرها',
        ],
      },
      {
        heading: 'كيف نعمل',
        paragraphs: [
          'نبدأ بالاستشارة، ثم نزور المكان ونأخذ القياسات، ثم تختار القماش والتشطيب، وبعد موافقتك على عرض السعر نبدأ التصنيع، ثم نوصّل ونركّب ونراجع العمل معك. السعر النهائي يُؤكَّد في عرض سعر مكتوب حسب المقاس والقماش والتشطيب.',
        ],
      },
      {
        heading: 'موقعنا وأوقات العمل',
        paragraphs: [
          'العنوان: GD-45 (المكتب) وGD-01 (الورشة)، دراغون مارت 2، المدينة العالمية، دبي. أوقات العمل: الأحد إلى الخميس من 10 صباحًا إلى 10 مساءً، والجمعة والسبت من 10 صباحًا إلى 11 مساءً.',
        ],
      },
    ],
    linksHeading: 'صفحات بالإنجليزية',
    links: [
      { label: 'الأثاث حسب الطلب (بالإنجليزية)', link: '/furniture' },
      { label: 'الستائر حسب الطلب (بالإنجليزية)', link: '/curtains' },
      { label: 'الرخام (بالإنجليزية)', link: '/marble' },
      { label: 'تفصيل مجلس في دبي (بالإنجليزية)', link: '/custom-majlis-dubai' },
      { label: 'موقعنا في دراغون مارت 2 (بالإنجليزية)', link: '/our-locations' },
      { label: 'تواصل معنا (بالإنجليزية)', link: '/contact-us' },
    ],
    faqHeading: 'أسئلة شائعة',
    faqs: [
      {
        question: 'هل تصنعون أثاثًا وستائر ورخامًا حسب الطلب في دبي؟',
        answer:
          'نعم. تصنع Humble Home الأثاث والستائر والرخام حسب الطلب في دبي، على مقاس غرفتك وباختيارك للقماش والتشطيب.',
      },
      {
        question: 'أين موقعكم في دبي؟',
        answer:
          'مكتبنا GD-45 وورشتنا GD-01 في دراغون مارت 2، المدينة العالمية (International City)، دبي.',
      },
      {
        question: 'كيف أحصل على عرض سعر؟',
        answer:
          'راسلنا على واتساب ‎+971 55 485 0711‎ أو بالبريد enquiry@humblehomefurniture.com، وسنرتّب استشارة وقياسًا. السعر النهائي يُؤكَّد في عرض سعر مكتوب حسب المقاس والقماش والتشطيب.',
      },
      {
        question: 'ما أوقات العمل؟',
        answer:
          'الأحد إلى الخميس من 10 صباحًا إلى 10 مساءً، والجمعة والسبت من 10 صباحًا إلى 11 مساءً.',
      },
    ],
    ctaHeading: 'ابدأ طلبك',
    ctaText: 'راسلنا على واتساب وأخبرنا بما تحتاجه، وسنرتّب استشارة وقياسًا.',
    whatsappLabel: 'واتساب ‎+971 55 485 0711‎',
    whatsappText: 'مرحبًا Humble Home، أرغب في أثاث حسب الطلب في دبي.',
    visitHeading: 'زورونا',
    visitLines: [
      'Humble Home — GD-45 (المكتب) وGD-01 (الورشة)، دراغون مارت 2، المدينة العالمية، دبي.',
      'الأحد إلى الخميس: 10 صباحًا – 10 مساءً؛ الجمعة والسبت: 10 صباحًا – 11 مساءً.',
      'واتساب / اتصال ‎+971 55 485 0711‎ · enquiry@humblehomefurniture.com',
    ],
  },
};
