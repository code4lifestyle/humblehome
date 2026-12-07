import { BlogCategory, BlogPost, BlogTag } from '../models';

/*
 * Blog content of the original Livora site: 4 of its 6 posts, extracted from the static mirror and kept verbatim
 * (titles, excerpts, dates and the placeholder article text). The originals share the same article text and carry
 * no author; each post nevertheless owns its body so they can diverge.
 */

export const BLOG_CATEGORIES: BlogCategory[] = [{ slug: 'uncategorized', name: 'Uncategorized' }];

export const BLOG_TAGS: BlogTag[] = [
  { slug: 'luxury', name: 'Luxury' },
  { slug: 'performance', name: 'Performance' },
  { slug: 'quality', name: 'Quality' },
];

/**
 * Newest first, in the order of the original blog page. All posts are dated June 22, 2026, so BlogService keeps this
 * order for equal dates — except the first entry below, a new original Humble Home post dated 2026-12-07
 * ("Custom Sofa in Dubai"), written for Humble Home's own services. It is not part of the original Livora set.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'custom-sofa-dubai-choosing-size-fabric-shape',
    title: 'Custom Sofa in Dubai: How to Choose the Right Size, Fabric and Shape for Your Living Room',
    excerpt:
      'Choosing a custom sofa in Dubai? Measure your room, pick the right shape and fabric, and order in the right steps — free consultation and site measurement at Humble Home, Dragon Mart 2.',
    image: 'assets/images/collection-furniture.jpg',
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
        text: 'Yes. Humble Home delivers and installs your pieces, ensuring they fit and finish beautifully, then completes a final handover. Visit us at Dragon Mart 2, International City, Dubai — showrooms GD-01, GD-45 and GC-47 — or call +971 55 485 0711, or email enquiry@humblehomefurniture.com. Prices are by quotation after a free consultation and measurement.',
      },
    ],
  },
  {
    slug: 'modern-interior-trends',
    title: 'Modern Interior Trends',
    excerpt: 'A watch is far more than a simple tool for telling time […]',
    image: 'assets/images/post-1-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A watch is far more than a simple tool for telling time — it represents craftsmanship, precision, and personal style. Whether it’s a luxury timepiece passed down through generations or a modern watch worn daily, each piece carries its own value and significance. Over time, however, even the finest watches can lose their accuracy and appearance if not properly maintained.',
      },
      {
        type: 'paragraph',
        text: 'Maintaining your watch is not just about preserving its look, but also about protecting the intricate mechanisms that keep it running smoothly. From delicate internal components to the exterior finish, every part requires attention to ensure long-term reliability. A well-maintained watch not only performs better but also retains its elegance and durability over the years.',
      },
      {
        type: 'paragraph',
        text: 'Caring for your furniture with regular cleaning and proper maintenance helps preserve its beauty, comfort, and durability. With premium-quality craftsmanship, Humble Home furniture is designed to elevate your home with timeless elegance and everyday functionality.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'A well-designed home creates a welcoming and relaxing atmosphere for family and guests. Whether you prefer modern minimalism or luxurious interiors, selecting the right furniture enhances both style and comfort. At Humble Home, we focus on delivering elegant furniture collections that perfectly blend aesthetics, quality, and functionality.',
      },
      { type: 'heading', text: 'Create living space' },
      {
        type: 'paragraph',
        text: 'When choosing furniture, focus on quality materials, practical design, and comfort. Premium furniture not only enhances your interior but also creates a relaxing and stylish environment for everyday living.',
      },
      {
        type: 'list',
        items: [
          'Choose durable furniture crafted with premium-quality materials.',
          'Keep furniture clean and protected to maintain its elegant finish.',
          'Select modern designs that match your home interior beautifully.',
          'Use comfortable seating and functional storage for better living.',
          'Add stylish décor elements to create a warm and inviting atmosphere.',
        ],
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, we believe every home deserves furniture that combines comfort, beauty, and modern craftsmanship. Our collections are designed to transform your spaces into elegant and functional living environments.',
      },
    ],
  },
  {
    slug: 'home-styling-tips',
    title: 'Home Styling Tips',
    excerpt: 'A watch is far more than a simple tool for telling time […]',
    image: 'assets/images/post-2-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A watch is far more than a simple tool for telling time — it represents craftsmanship, precision, and personal style. Whether it’s a luxury timepiece passed down through generations or a modern watch worn daily, each piece carries its own value and significance. Over time, however, even the finest watches can lose their accuracy and appearance if not properly maintained.',
      },
      {
        type: 'paragraph',
        text: 'Maintaining your watch is not just about preserving its look, but also about protecting the intricate mechanisms that keep it running smoothly. From delicate internal components to the exterior finish, every part requires attention to ensure long-term reliability. A well-maintained watch not only performs better but also retains its elegance and durability over the years.',
      },
      {
        type: 'paragraph',
        text: 'Caring for your furniture with regular cleaning and proper maintenance helps preserve its beauty, comfort, and durability. With premium-quality craftsmanship, Humble Home furniture is designed to elevate your home with timeless elegance and everyday functionality.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'A well-designed home creates a welcoming and relaxing atmosphere for family and guests. Whether you prefer modern minimalism or luxurious interiors, selecting the right furniture enhances both style and comfort. At Humble Home, we focus on delivering elegant furniture collections that perfectly blend aesthetics, quality, and functionality.',
      },
      { type: 'heading', text: 'Create living space' },
      {
        type: 'paragraph',
        text: 'When choosing furniture, focus on quality materials, practical design, and comfort. Premium furniture not only enhances your interior but also creates a relaxing and stylish environment for everyday living.',
      },
      {
        type: 'list',
        items: [
          'Choose durable furniture crafted with premium-quality materials.',
          'Keep furniture clean and protected to maintain its elegant finish.',
          'Select modern designs that match your home interior beautifully.',
          'Use comfortable seating and functional storage for better living.',
          'Add stylish décor elements to create a warm and inviting atmosphere.',
        ],
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, we believe every home deserves furniture that combines comfort, beauty, and modern craftsmanship. Our collections are designed to transform your spaces into elegant and functional living environments.',
      },
    ],
  },
  {
    slug: 'furniture-care-guides',
    title: 'Furniture Care Guides',
    excerpt: 'A watch is far more than a simple tool for telling time […]',
    image: 'assets/images/post-3-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A watch is far more than a simple tool for telling time — it represents craftsmanship, precision, and personal style. Whether it’s a luxury timepiece passed down through generations or a modern watch worn daily, each piece carries its own value and significance. Over time, however, even the finest watches can lose their accuracy and appearance if not properly maintained.',
      },
      {
        type: 'paragraph',
        text: 'Maintaining your watch is not just about preserving its look, but also about protecting the intricate mechanisms that keep it running smoothly. From delicate internal components to the exterior finish, every part requires attention to ensure long-term reliability. A well-maintained watch not only performs better but also retains its elegance and durability over the years.',
      },
      {
        type: 'paragraph',
        text: 'Caring for your furniture with regular cleaning and proper maintenance helps preserve its beauty, comfort, and durability. With premium-quality craftsmanship, Humble Home furniture is designed to elevate your home with timeless elegance and everyday functionality.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'A well-designed home creates a welcoming and relaxing atmosphere for family and guests. Whether you prefer modern minimalism or luxurious interiors, selecting the right furniture enhances both style and comfort. At Humble Home, we focus on delivering elegant furniture collections that perfectly blend aesthetics, quality, and functionality.',
      },
      { type: 'heading', text: 'Create living space' },
      {
        type: 'paragraph',
        text: 'When choosing furniture, focus on quality materials, practical design, and comfort. Premium furniture not only enhances your interior but also creates a relaxing and stylish environment for everyday living.',
      },
      {
        type: 'list',
        items: [
          'Choose durable furniture crafted with premium-quality materials.',
          'Keep furniture clean and protected to maintain its elegant finish.',
          'Select modern designs that match your home interior beautifully.',
          'Use comfortable seating and functional storage for better living.',
          'Add stylish décor elements to create a warm and inviting atmosphere.',
        ],
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, we believe every home deserves furniture that combines comfort, beauty, and modern craftsmanship. Our collections are designed to transform your spaces into elegant and functional living environments.',
      },
    ],
  },
  {
    slug: 'space-saving-ideas',
    title: 'Space-Saving Ideas',
    excerpt: 'A watch is far more than a simple tool for telling time […]',
    image: 'assets/images/post-4-1024x576.jpg',
    date: '2026-06-22',
    categories: ['uncategorized'],
    tags: ['luxury', 'performance', 'quality'],
    body: [
      {
        type: 'paragraph',
        text: 'A watch is far more than a simple tool for telling time — it represents craftsmanship, precision, and personal style. Whether it’s a luxury timepiece passed down through generations or a modern watch worn daily, each piece carries its own value and significance. Over time, however, even the finest watches can lose their accuracy and appearance if not properly maintained.',
      },
      {
        type: 'paragraph',
        text: 'Maintaining your watch is not just about preserving its look, but also about protecting the intricate mechanisms that keep it running smoothly. From delicate internal components to the exterior finish, every part requires attention to ensure long-term reliability. A well-maintained watch not only performs better but also retains its elegance and durability over the years.',
      },
      {
        type: 'paragraph',
        text: 'Caring for your furniture with regular cleaning and proper maintenance helps preserve its beauty, comfort, and durability. With premium-quality craftsmanship, Humble Home furniture is designed to elevate your home with timeless elegance and everyday functionality.',
        quote: true,
      },
      {
        type: 'paragraph',
        text: 'A well-designed home creates a welcoming and relaxing atmosphere for family and guests. Whether you prefer modern minimalism or luxurious interiors, selecting the right furniture enhances both style and comfort. At Humble Home, we focus on delivering elegant furniture collections that perfectly blend aesthetics, quality, and functionality.',
      },
      { type: 'heading', text: 'Create living space' },
      {
        type: 'paragraph',
        text: 'When choosing furniture, focus on quality materials, practical design, and comfort. Premium furniture not only enhances your interior but also creates a relaxing and stylish environment for everyday living.',
      },
      {
        type: 'list',
        items: [
          'Choose durable furniture crafted with premium-quality materials.',
          'Keep furniture clean and protected to maintain its elegant finish.',
          'Select modern designs that match your home interior beautifully.',
          'Use comfortable seating and functional storage for better living.',
          'Add stylish décor elements to create a warm and inviting atmosphere.',
        ],
      },
      {
        type: 'paragraph',
        text: 'At Humble Home, we believe every home deserves furniture that combines comfort, beauty, and modern craftsmanship. Our collections are designed to transform your spaces into elegant and functional living environments.',
      },
    ],
  },
];
