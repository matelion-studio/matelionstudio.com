// English-only landing pages for US clients (playbook: "Nova stranica za SAD").
// They show the packages in US dollars (usd in site.config.mjs), like the rest of the English site.
import { audienceByKey } from './audiences.mjs';

const WHY_CROATIA = { q: 'Why hire a studio in Croatia?', a: 'You talk directly to the developer, I am online during US mornings, and the price is fixed before work starts.' };

// Parked (playbook V2, December 2026: the US market is parked). Not built while
// US_PAGES is empty; the old addresses redirect (see _redirects in build.mjs).
// To bring them back: export const US_PAGES = PARKED_US_PAGES;
export const US_PAGES = [];

export const PARKED_US_PAGES = [
  {
    key: 'usHosts',
    file: 'us/vacation-rental-websites.html',
    project: 'villa',
    package: 'business',
    kicker: 'Vacation rental hosts',
    title: 'Direct booking websites for vacation rental hosts',
    lead: 'Your own site for repeat guests and referrals, so those bookings skip the platform fee. Photo galleries, an availability calendar and inquiries straight to your inbox.',
    description: 'Direct booking websites for vacation rental hosts: galleries, an availability calendar and inquiries straight to your inbox. Fixed price, first version in 7 days.',
    features: [
      ['An availability calendar', 'Guests pick their dates and see the nightly rate, the season and the total. Booked nights and minimum stays are respected.'],
      ['Inquiries without platform fees', 'Inquiries arrive in your inbox with the dates and the guest’s details. No platform fee on guests who book with you directly.'],
      ['Photos that load fast', 'Galleries that work with a finger, a mouse or a keyboard, with every photo sized for the screen.'],
      ['Airbnb and Booking.com, on request', 'On request, the calendar can be linked to Airbnb and Booking.com, so their booked dates are carried over. Rates and seasons I update for you in the Growth plan.'],
      ['Found on Google', 'Page titles, descriptions and structured data, plus help setting up your Google Business Profile.'],
      ['Built for every guest', 'Built and tested against WCAG 2.2 AA: contrast, keyboard use and screen readers.'],
    ],
    faq: [
      { q: 'Does this replace Airbnb or Vrbo?', a: 'No. Most hosts keep the platforms for new guests and use their own site for guests who already know them.' },
      { q: 'Can guests pay online?', a: 'The standard version takes inquiries, and you confirm and charge as you do today. Online payment can be added as a custom project.' },
      WHY_CROATIA,
    ],
  },
  {
    key: 'usLocal',
    file: 'us/local-business-websites.html',
    project: 'barber',
    package: 'business',
    kicker: 'Local service businesses',
    title: 'Websites for local service businesses',
    lead: 'Found nearby, called in one tap. A clear offer, fast pages on mobile data, call and message buttons where a thumb can reach them, and help with your Google Business Profile.',
    description: 'Websites for local service businesses: fast pages, call and message buttons and Google Business Profile help. Fixed price, first version in 7 days.',
    features: [
      ...audienceByKey.forLocal.features.map((f) => f.en),
      ['Built for every customer', 'Built and tested against WCAG 2.2 AA: contrast, keyboard use and screen readers.'],
    ],
    faq: [
      { q: 'I already have a Google Business Profile. Do I still need a website?', a: 'The profile helps people find you; the website answers their questions: prices, photos and the full list of services. They work best linked together.' },
      { q: 'How quickly can it be online?', a: 'You see the first version 7 days after I receive your texts and photos. Most sites launch within two weeks.' },
      WHY_CROATIA,
    ],
  },
];

export const usPageByKey = Object.fromEntries(US_PAGES.map((p) => [p.key, p]));
