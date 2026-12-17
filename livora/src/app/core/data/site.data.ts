import { SiteConfig } from '../models';

/**
 * Site-wide configuration copied from the original Livora header / footer (header template 148, footer template 153):
 * contact details, main navigation, footer columns, and social links.
 * Owner: shell agent.
 */
export const SITE_CONFIG: SiteConfig = {
  name: 'Humble Home',
  tagline:
    'Crafted with passion deliver elegant furniture experiences for modern homes and lifestyles.',
  // Footer / "Contact Information" values. The header's "Need Help ?" box has its own number (see `header` below).
  contact: {
    phone: '+971 55 485 0711',
    phoneHref: 'tel:+971554850711',
    email: 'enquiry@humblehomefurniture.com',
    address: 'Dragon Mart 2, International City, Dubai, United Arab Emirates',
    hours: 'Open 7 days: Sun-Thu 10 AM-10 PM; Fri-Sat 10 AM-11 PM',
  },

  logo: 'assets/images/humble-home-logo.svg',
  logoLight: 'assets/images/humble-home-logo-white.svg',

  social: [
    {
      name: 'facebook',
      url: 'https://www.facebook.com/profile.php?id=61592578437627',
      icon: 'fa-brands fa-facebook-f',
    },
    {
      name: 'instagram',
      url: 'https://www.instagram.com/humblehome.furniture/',
      icon: 'fa-brands fa-instagram',
    },
    {
      name: 'tiktok',
      url: 'https://www.tiktok.com/@humble.home8',
      icon: 'fa-brands fa-tiktok',
    },
    {
      name: 'whatsapp',
      url: 'https://wa.me/971554850711',
      icon: 'fa-brands fa-whatsapp',
    },
  ],

  header: {
    helpLabel: 'Need Help ?',
    helpPhone: '+971 55 485 0711',
    helpPhoneHref: 'https://wa.me/971554850711',
    searchPlaceholder: 'Search Your Product',
  },

  mainNav: [
    { label: 'Home', link: '/' },
    {
      label: 'Furniture',
      link: '/furniture',
      alsoActive: ['/product/', '/shop', '/product-category/'],
    },
    { label: 'Custom Curtains in Dubai', link: '/curtains' },
    { label: 'Marble Furniture in Dubai', link: '/marble' },
    { label: 'Dragon Mart 2 Shop', link: '/our-locations' },
    { label: 'About Us', link: '/about-us' },
      { label: 'Customer Reviews', link: '/testimonials' },
      { label: 'Contact Us', link: '/contact-us' },
  ],

  footer: {
    about:
      'Crafted with passion deliver elegant furniture experiences for modern homes and lifestyles.',
    quickLinksTitle: 'Quick Links',
    quickLinks: [
      { label: 'Home', link: '/' },
      { label: 'Custom Furniture in Dubai', link: '/furniture' },
      { label: 'Custom Curtains in Dubai', link: '/curtains' },
      { label: 'Marble Furniture in Dubai', link: '/marble' },
      { label: 'Dragon Mart 2 Shop', link: '/our-locations' },
      { label: 'Custom Majlis in Dubai', link: '/custom-majlis-dubai' },
      { label: 'Holiday Home Furnishing', link: '/holiday-home-furnishing-dubai' },
      { label: 'Hotel Furniture in Dubai', link: '/hotel-furniture-dubai' },
      { label: 'العربية', link: '/ar' },
      { label: 'Blog', link: '/blog' },
      { label: 'About Us', link: '/about-us' },
      { label: 'Customer Reviews', link: '/testimonials' },
      { label: 'Contact Us', link: '/contact-us' },
    ],
    customerServicesTitle: 'Customer Services',
    customerServices: [
      { label: 'FAQs', link: '/faqs' },
      { label: 'Shipping Information', link: ['/policy', 'delivery-policy'] },
      { label: 'Return Policy', link: ['/policy', 'refunds-returns-policy'] },
      { label: 'Cancellation Policy', link: ['/policy', 'cancellation-policy'] },
      { label: 'Privacy Policy', link: ['/policy', 'privacy-policy'] },
      { label: 'Terms & Conditions', link: ['/policy', 'terms-conditions'] },
    ],
    contactTitle: 'Contact Information',
    contactEmail: 'enquiry@humblehomefurniture.com',
    callLabel: 'Call 24/7',
    newsletterPlaceholder: 'Enter Email Address*',
    newsletterButtonLabel: 'Subscribe',
    copyrightYear: 2026,
  },
};
