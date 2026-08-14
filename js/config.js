/**
 * Central configuration file for Shree Properties & Interiors.
 * Edit values here to update them across the entire website.
 */

const SITE_CONFIG = {
  // Business identity
  businessName: 'Shree Properties & Interiors',
  tagline: 'Find Your Perfect Property. Design Your Dream Home.',
  shortDescription: 'Premium real estate and complete home interior solutions in Gurgaon and Delhi NCR.',

  // Contact details (single source of truth)
  phone: '+91-99999-99999',
  whatsappNumber: '+91-99999-99999',
  email: 'info@shreeproperties.com',
  address: 'Gurugram, Haryana, India',
  googleMapsLink: 'https://maps.google.com/?q=Gurugram,Haryana',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.8979696547!2d76.82714635!3d28.5269961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e8a375%3A0x4187c36f65034750!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',

  // Business hours
  businessHours: 'Monday - Saturday: 10:00 AM - 7:00 PM',

  // Social URLs (leave empty string if not applicable)
  social: {
    facebook: 'https://facebook.com/shreeproperties',
    instagram: 'https://instagram.com/shreeproperties',
    linkedin: 'https://linkedin.com/company/shreeproperties',
    youtube: ''
  },

  // Service locations (used for property and interior areas)
  realEstateLocations: [
    'Gurgaon',
    'New Gurgaon',
    'Dwarka Expressway',
    'Sohna Road',
    'Golf Course Road',
    'Golf Course Extension',
    'Delhi NCR'
  ],

  interiorLocations: [
    'Gurgaon',
    'New Gurgaon',
    'Dwarka Expressway',
    'Sohna',
    'Delhi NCR'
  ],

  // Interior pricing (editable from one place)
  interiorPricing: {
    oneBhk: {
      label: '1 BHK Interiors',
      price: 450000,
      priceDisplay: '₹4.5 Lakh',
      unit: 'onwards',
      features: ['Modular kitchen', 'Wardrobes', 'Living & bedroom basics', 'False ceiling', 'Lighting plan']
    },
    twoBhk: {
      label: '2 BHK Interiors',
      price: 750000,
      priceDisplay: '₹7.5 Lakh',
      unit: 'onwards',
      featured: true,
      features: ['Modular kitchen with premium finish', '2 wardrobes', 'Living & dining design', 'False ceiling', 'Lighting & electrical']
    },
    threeBhk: {
      label: '3 BHK Interiors',
      price: 1100000,
      priceDisplay: '₹11 Lakh',
      unit: 'onwards',
      features: ['Full modular kitchen', '3 wardrobes', 'Living & dining design', 'False ceiling', 'Furniture & décor support']
    },
    fourBhk: {
      label: '4 BHK / Villa Interiors',
      price: 1600000,
      priceDisplay: '₹16 Lakh',
      unit: 'onwards',
      features: ['Complete home interior', 'Multiple wardrobes', 'Living, dining & utility', 'Custom furniture', 'Turnkey execution']
    }
  },

  // Interior services list
  interiorServices: [
    { id: 'complete-home', title: 'Complete Home Interior', description: 'End-to-end design and execution for every room.' },
    { id: 'modular-kitchen', title: 'Modular Kitchen', description: 'Functional kitchen layouts with premium finishes.' },
    { id: 'wardrobes', title: 'Wardrobes', description: 'Custom wardrobe designs for every bedroom.' },
    { id: 'living-room', title: 'Living Room', description: 'Elegant living spaces designed around your lifestyle.' },
    { id: 'bedroom', title: 'Bedroom Interior', description: 'Comfortable, personalised bedroom designs.' },
    { id: 'false-ceiling', title: 'False Ceiling', description: 'Modern ceiling treatments and lighting integration.' },
    { id: 'furniture', title: 'Custom Furniture', description: 'Bespoke furniture pieces crafted to your needs.' },
    { id: 'renovation', title: 'Renovation', description: 'Refresh and upgrade existing spaces efficiently.' }
  ],

  // Analytics / Tracking placeholders
  analytics: {
    // Replace with your GA4 measurement ID, e.g. G-XXXXXXXXXX
    ga4Id: '',
    // Replace with your GTM container ID, e.g. GTM-XXXXXXX
    gtmId: '',
    // Replace with your Meta Pixel ID, e.g. 1234567890123456
    metaPixelId: ''
  },

  // Form submission configuration
  forms: {
    // Set to true to use FormSubmit.co service
    useFormSubmit: false,
    // Your FormSubmit email, e.g. your-email@example.com
    formSubmitEmail: '',
    // Set to true to use Web3Forms
    useWeb3Forms: false,
    // Your Web3Forms access key from https://web3forms.com/
    web3FormsKey: '',
    // Custom PHP endpoint URL. Set to 'send-enquiry.php' to use the bundled secure PHP handler.
    // You must configure the recipient email in private/mail-config.php before enabling.
    customEndpoint: '',
    // CRM webhook URL if you integrate one later
    crmEndpoint: '',
    // Hidden honeypot field name used by the PHP handler. Should match the server-side field.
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
