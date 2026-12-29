// All site copy and theme values in one place.
//
// There is no admin panel: to change wording, colours or the contact details,
// edit this file and push. Every push redeploys the site.

export const site = {
  brand: { name: 'ADIRUDRA', logo: '/assets/logo.png' },

  contact: {
    // Digits only, including the country code. Used to build wa.me links.
    whatsappNumber: '918527810632',
    email: 'adirudra.info@gmail.com'
  },

  seo: {
    title: 'Adirudra — Authentic Rudraksha Catalogue',
    description:
      'Browse authentic, lab-certified Rudraksha beads, malas, bracelets and pendants from Nepal and Indonesia.'
  },

  announcement: {
    enabled: false,
    text: 'Every bead lab certified',
    link: '/catalogue'
  },

  nav: {
    home: 'Home',
    catalogue: 'Catalogue',
    malas: 'Malas',
    bracelets: 'Bracelets',
    authenticity: 'Authenticity',
    searchPlaceholder: 'Search by mukhi, origin, mala, bracelet…'
  },

  hero: {
    eyebrow: 'Certified · Energised · Sourced with care',
    title: 'Sacred beads, honestly sourced.',
    lead: 'Authentic Rudraksha from the Himalayan slopes of Nepal and the islands of Indonesia — each one lab-tested and delivered with its certificate.',
    primaryLabel: 'View the collection',
    primaryLink: '/catalogue',
    secondaryLabel: 'How we verify every bead',
    secondaryLink: '#authenticity',
    image: '/assets/hero-rudraksha.jpg'
  },

  categories: {
    kicker: 'Browse by form',
    title: 'Find your bead',
    intro: 'Wear it loose, strung as a mala for japa, or set in a pendant or bracelet for everyday wear.',
    labels: {
      'Loose Bead': 'Loose beads',
      Mala: 'Malas',
      Bracelet: 'Bracelets',
      Pendant: 'Pendants'
    } as Record<string, string>
  },

  featured: {
    kicker: 'The collection',
    title: 'Featured & rare',
    intro: "Hand-picked beads from this season's sourcing, including our rarest pieces.",
    linkLabel: 'View all products →',
    link: '/catalogue',
    count: 6
  },

  authenticity: {
    kicker: 'Our promise',
    title: 'Every bead, verified before it reaches you.',
    text: 'Counterfeit and treated beads are common. We source directly and lab-test every piece, and we are glad to walk you through the report for any bead.',
    linkLabel: 'See certified beads →',
    link: '/catalogue',
    steps: [
      { title: 'Direct sourcing', text: 'Collected from trusted growers in Nepal and Indonesia, never from bulk resellers.' },
      { title: 'Lab testing', text: 'X-ray and density tests confirm natural mukhis with no carving, filling or joins.' },
      { title: 'Lab certificate', text: 'Each bead ships with its lab certificate.' },
      { title: 'Energised & packed', text: 'Purified and energised with Vedic rituals, then sealed in protective packaging.' }
    ]
  },

  faq: {
    kicker: 'Good to know',
    title: 'About Rudraksha',
    items: [
      {
        q: 'How can I verify that my Rudraksha is genuine?',
        a: 'Every bead comes with a lab certificate. On a natural bead the mukhis (lines) run unbroken from top to bottom, with no glue, joins or carved marks. Water or "sinking" tests are not reliable, so trust the lab report. Message us on WhatsApp or by email and we will go through the report for any bead with you.'
      },
      {
        q: 'Why do people wear Rudraksha?',
        a: 'Rudraksha means "the eye of Rudra" and is sacred to Lord Shiva. For centuries it has been worn by saints and householders alike for prayer, japa and meditation, and as a daily reminder of faith.'
      },
      {
        q: 'What are the benefits of wearing Rudraksha?',
        a: 'In tradition, Rudraksha is believed to bring calm, focus and protection, and each mukhi is linked with its own deity and qualities. Many wearers find it helps them keep a steady mind in meditation and daily life. These are spiritual beliefs, not medical claims.'
      },
      {
        q: 'Which mukhi should I wear?',
        a: 'Five Mukhi is the most common and is considered suitable for everyone. Other mukhis are chosen for a particular purpose or deity. Message us on WhatsApp and we will help you choose.'
      },
      {
        q: 'How do I wear and care for it?',
        a: 'Wear it after bathing, ideally on a Monday, with a short prayer such as "Om Namah Shivaya". Take it off before sleeping and keep it away from soap, perfume and chemicals. Now and then, clean it with a soft brush and apply a drop of oil to keep it from drying out.'
      }
    ]
  },

  pages: {
    catalogue: {
      title: 'The collection',
      intro: 'Authentic Rudraksha beads, malas, bracelets and pendants — every piece certified.',
      searchPlaceholder: 'Mukhi, origin, keyword…',
      emptyTitle: 'No products match',
      emptyText: 'Try removing a filter or searching for something else.'
    },
    product: {
      relatedKicker: 'You may also like',
      relatedTitle: 'Related pieces',
      taxNote: 'Inclusive of all taxes',
      certified: 'Lab certificate included',
      inspected: 'Inspected for authenticity',
      askLabel: 'Enquire on WhatsApp',
      notFoundTitle: 'Product not found',
      notFoundText: 'It may no longer be listed, or the link is incorrect.'
    }
  },

  footer: {
    browseTitle: 'Browse',
    helpTitle: 'Help',
    contactTitle: 'Contact',
    authenticityLabel: 'Authenticity',
    faqLabel: 'About Rudraksha',
    whatsappLabel: 'WhatsApp us',
    about: 'Authentic, lab-certified Rudraksha from Nepal and Indonesia. Every bead is inspected, energised and shipped with its certificate.',
    copyright: 'Adirudra. All rights reserved.',
    note: 'A catalogue — enquire on WhatsApp'
  }
} as const;

export type Site = typeof site;
