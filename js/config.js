/**
 * Central configuration file for Shree Ganesh Realty.
 * Edit values here to update them across the entire website.
 */

const SITE_CONFIG = {
  // Business identity
  businessName: 'Shree Ganesh Realty',
  tagline: 'Clear guidance for important property decisions. Thoughtful execution for the spaces that follow.',
  shortDescription: 'Gurugram-based premium real estate and home interior company. Two verticals — Real Estate and Interiors — operate independently while giving customers the convenience of accessing both under one brand.',

  // Contact details (single source of truth)
  phone: '+91-98101-30375',
  phoneAlt: '+91-93555-20341',
  whatsappNumber: '+91-98101-30375',
  email: 'info@shriganeshrealty.com',
  address: 'Shop no.1, Near DLF Gardencity-93, Hayatpur, Gurugram - 122505',
  googleMapsLink: 'https://maps.google.com/?q=Shop+no.1,+Near+DLF+Gardencity-93,+Hayatpur,+Gurugram+122505',
  googleMapsEmbed: 'https://www.google.com/maps?q=Shop+no.1%2C+Near+DLF+Gardencity-93%2C+Hayatpur%2C+Gurugram+122505&output=embed',
  website: 'https://www.shriganeshrealty.com',

  // Business hours
  businessHours: 'Monday - Saturday: 10:00 AM - 7:00 PM',

  // Social URLs (leave empty string if not applicable)
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: ''
  },

  realEstateLocations: [
    'Gurugram'
  ],

  interiorLocations: [
    'Gurugram'
  ],

  interiorPricing: {
    oneBhk: {
      label: '1 BHK',
      price: 175000,
      priceDisplay: '₹1,75,000',
      unit: 'onwards',
      features: ['Complete turnkey interiors', 'Space planning', 'Modular kitchen', 'Wardrobes']
    },
    twoBhk: {
      label: '2 BHK',
      price: 250000,
      priceDisplay: '₹2,50,000',
      unit: 'onwards',
      featured: true,
      features: ['Complete turnkey interiors', 'Space planning', 'Modular kitchen', 'Wardrobes', 'Lighting']
    },
    threeBhk: {
      label: '3 BHK',
      price: 325000,
      priceDisplay: '₹3,25,000',
      unit: 'onwards',
      features: ['Complete turnkey interiors', 'Space planning', 'Modular kitchen', 'Wardrobes', 'Lighting', 'Furniture support']
    }
  },

  realEstateServices: [
    { id: 'apartments', title: 'Residential apartments', description: 'Requirement-led guidance for apartment options in Gurugram.' },
    { id: 'commercial', title: 'Commercial properties', description: 'Clear, practical conversations for commercial property buyers.' },
    { id: 'new-launches', title: 'New launches', description: 'Explore new launch opportunities with considered, understandable advice.' },
    { id: 'ready-to-move', title: 'Ready-to-move properties', description: 'Find ready-to-move homes that match how you actually want to live.' },
    { id: 'resale', title: 'Resale properties', description: 'Resale opportunities evaluated around your requirements first.' }
  ],

  // Interior services list
  interiorServices: [
    { id: 'complete-turnkey', title: 'Complete turnkey home interiors', description: 'End-to-end interiors for 1 BHK, 2 BHK, 3 BHK homes and villas.' },
    { id: 'space-planning', title: 'Space planning', description: 'Practical layouts planned around how you use the home.' },
    { id: 'modular-kitchen', title: 'Modular kitchens', description: 'Functional kitchen planning as part of a complete interior approach.' },
    { id: 'wardrobes', title: 'Wardrobes', description: 'Thoughtful storage designed for everyday living.' },
    { id: 'lighting', title: 'Lighting', description: 'Lighting planned as part of a well-considered space.' },
    { id: 'furniture', title: 'Furniture', description: 'Furniture choices that support practical, finished living spaces.' },
    { id: 'civil-work', title: 'Civil work', description: 'Civil work handled as part of complete turnkey execution.' },
    { id: 'plumbing', title: 'Plumbing', description: 'Plumbing coordinated within the turnkey interior process.' },
    { id: 'bathroom', title: 'Bathroom work', description: 'Bathroom work included in complete home interior solutions.' }
  ],

  // Analytics / Tracking placeholders
  analytics: {
    ga4Id: '',
    gtmId: '',
    metaPixelId: ''
  },

  // Form submission configuration
  forms: {
    useFormSubmit: false,
    formSubmitEmail: 'info@shriganeshrealty.com',
    useWeb3Forms: false,
    web3FormsKey: '',
    customEndpoint: '',
    crmEndpoint: '',
    honeypotField: 'website'
  },

  // UTM parameters to capture and preserve
  utmParams: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
};

// Make config available globally
if (typeof window !== 'undefined') {
  window.SITE_CONFIG = SITE_CONFIG;
}

// config.js is loaded as a regular script so SITE_CONFIG is globally available.
