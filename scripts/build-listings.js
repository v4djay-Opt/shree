/**
 * Rebuilds data/properties.json: keeps Ashiana Amarah, replaces placeholders
 * with the Gurugram inventory list.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const jsonPath = path.join(root, 'data', 'properties.json');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const amarah = data.properties.find((p) => p.slug === 'ashiana-amarah');
if (!amarah) throw new Error('Ashiana Amarah missing');

amarah.projectName = 'Ashiana Amarah';
amarah.title = 'Ashiana Amarah – Kid-Centric Homes';
amarah.propertyType = 'Apartment';

const contact = {
  phone: '+91-98101-30375',
  whatsappNumber: '+91-98101-30375'
};

const G = {
  aptA: [
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1200&q=80'
  ],
  aptB: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
  ],
  aptC: [
    'https://images.unsplash.com/photo-1600047509807-ba8b95e7e20b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
  ],
  floorA: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
  ],
  floorB: [
    'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'
  ],
  town: [
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
  ],
  comm: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
  ]
};

function faq(items) {
  return items.map(([q, a]) => ({ q, a }));
}

function listing(p) {
  return Object.assign({
    featured: false,
    recentlyAdded: true,
    latitude: 28.41,
    longitude: 76.97,
    amenities: [],
    highlights: [],
    specifications: [],
    floorPlans: [],
    brochure: '#',
    videoUrl: '',
    nearby: [],
    faq: [],
    reraNumber: '',
    developer: '',
    startingPrice: 0,
    priceDisplay: 'On request',
    minimumSize: 0,
    maximumSize: 0,
    sizeUnit: 'sq.ft.',
    city: 'Gurugram'
  }, contact, p);
}

const extras = [
  listing({
    id: 'dlf-garden-city',
    slug: 'dlf-garden-city',
    projectName: 'DLF Garden City',
    title: 'DLF Garden City, Gurugram',
    location: 'Sector 93, Gurugram',
    microLocation: 'Sector 93 / Hayatpur',
    category: 'Residential',
    propertyType: 'Independent Floor',
    configuration: 'Independent floors, plots',
    status: 'Available',
    possession: 'Enquire by pocket',
    developer: 'DLF Limited',
    reraNumber: 'Independent Floors: RC/REP/HARERA/GGM/603/335/2022/78 (verify phase)',
    shortDescription: 'Integrated township living at DLF Garden City, Gurugram — independent floors and residential plots in the Sector 93 / Hayatpur belt, near our Hayatpur office.',
    fullDescription: 'DLF Garden City in Gurugram is an integrated township setting around Sector 93 and Hayatpur. Buyers typically look at independent floors (including DLF Gardencity Enclave low-rise floors — basement + stilt + four floors, one home per level) and residential plots inside the wider Garden City fabric. The Enclave pocket is a gated community of about 27 acres with club and landscape access; floors are generally 3 and 4 BHK formats. Connectivity draws on NH-48, the Dwarka Expressway and the SPR/CPR grid. Inventory, possession and plot vs floor choice vary by pocket — we start with your requirement and walk the options on site. Details here are for guidance; confirm current availability, RERA and pricing with us.',
    featured: true,
    amenities: ['Clubhouse', 'Landscaped greens', 'Dedicated lift (floors)', 'Covered parking', 'Power backup', 'Gated security'],
    highlights: ['Integrated township', 'Independent floors and plots', 'Sector 93 / Hayatpur', 'DLF'],
    specifications: ['Independent floors: typically 3 & 4 BHK, one unit per floor', 'Low-rise: basement + stilt + 4 floors (Enclave)', 'Residential plots in Garden City pockets — on request'],
    gallery: G.town,
    nearby: ['Hayatpur', 'NH-48', 'Dwarka Expressway', 'Ashiana Amarah / Sector 93 belt'],
    faq: faq([
      ['What is DLF Garden City?', 'It is an integrated township setting in Gurugram’s Sector 93 / Hayatpur area. People come to us for independent floors and residential plots rather than a single tower product.'],
      ['Are independent floors and plots both available?', 'Both come up, depending on the pocket. DLF Gardencity Enclave is the low-rise independent-floor collection; plots are a separate conversation. Tell us whether you want a floor or a plot and we will check current inventory.'],
      ['Where is it?', 'Sector 93, Gurugram, around Hayatpur — close to Shree Ganesh Realty’s office near DLF Gardencity-93. We can meet you there and walk the pocket.'],
      ['What is the typical floor format?', 'Enclave floors are generally one home per level in a low-rise building (basement, stilt and four floors), often 3 or 4 BHK, with a dedicated lift and parking. Sizes and finishes depend on the phase.'],
      ['Is it RERA registered?', 'Independent Floors at DLF Gardencity Enclave have been registered (including RC/REP/HARERA/GGM/603/335/2022/78 for a published phase). Plot or later phases may carry different numbers. We share the relevant registration for the unit you shortlist.'],
      ['How do I visit?', 'Call or WhatsApp Shree Ganesh Realty. We will arrange a site walk and explain floor vs plot, pricing and possession without rushing the decision.']
    ]),
    seoTitle: 'DLF Garden City Gurugram | Floors & Plots | Shree Ganesh Realty',
    seoDescription: 'Independent floors and residential plots at DLF Garden City, Sector 93 / Hayatpur, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'rising-homes-92',
    slug: 'rising-homes-92',
    projectName: 'Rising Homes 92',
    title: 'Rising Homes, Sector 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '3 BHK, 4 BHK',
    status: 'Ready to Move / Resale',
    possession: 'Enquire by tower',
    developer: 'Rising Homes (repositioned from SARE Homes; Eka Life / Dhoot Group)',
    reraNumber: 'HARERA GGM registrations including 766/498/2023/110 (verify tower)',
    shortDescription: 'Residential apartments at Rising Homes, Sector 92, Gurugram — a large group-housing community of about 48 acres with 3 and 4 BHK homes.',
    fullDescription: 'Rising Homes in Sector 92, Gurugram is a large residential apartment community on about 19.4 hectares (48 acres), planned for over 2,600 families with substantial open area. The project was earlier associated with SARE Homes and has been repositioned as Rising Homes, with later delivery supported by Eka Life and the Dhoot Group. Typical conversations are around 3 and 4 BHK apartments. The site sits in New Gurugram with access toward NH-48, SPR and the Dwarka Expressway. Some towers have already been handed over; later phases have had a longer journey — we will be clear about which tower you are buying and the current possession or resale status. Prices on request.',
    featured: true,
    amenities: ['Clubhouse', 'Skywalk / decks (as planned)', 'Landscaped greens', 'Sports & community spaces', '24x7 security'],
    highlights: ['Sector 92 apartments', 'About 48 acres', '3 & 4 BHK', 'Large community'],
    specifications: ['3 BHK and 4 BHK apartments — sizes vary by tower', 'Community planned for 2,600+ families'],
    gallery: G.aptA,
    nearby: ['NH-48', 'SPR / 60 m road', 'Dwarka Expressway', 'Aarvy Hospital'],
    faq: faq([
      ['Where is Rising Homes?', 'Sector 92, Gurugram, with access toward NH-48, SPR and the Dwarka Expressway. We can map the drive from your office or children’s school.'],
      ['Which homes are offered?', 'Primarily 3 BHK and 4 BHK apartments in a large group-housing layout. Exact carpet area depends on the tower and typology — we confirm on a visit.'],
      ['Is it ready to move?', 'Several towers have been handed over over the years; other phases continued after a change in developer. Status is tower-specific. We will only show you inventory whose possession or resale paper we can explain.'],
      ['Who is the developer now?', 'The community was repositioned as Rising Homes, with later work associated with Eka Life and the Dhoot Group after the earlier SARE phase. Ask us for the current promoter name on the unit you shortlist.'],
      ['How do I enquire?', 'Call or WhatsApp Shree Ganesh Realty. Share 3 or 4 BHK and budget; we will check available resale or remaining inventory.']
    ]),
    seoTitle: 'Rising Homes Sector 92 Gurugram | 3 & 4 BHK | Shree Ganesh Realty',
    seoDescription: 'Rising Homes apartments in Sector 92, Gurugram. 3 and 4 BHK group housing. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'godrej-air',
    slug: 'godrej-air',
    projectName: 'Godrej Air',
    title: 'Godrej Air, Sector 85, Gurugram',
    location: 'Sector 85, Gurugram',
    microLocation: 'Sector 85',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '2 BHK, 3 BHK, 4 BHK',
    status: 'Ready to Move / Resale',
    possession: 'Enquire by tower',
    developer: 'Godrej Properties',
    reraNumber: 'HARERA GGM/300–303 of 2018 (verify tower)',
    shortDescription: 'Luxury residential apartments at Godrej Air, Sector 85, Gurugram — 2, 3 and 4 BHK homes in a Godrej Properties high-rise community.',
    fullDescription: 'Godrej Air in Sector 85, Gurugram is a luxury apartment project by Godrej Properties, typically discussed as 2, 3 and 4 BHK residences across multiple towers on a site of about 10 acres. The New Gurugram location is used for both end-use and resale conversations. Some towers have been offered as ready to move; other phases have had later possession timelines — we treat status as tower-specific and verify before a visit. Amenities commonly include club, kids’ areas, parking and security. Pricing moves with floor, view and whether the unit is primary or resale, so we quote on request after understanding your configuration.',
    featured: true,
    amenities: ['Clubhouse', 'Swimming pool', 'Kids’ play', 'Gymnasium', 'Power backup', 'Reserved parking', '24x7 security'],
    highlights: ['Godrej Properties', 'Sector 85', '2, 3 & 4 BHK', 'Luxury apartments'],
    specifications: ['2, 3 and 4 BHK apartments', 'High-rise group housing, multiple towers'],
    gallery: G.aptB,
    nearby: ['Dwarka Expressway belt', 'Sector 85 / New Gurugram', 'NH-48 access'],
    faq: faq([
      ['Where is Godrej Air?', 'Sector 85, Gurugram — New Gurugram, with access toward the Dwarka Expressway and NH-48. We will talk through your actual commute, not a brochure claim.'],
      ['What configurations are there?', '2 BHK, 3 BHK and 4 BHK apartments. Sizes differ by tower. We match the layout to how you actually live, then check available inventory.'],
      ['Is it ready to move?', 'Many conversations are resale of occupied or offered towers; some phases ran later than the first possession dates. We confirm the specific tower before you visit.'],
      ['Who is the developer?', 'Godrej Properties. RERA numbers have been issued tower-wise (GGM/300–303 of 2018 and related). We share the number that matches the unit.'],
      ['How do I book a visit?', 'Call or WhatsApp Shree Ganesh Realty. Tell us 2, 3 or 4 BHK and whether you need ready-to-move. We arrange the site visit and a clear price discussion.']
    ]),
    seoTitle: 'Godrej Air Sector 85 Gurugram | Luxury Apartments | Shree Ganesh Realty',
    seoDescription: 'Godrej Air luxury 2, 3 and 4 BHK apartments in Sector 85, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'greenopolis',
    slug: 'greenopolis',
    projectName: 'Greenopolis',
    title: 'Greenopolis, Sector 89, Gurugram',
    location: 'Sector 89, Gurugram',
    microLocation: 'Sector 89',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '2 BHK, 3 BHK, 4 BHK',
    status: 'Enquire / by tower',
    possession: 'Verify tower status',
    developer: 'Orris Infrastructure (Greenopolis; earlier JV history with 3C)',
    reraNumber: 'GGM/311/43/2019/05 (verify)',
    shortDescription: 'Residential group housing at Greenopolis, Sector 89, Gurugram — apartment inventory where tower status and paperwork must be checked carefully before you decide.',
    fullDescription: 'Greenopolis in Sector 89, Gurugram is a large residential group-housing project of apartments (commonly 2, 3 and 4 BHK) on a substantial land parcel in New Gurugram. The project has a well-known delivery history, including an earlier joint-venture phase and later work under Orris. Some towers have been offered as ready; others need a tower-by-tower check of possession, OC and title. We will not oversell this. If you are considering Greenopolis, we start with which tower, who you would buy from, and what the papers show — then a site visit. Prices on request. Connectivity is toward NH-48, Pataudi Road and the Dwarka Expressway belt.',
    amenities: ['Clubhouse', 'Swimming pool', 'Gymnasium', 'Power backup', '24x7 security', 'Parking'],
    highlights: ['Sector 89 group housing', 'Apartments', 'Tower-wise verification', 'New Gurugram'],
    specifications: ['2, 3 and 4 BHK apartments — confirm size on the unit', 'Large multi-tower layout'],
    gallery: G.aptC,
    nearby: ['Sector 89', 'NH-48 / Pataudi Road', 'Dwarka Expressway belt'],
    faq: faq([
      ['Where is Greenopolis?', 'Sector 89, Gurugram. Access is typically discussed via NH-48, Pataudi Road and the Dwarka Expressway corridor.'],
      ['What homes are there?', 'Group-housing apartments, generally 2, 3 and 4 BHK. Exact carpet and tower stack should be verified on the unit you shortlist.'],
      ['Is it ready to move?', 'It depends on the tower. Some buildings have been handed over; others still need a status check. We treat this as a paperwork-first conversation.'],
      ['Why do you flag the history?', 'The project had an earlier joint-venture phase and delays that buyers should understand. We explain what we know and what you must verify (OC, RERA, seller) before you pay a token.'],
      ['How should I proceed?', 'Call Shree Ganesh Realty with the tower or size you have in mind. We will only take you forward on inventory we can stand behind.']
    ]),
    seoTitle: 'Greenopolis Sector 89 Gurugram | Apartments | Shree Ganesh Realty',
    seoDescription: 'Greenopolis residential apartments in Sector 89, Gurugram. Tower-wise guidance from Shree Ganesh Realty.'
  }),
  listing({
    id: 'ansal-heights',
    slug: 'ansal-heights',
    projectName: 'Ansal Heights',
    title: 'Ansal Heights, Sector 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '2 BHK, 3 BHK',
    status: 'Ready to Move / Resale',
    possession: 'Enquire',
    developer: 'Ansal API',
    shortDescription: 'Residential apartments at Ansal Heights, Sector 92, Gurugram — established group housing for buyers looking at 2 and 3 BHK homes in New Gurugram.',
    fullDescription: 'Ansal Heights in Sector 92, Gurugram is a residential apartment project by Ansal API. Conversations are typically 2 BHK and 3 BHK (some pockets have also been discussed with larger formats). It sits in the same New Gurugram belt as Rising Homes and Signature Global City 92, with access toward NH-48 and the Dwarka Expressway. Most current enquiries are resale or ready inventory — we check the specific unit, society charges and papers before a visit. Prices on request.',
    amenities: ['Clubhouse', 'Kids’ play', 'Parking', 'Power backup', '24x7 security'],
    highlights: ['Sector 92', 'Ansal API', '2 & 3 BHK apartments', 'Resale / ready inventory'],
    specifications: ['2 BHK and 3 BHK apartments — confirm size on the unit'],
    gallery: G.aptA.slice().reverse(),
    nearby: ['Sector 92', 'NH-48', 'Dwarka Expressway', 'Rising Homes / SG City 92 belt'],
    faq: faq([
      ['Where is Ansal Heights?', 'Sector 92, Gurugram, in the New Gurugram residential belt. We can plot the drive from NH-48 or the expressway.'],
      ['What configurations are available?', 'Mainly 2 BHK and 3 BHK apartments. Availability is unit-led (often resale). Share your budget and we will shortlist.'],
      ['Is it ready to move?', 'Most conversations are ready or resale. We confirm the specific flat, occupancy and society dues before you visit.'],
      ['Who is the developer?', 'Ansal API. We still verify the unit’s documents rather than relying only on the brand name.'],
      ['How do I visit?', 'Call or WhatsApp Shree Ganesh Realty. We arrange a viewing and a plain explanation of price and papers.']
    ]),
    seoTitle: 'Ansal Heights Sector 92 Gurugram | Apartments | Shree Ganesh Realty',
    seoDescription: 'Ansal Heights 2 and 3 BHK apartments in Sector 92, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'signature-global-city-93',
    slug: 'signature-global-city-93',
    projectName: 'Signature Global City 93',
    title: 'Signature Global City 93, Gurugram',
    location: 'Sector 93, Gurugram',
    microLocation: 'Sector 93',
    category: 'Residential',
    propertyType: 'Independent Floor',
    configuration: '2 BHK, 3 BHK floors',
    status: 'Under Construction',
    possession: 'Enquire (published around Nov 2027)',
    developer: 'Signature Global',
    reraNumber: 'HARERA GGM/681–682 of 2023 (verify phase)',
    shortDescription: 'Independent floors at Signature Global City 93, Gurugram — 2 and 3 BHK low-rise floors in Sector 93, near DLF Garden City and Ashiana Amarah.',
    fullDescription: 'Signature Global City 93 in Sector 93, Gurugram is a low-rise independent-floor project: typically 2 BHK and 3 BHK floors (including study variants) rather than high-rise apartments. The site is discussed as sitting on a wide sector road in New Gurugram, close to the Garden City / Amarah / JMS Crosswalk belt. Published possession for phases has been indicated around November 2027 — we reconfirm for the tower and floor you want. Amenities are community-level (landscape, sports, club as per brochure). Pricing is quoted on request after configuration and floor level. Details are for guidance; verify RERA, area and payment plan with us.',
    featured: true,
    amenities: ['Landscaped greens', 'Sports facilities', 'Jogging track', 'Kids’ play', 'Community club', 'Parking'],
    highlights: ['Independent floors', 'Sector 93', '2 & 3 BHK', 'Signature Global'],
    specifications: ['2 BHK and 3 BHK independent floors', 'Low-rise floors with terrace options on top floors (as applicable)'],
    gallery: G.floorA,
    nearby: ['84 m sector road', 'DLF Garden City', 'Ashiana Amarah', 'JMS Crosswalk'],
    faq: faq([
      ['What is Signature Global City 93?', 'A low-rise independent-floor community in Sector 93, Gurugram — 2 and 3 BHK floors, not a high-rise apartment tower.'],
      ['How is it different from an apartment?', 'You typically buy one full floor in a small building (with stilt parking below). Fewer neighbours than a high-rise; layout and terrace rights depend on the floor.'],
      ['When is possession?', 'Published phase timelines have pointed around November 2027. Construction status should be checked on the specific row or tower before you book.'],
      ['Where is it?', 'Sector 93, Gurugram, in the same New Gurugram cluster as DLF Garden City, Ashiana Amarah and JMS Crosswalk.'],
      ['How do I visit?', 'Call Shree Ganesh Realty. We will set a site visit and walk through floor type, payment plan and RERA without rushing you.']
    ]),
    seoTitle: 'Signature Global City 93 Gurugram | Independent Floors | Shree Ganesh Realty',
    seoDescription: 'Signature Global City 93 independent 2 and 3 BHK floors in Sector 93, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'signature-global-city-92',
    slug: 'signature-global-city-92',
    projectName: 'Signature Global City 92',
    title: 'Signature Global City 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Independent Floor',
    configuration: '2 BHK, 3 BHK floors',
    status: 'Available',
    possession: 'Enquire',
    developer: 'Signature Global',
    reraNumber: 'RERA-GRG-PROJ-860-2021 (verify)',
    shortDescription: 'Independent floors at Signature Global City 92, Gurugram — low-rise 2 and 3 BHK floors on about 10.3 acres in Sector 92.',
    fullDescription: 'Signature Global City 92 in Sector 92, Gurugram is a low-rise independent-floor development (commonly described as about 10.3 acres) with 2 BHK and 3 BHK floors. It is positioned as a green-building / low-rise product in the same sector as Rising Homes and Ansal Heights, with highway and expressway access. Conversations are about floor level, size and whether you want a 2 BHK or 3 BHK plate. Possession and remaining inventory should be confirmed on the visit. Prices on request.',
    amenities: ['Parks & play zones', 'Jogging track', 'Sports courts', 'Community amenities', 'Security'],
    highlights: ['Independent floors', 'Sector 92', '2 & 3 BHK', 'Low-rise'],
    specifications: ['2 BHK and 3 BHK independent floors', 'Low-rise (typically four floors)'],
    gallery: G.floorB,
    nearby: ['Sector 92', 'NH-48', 'Dwarka Expressway', 'Rising Homes / Ansal Heights'],
    faq: faq([
      ['How is City 92 different from City 93?', 'Both are Signature Global independent-floor communities. City 92 is in Sector 92; City 93 is in Sector 93. Layout, size mix and possession differ — we compare them against your commute and budget.'],
      ['What configurations are there?', 'Typically 2 BHK and 3 BHK independent floors. We confirm carpet, floor and parking on the specific unit.'],
      ['Is it low-rise?', 'Yes. These are independent floors in low-rise buildings, not a 20-storey apartment tower.'],
      ['When can I move in?', 'Depends on the inventory — remaining developer stock vs resale. We check status before you travel to site.'],
      ['How do I enquire?', 'Call or WhatsApp Shree Ganesh Realty with Sector 92 floors as the requirement.']
    ]),
    seoTitle: 'Signature Global City 92 Gurugram | Independent Floors | Shree Ganesh Realty',
    seoDescription: 'Signature Global City 92 independent floors in Sector 92, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'jms-crosswalk',
    slug: 'jms-crosswalk',
    projectName: 'JMS Crosswalk',
    title: 'JMS Crosswalk, Sector 93, Gurugram',
    location: 'Sector 93, Gurugram',
    microLocation: 'Sector 93',
    category: 'Commercial',
    propertyType: 'Commercial',
    configuration: 'Retail shops / high street',
    status: 'Ready to Move',
    possession: 'Ready / resale',
    developer: 'JMS Buildtech',
    reraNumber: 'RC/REP/HARERA/GGM/313/45/2019/07',
    shortDescription: 'Commercial high-street retail at JMS Crosswalk, Sector 93, Gurugram — shops, food court and office space on a 2-acre plot at a wide-road junction.',
    fullDescription: 'JMS Crosswalk in Sector 93, Gurugram is a high-street commercial project by JMS Buildtech on about 2 acres, with Spanish-inspired architecture. It is planned as a mix of retail shops (including double-height ground-floor retail with mezzanine on some units), office space, food court and related F&B. The site is described at the intersection of two 84-metre roads, surrounded by a large residential catchment (DLF Garden City, Ashiana Amarah and other Sector 93 housing). Current conversations are typically ready or resale shops. Unit size, floor (ground vs upper), and whether you need frontage or food-court inventory all change the price — we quote on request after a site walk.',
    featured: true,
    amenities: ['High-street retail', 'Food court', 'Office space', 'Central courtyard', 'Parking', 'Power backup', 'Security'],
    highlights: ['Sector 93 commercial', 'High-street shops', '2-acre plot', 'Ready / resale'],
    specifications: ['Retail, F&B and office mix', 'Double-height ground-floor retail on selected units'],
    gallery: G.comm,
    nearby: ['Two 84 m roads', 'DLF Garden City', 'Ashiana Amarah', 'Signature Global City 93', 'NH-48 / Pataudi Road'],
    faq: faq([
      ['What is JMS Crosswalk?', 'A high-street commercial complex in Sector 93, Gurugram — retail shops, food court and office space rather than a mall box or a residential tower.'],
      ['Is it ready?', 'The project has been offered as ready to move. Most current deals are resale or leftover shops. We confirm the specific unit and occupancy.'],
      ['Who is it for?', 'Retailers, F&B operators and investors who want catchment from the Sector 93 housing belt. Ground-floor frontage vs upper floor is a different conversation.'],
      ['Is it RERA registered?', 'Yes — HARERA RC/REP/HARERA/GGM/313/45/2019/07 dated 18/02/2019, as published by the promoter. Still verify the unit papers.'],
      ['How do I see shops?', 'Call Shree Ganesh Realty. We will walk the floor plate and explain size, floor and current asking without inflating the catchment story.']
    ]),
    seoTitle: 'JMS Crosswalk Sector 93 Gurugram | Commercial Shops | Shree Ganesh Realty',
    seoDescription: 'JMS Crosswalk high-street retail and shops in Sector 93, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'orris-aster-court',
    slug: 'orris-aster-court',
    projectName: 'Orris Aster Court',
    title: 'Orris Aster Court, Sector 89, Gurugram',
    location: 'Sector 89, Gurugram',
    microLocation: 'Sector 89',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '2 BHK, 3 BHK',
    status: 'Ready to Move / Resale',
    possession: 'Enquire',
    developer: 'Orris Infrastructure',
    shortDescription: 'Residential apartments at Orris Aster Court, Sector 89, Gurugram — 2 and 3 BHK homes for buyers comparing the Sector 89 group-housing belt.',
    fullDescription: 'Orris Aster Court in Sector 89, Gurugram is a residential apartment project by Orris Infrastructure. Typical enquiries are 2 BHK and 3 BHK, often resale or ready inventory in the same sector as Greenopolis. New Gurugram connectivity (NH-48, Pataudi Road, Dwarka Expressway belt) is the usual location pitch; we still map it to your daily commute. We verify tower, size and documents before a visit. Prices on request.',
    amenities: ['Clubhouse', 'Kids’ play', 'Parking', 'Power backup', '24x7 security'],
    highlights: ['Sector 89', 'Orris', '2 & 3 BHK apartments', 'Resale / ready'],
    specifications: ['2 BHK and 3 BHK apartments — confirm size on the unit'],
    gallery: G.aptB.slice().reverse(),
    nearby: ['Sector 89', 'Greenopolis', 'NH-48 / Pataudi Road'],
    faq: faq([
      ['Where is Orris Aster Court?', 'Sector 89, Gurugram, in the same belt as Greenopolis. We will be precise about the gate and the drive from your current home or office.'],
      ['What configurations are there?', 'Mainly 2 BHK and 3 BHK apartments. Share how many rooms you need and we will check what is actually on the market.'],
      ['Is it the same as Greenopolis?', 'No. Both sit in Sector 89 and share the Orris name in market talk, but they are different projects. We will not mix the two on a visit.'],
      ['Ready to move?', 'Most current conversations are resale or ready. We confirm the flat and society status first.'],
      ['How do I enquire?', 'Call or WhatsApp Shree Ganesh Realty with Sector 89 apartments as the brief.']
    ]),
    seoTitle: 'Orris Aster Court Sector 89 Gurugram | Apartments | Shree Ganesh Realty',
    seoDescription: 'Orris Aster Court 2 and 3 BHK apartments in Sector 89, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'raheja-sampada',
    slug: 'raheja-sampada',
    projectName: 'Raheja Sampada',
    title: 'Raheja Sampada, Sector 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '3 BHK, 4 BHK, penthouse',
    status: 'Ready to Move / Resale',
    possession: 'Ready',
    developer: 'Raheja Developers',
    shortDescription: '3 and 4 BHK apartments and penthouses at Raheja Sampada, Sector 92 — two towers within the larger Raheja Navodaya campus.',
    fullDescription: 'Raheja Sampada in Sector 92, Gurugram is a ready residential apartment product by Raheja Developers: typically 3 BHK, 4 BHK and penthouses across two towers (about 330 units). It sits inside the larger Raheja Navodaya campus (about 17 acres), so club, pool, roads and security are shared with Navodaya. Current conversations are almost always resale. Connectivity is the New Gurugram belt toward NH-48, IMT Manesar and the Dwarka Expressway. We confirm the tower, floor and society papers before a visit. Prices on request.',
    featured: true,
    amenities: ['Clubhouse', 'Swimming pool', 'Gymnasium', 'Tennis & badminton', '3-tier security', 'Power backup', 'Rainwater harvesting'],
    highlights: ['Part of Raheja Navodaya', '3 & 4 BHK + penthouse', 'Sector 92', 'Ready / resale'],
    specifications: ['Two towers, about 330 units', '3 BHK, 4 BHK and penthouse typologies'],
    gallery: G.aptA,
    nearby: ['Raheja Navodaya campus', 'NH-48', 'IMT Manesar', 'Dwarka Expressway'],
    faq: faq([
      ['Is Sampada the same as Navodaya?', 'Sampada is the 3 and 4 BHK / penthouse towers inside the larger Raheja Navodaya campus in Sector 92. You share amenities with Navodaya; the product mix is different. We will show you the right gate and tower.'],
      ['What configurations are there?', 'Primarily 3 BHK, 4 BHK and penthouses. Exact carpet depends on the stack — we confirm on the unit.'],
      ['Is it ready to move?', 'Yes. Most inventory today is resale. We check society dues and papers before you visit.'],
      ['Who is the developer?', 'Raheja Developers. We still verify the specific apartment documents rather than relying only on the brand.'],
      ['How do I visit?', 'Call or WhatsApp Shree Ganesh Realty. Tell us 3 BHK, 4 BHK or penthouse and we will shortlist.']
    ]),
    seoTitle: 'Raheja Sampada Sector 92 Gurugram | 3 & 4 BHK | Shree Ganesh Realty',
    seoDescription: 'Raheja Sampada 3 and 4 BHK apartments and penthouses in Sector 92, Gurugram. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'raheja-navodaya',
    slug: 'raheja-navodaya',
    projectName: 'Raheja Navodaya',
    title: 'Raheja Navodaya, Sector 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: 'Apartments (campus includes Sampada)',
    status: 'Ready to Move / Resale',
    possession: 'Ready',
    developer: 'Raheja Developers',
    shortDescription: 'Ready housing society at Raheja Navodaya, Sector 92 — about 17 acres, six towers and roughly 813 homes, including the Sampada towers.',
    fullDescription: 'Raheja Navodaya in Sector 92, Gurugram is a ready Raheja Developers campus of about 17 acres, described as six towers and around 813 homes. Raheja Sampada (3 and 4 BHK / penthouse towers) is part of this campus and shares roads, club and security. Buyers come to us for resale apartments across Navodaya, not a new launch. Amenities typically include club, pool, power backup and three-tier security. We match the tower and size to your budget, then verify papers. Prices on request.',
    amenities: ['Clubhouse', 'Swimming pool', 'Community centre', 'Power backup', '3-tier security', 'STP / rainwater harvesting', 'Internal roads'],
    highlights: ['17-acre campus', 'Sector 92', 'Includes Sampada', 'Ready society'],
    specifications: ['About 6 towers / ~813 units as published by the developer', 'Sampada towers sit within the same campus'],
    gallery: G.aptC,
    nearby: ['Raheja Sampada', 'NH-48', 'IMT Manesar', 'Bestech Park View Sanskruti / Rising Homes belt'],
    faq: faq([
      ['What is Raheja Navodaya?', 'A ready apartment campus in Sector 92, Gurugram — about 17 acres with multiple towers. Sampada is the 3/4 BHK penthouse pocket inside it.'],
      ['Should I look at Navodaya or Sampada?', 'If you want the 3/4 BHK and penthouse stacks, start with Sampada. If you are open to other towers and sizes on the same campus, we search Navodaya more widely.'],
      ['Ready to move?', 'Yes. Current deals are resale. We confirm occupancy and society charges first.'],
      ['Where is it?', 'Sector 92, Gurugram, New Gurugram — NH-48, Manesar and Dwarka Expressway are the usual commute references. We map your actual drive.'],
      ['How do I enquire?', 'Call Shree Ganesh Realty with Sector 92 Raheja as the brief.']
    ]),
    seoTitle: 'Raheja Navodaya Sector 92 Gurugram | Apartments | Shree Ganesh Realty',
    seoDescription: 'Raheja Navodaya ready apartments in Sector 92, Gurugram, including Sampada. Enquire with Shree Ganesh Realty.'
  }),
  listing({
    id: 'sare-crescent-parc',
    slug: 'sare-crescent-parc',
    projectName: 'SARE Crescent Parc',
    title: 'SARE Crescent Parc, Sector 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '2 BHK, 3 BHK, 4 BHK',
    status: 'Ready to Move / Resale',
    possession: 'Enquire by tower',
    developer: 'SARE Homes (later campus also discussed as Rising Homes)',
    reraNumber: 'Phase registrations including 275 of 2017 (verify tower)',
    shortDescription: 'Residential apartments at SARE Crescent Parc, Sector 92 — the original SARE Homes group-housing pocket; some later phases are also discussed as Rising Homes.',
    fullDescription: 'SARE Crescent Parc in Sector 92, Gurugram is the original SARE Homes apartment community in this sector (3 BHK and 4 BHK are the usual ask; 2 BHK also comes up). It is a large group-housing layout; published figures for the wider SARE campus have been in the tens of acres with multiple towers. Later, parts of this Sector 92 SARE story were repositioned as Rising Homes (Eka Life / Dhoot Group). We treat Crescent Parc and Rising Homes as related pockets, not as one interchangeable listing — we will tell you which gate, which tower and whose papers you are buying. Status is tower-specific. Prices on request.',
    amenities: ['Clubhouse', 'Sports courts', 'Landscaped greens', 'Community spaces', '24x7 security'],
    highlights: ['Sector 92', 'SARE Homes origin', 'Related to Rising Homes campus', 'Resale / by tower'],
    specifications: ['2, 3 and 4 BHK apartments — confirm size on the unit', 'Identify Crescent Parc vs later Rising Homes towers before you token'],
    gallery: G.aptB,
    nearby: ['Rising Homes 92', 'NH-48', 'SPR', 'Raheja Navodaya / Bestech Sanskruti'],
    faq: faq([
      ['Is Crescent Parc the same as Rising Homes?', 'They sit in the same Sector 92 SARE story. Crescent Parc is the original SARE Homes launch; Rising Homes is the later repositioned campus. We will not mix towers on a visit.'],
      ['What configurations?', 'Typically 3 and 4 BHK; 2 BHK also appears in resale. We confirm carpet on the unit.'],
      ['Ready to move?', 'Many towers were handed over years ago; later phases had a longer path. Status is tower-specific — we check before you travel.'],
      ['Who do I buy from?', 'Usually a resale seller, with society and (where relevant) RERA papers for that tower. We walk the documents first.'],
      ['How do I enquire?', 'Call Shree Ganesh Realty and say Crescent Parc or Rising Homes so we pull the right pocket.']
    ]),
    seoTitle: 'SARE Crescent Parc Sector 92 Gurugram | Apartments | Shree Ganesh Realty',
    seoDescription: 'SARE Crescent Parc apartments in Sector 92, Gurugram. Tower-wise guidance from Shree Ganesh Realty.'
  }),
  listing({
    id: 'bestech-park-view-sanskruti',
    slug: 'bestech-park-view-sanskruti',
    projectName: 'Bestech Park View Sanskruti',
    title: 'Bestech Park View Sanskruti, Sector 92, Gurugram',
    location: 'Sector 92, Gurugram',
    microLocation: 'Sector 92',
    category: 'Residential',
    propertyType: 'Apartment',
    configuration: '3 BHK, 4 BHK',
    status: 'Ready to Move / Resale',
    possession: 'Ready',
    developer: 'Bestech Group',
    shortDescription: 'Ready 3 and 4 BHK apartments at Bestech Park View Sanskruti, Sector 92 — a delivered Bestech community of about 12.7 acres.',
    fullDescription: 'Bestech Park View Sanskruti in Sector 92, Gurugram is a ready apartment project by Bestech Group: 3 BHK and 4 BHK homes on a campus of about 12.7 acres (hundreds of units; the developer has described hundreds of families already living there). It is a straightforward resale conversation in the same sector as Raheja Navodaya, Rising Homes and Signature Global City 92. Amenities typically include club, greens and security. Connectivity is New Gurugram — Pataudi Road, NH-48 and the Dwarka Expressway belt. We confirm the tower, size and society papers, then visit. Prices on request.',
    featured: true,
    amenities: ['Clubhouse', 'Landscaped greens', 'Kids’ play', 'Parking', 'Power backup', '24x7 security'],
    highlights: ['Bestech Group', 'Sector 92', '3 & 4 BHK', 'Ready community'],
    specifications: ['3 BHK and 4 BHK apartments', 'About 12.7 acres, multi-tower group housing'],
    gallery: G.floorA,
    nearby: ['Pataudi Road', 'NH-48', 'Dwarka Expressway', 'Raheja Navodaya / Rising Homes'],
    faq: faq([
      ['Where is Park View Sanskruti?', 'Sector 92, Gurugram. We map the drive from Pataudi Road, NH-48 or the expressway rather than quoting brochure minutes.'],
      ['What configurations?', '3 BHK and 4 BHK apartments. Share how many rooms you need and we will check live resale.'],
      ['Is it ready?', 'Yes. This is a delivered Bestech community. Current deals are resale — we verify dues and occupancy first.'],
      ['Who is the developer?', 'Bestech Group. Papers still get checked unit by unit.'],
      ['How do I visit?', 'Call or WhatsApp Shree Ganesh Realty with Sanskruti or Bestech Sector 92 as the brief.']
    ]),
    seoTitle: 'Bestech Park View Sanskruti Sector 92 | 3 & 4 BHK | Shree Ganesh Realty',
    seoDescription: 'Bestech Park View Sanskruti ready 3 and 4 BHK apartments in Sector 92, Gurugram. Enquire with Shree Ganesh Realty.'
  })
];

data.properties = [amarah].concat(extras);
fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n');
fs.writeFileSync(
  path.join(root, 'js', 'property-data.js'),
  'window.PROPERTY_DATA = ' + JSON.stringify(data) + ';\n'
);
console.log(data.properties.map((p) => p.slug).join('\n'));
console.log('count', data.properties.length);
