export interface NavSubGroup {
  heading: string;
  links: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  accent: 'red' | 'pink' | 'teal' | 'green' | 'orange';
  groups?: NavSubGroup[];
}

export const UTILITY_LINKS = [
  { label: 'Forums', href: 'http://forums.mumsinbahrain.net/' },
  { label: 'Blog', href: '#guides' },
  { label: 'Contact Us', href: '/contact-us' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/MumsInBahrain', key: 'fb' as const },
  { label: 'Instagram', href: 'https://instagram.com/MumsInBahrain', key: 'inst' as const },
  { label: 'Twitter', href: 'https://twitter.com/MumsInBahrain', key: 'tt' as const },
  { label: 'Pinterest', href: 'https://pinterest.com/', key: 'pin' as const },
];

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Classifieds', href: '/classified', accent: 'red' },
  {
    label: 'ABOUT BAHRAIN',
    href: '/node',
    accent: 'red',
    groups: [
      {
        heading: 'Moving To Bahrain',
        links: [
          { label: 'Discover Bahrain', href: '/discover-bahrain' },
          { label: 'Where to Stay?', href: '/where-stay-bahrain' },
          { label: 'Visas & Residency', href: '/visasandresidency' },
          { label: 'Medical Insurance', href: '/medical-insuarance-bahrain' },
          { label: 'Communicate In Arabic', href: '/communicate-arabic' },
          { label: 'Ramadan', href: '/ramadan-bahrain' },
          { label: 'How to get baby birth certificate', href: '/birth-certificate' },
          { label: 'Pulbic Holidays Bahrain', href: '/public-holidays-bahrain-2017' },
        ],
      },
      {
        heading: 'Getting Around',
        links: [
          { label: 'Emergency Numbers', href: '/emergency-numbers' },
          { label: 'Embassies', href: '/embassies' },
          { label: 'Ministries', href: '/ministries' },
          { label: 'Driving Instructors', href: '/bahrain-driving-instructors' },
          { label: 'Carpentry', href: '/carpentry' },
          { label: 'Cleaning Services and Home Maintenance', href: '/cleaning-services-and-home-maintenance' },
          { label: 'Charities', href: '/charities' },
          { label: 'Real Estate Agency', href: '/real-estate-agents' },
          { label: 'Car Parts & Repairs', href: '/car-parts-repairs' },
          { label: 'Removal Companies', href: '/shippingremoval-companies' },
        ],
      },
    ],
  },
  {
    label: 'Parenting',
    href: '/node',
    accent: 'pink',
    groups: [
      {
        heading: 'Pregnancy',
        links: [
          { label: 'Getting Pregnant', href: '/getting-pregnant' },
          { label: 'Labor & Birth', href: '/labor-birth' },
          { label: 'Labor: What it feels like', href: '/' },
          { label: 'Newborn', href: '/newborn' },
          { label: 'Online Consultations', href: '/ask-expert' },
        ],
      },
      {
        heading: 'Mums to Mums',
        links: [
          { label: 'Dentist', href: '/dentists-0' },
          { label: 'Salon & Spa', href: '/salon-spa' },
          { label: 'Pet Lovers', href: '/bahrain-pet-lovers' },
          { label: 'Back on the Move Osteopathy', href: '/back-move-osteopathy' },
          { label: 'Organic Shops', href: '/organic-shops' },
          { label: 'Landscaping', href: '/landscaping' },
        ],
      },
      {
        heading: 'Family Life',
        links: [
          { label: 'Real Life Stories', href: '/mother-stories-list' },
          { label: 'Travelling With Children', href: '/family-vacation-ideas' },
          { label: 'Nutrition', href: '/nutrition' },
          { label: 'Mothercare', href: '/mothercare' },
          { label: 'Relationship Consultant', href: '/ask-expert' },
          { label: 'Family Therapist', href: '/ask-expert' },
        ],
      },
      {
        heading: 'Groups',
        links: [
          { label: 'Breast Cancer Support Group', href: '/breast-cancer-support-group' },
          { label: 'Child Lost Support Group', href: '/child-loss-peer-support-group' },
          { label: 'Charities', href: '/charities' },
        ],
      },
    ],
  },
  {
    label: 'Education',
    href: '/',
    accent: 'teal',
    groups: [
      {
        heading: 'Schools',
        links: [
          { label: 'Nurseries & Pre-Schools', href: '/nurseries-pre-schools' },
          { label: 'Primary & Secondary Education', href: '/schools' },
          { label: 'Special Education', href: '/specialist-education' },
          { label: 'Private Tutors / Additional Learning', href: '/private-tutors-additional-learning' },
          { label: 'Language Tuition', href: '/language-tuition' },
          { label: 'Tuition Classes', href: '/tuition-classes' },
          { label: 'French Lessons', href: '/french-tuition' },
        ],
      },
      {
        heading: 'Back To School',
        links: [
          { label: 'Preparing For New School Year', href: '/preparing-new-school-year' },
          { label: 'Bahrain School Holidays 2015/2016', href: '/school-holidays-bahrain' },
          { label: 'After School Activities', href: '/after-school-activities' },
          { label: 'School Uniforms', href: '/school-uniforms' },
          { label: 'School Supplies', href: '/school-supplies' },
          { label: 'Learning Resources', href: '/childrens-books' },
          { label: 'Lunchbox Ideas', href: '/lunchbox' },
        ],
      },
    ],
  },
  {
    label: 'Health & Beauty',
    href: '/node',
    accent: 'green',
    groups: [
      {
        heading: 'Health Living',
        links: [
          { label: 'Health Tips', href: '/health-tips' },
          { label: 'Life Coaching & Stress Management', href: '/ask-expert' },
          { label: 'Book An Appointment', href: '/contact-us' },
        ],
      },
      {
        heading: 'MIB KITCHEN',
        links: [
          { label: 'Recipes', href: '/Bahrain-Guide' },
          { label: 'Cook Book', href: '/Bahrain-Guide' },
        ],
      },
      {
        heading: 'Health Experts',
        links: [{ label: 'Ask a Health Coach', href: '/ask-expert' }],
      },
      {
        heading: 'Family Healthcare',
        links: [
          { label: 'Hospitals', href: '/bahrain-hospitals' },
          { label: 'Pediatricans', href: '/ask-expert' },
          { label: 'Pharmacies', href: '/bahrain-pharmacies' },
          { label: 'Beauty', href: '/bahrain-beauty-salons-hairdressers' },
          { label: 'Fitness', href: '/gym-fitness-bahrain' },
          { label: 'Yoga & Pilates', href: '/yoga-pilates' },
        ],
      },
    ],
  },
  {
    label: 'Things To Do',
    href: '/node',
    accent: 'orange',
    groups: [
      {
        heading: 'Activities',
        links: [
          { label: 'Family Dining', href: '/family-dining' },
          { label: 'Kids Clubs & Entertaiment', href: '/kids-clubs-entertainment' },
          { label: 'Playgroups', href: '/playgroups' },
          { label: 'Family Clubs', href: '/family-clubs' },
          { label: 'Art & Craft', href: '/art-craft' },
          { label: 'Music', href: '/music' },
          { label: 'Dance Classes', href: '/dance-classes' },
          { label: 'Sports', href: '/sports' },
          { label: 'Azziza Birds Kingdom', href: '/azziza-birds-kingdom-0' },
          { label: 'Family Hotels', href: '/family-hotels' },
        ],
      },
      {
        heading: 'Birthday Parties',
        links: [
          { label: 'Birthday Party Ideas', href: '/birthday-parties' },
          { label: 'Games & Activities', href: '/games-activities' },
          { label: 'Party Planners', href: '/party-planners' },
          { label: 'Party Supplies', href: '/party-supplies' },
          { label: 'Party Catering', href: '/party-catering' },
          { label: 'Party Venues', href: '/party-venues' },
        ],
      },
      {
        heading: 'Events',
        links: [
          { label: 'Bahrain Events', href: '/bahrain-events' },
          { label: 'Brunches In Bahrain', href: '/brunches-bahrain' },
          { label: 'Summer Camps 2021', href: '/summer-camps-2021' },
          { label: 'Movies', href: '/movies-bahrain' },
          { label: 'Ramadan Offers 2019', href: '/ramadan-offers-2019' },
        ],
      },
      {
        heading: 'Shopping',
        links: [
          { label: 'Costume Shops', href: '/costume-shops' },
          { label: 'Baby Essentials', href: '/baby-equipment' },
          { label: 'Nursery Buys', href: '/nursery-buys' },
          { label: "Children's Books", href: '/childrens-books' },
          { label: 'Gifts & Trinkets', href: '/gifts-trinkets' },
          { label: 'Toys & Games', href: '/toys-games' },
          { label: 'Shopping malls', href: '/shopping-malls' },
        ],
      },
    ],
  },
  {
    label: 'Community',
    href: '/node',
    accent: 'red',
    groups: [
      {
        heading: 'Purple Card',
        links: [
          { label: 'What Is Purple Card?', href: '/what-purple-card' },
          { label: 'Where To Use?', href: '/purple-card' },
          { label: 'Where To Buy?', href: '/where-buy' },
        ],
      },
      {
        heading: 'Forum',
        links: [
          { label: 'General', href: 'http://forums.mumsinbahrain.net/' },
          { label: 'MiB Membership Card', href: 'http://forums.mumsinbahrain.net/forums/purple-card.36/' },
          { label: 'Health', href: 'http://forums.mumsinbahrain.net/forums/health.32/' },
          { label: 'Shopping', href: 'http://forums.mumsinbahrain.net/forums/shopping.40/' },
          { label: 'New to Bahrain / Moving', href: 'http://forums.mumsinbahrain.net/forums/new-to-bahrain-moving.38/' },
        ],
      },
      {
        heading: 'MIB Experts',
        links: [
          { label: 'Ask the Doctor', href: '/ask-doctor' },
          { label: 'Family Therapist', href: '/ask-expert' },
          { label: 'Relationship Consultant', href: '/ask-expert' },
          { label: 'Ask the Expert', href: '/ask-expert' },
          { label: 'Book An Appointment', href: '/contact-us' },
        ],
      },
    ],
  },
  { label: 'PlayGroups', href: '/playgroups', accent: 'green' },
];

export const TOP_SLIDER_BANNERS = [
  {
    img: '/assets/mib/Playgroup.jpg',
    href: '/playgroups',
    alt: 'Playgroups',
  },
  {
    img: '/assets/mib/random3_0.png',
    href: 'https://issuu.com/mumsinbahrain/docs/20th_edition_bahrain_mums',
    alt: 'Mums in Bahrain 20th Edition',
  },
  {
    img: '/assets/mib/ASK-A-DOCTOR.jpg',
    href: '/ask-doctor',
    alt: 'Ask the doctor',
  },
  {
    img: '/assets/mib/purple-card.jpg',
    href: '/purple-card',
    alt: 'Purple Card',
  },
];

export const PARTNER_BANNERS = [
  {
    img: '/assets/mib/firma-banner.png',
    href: 'https://www.mumsinbahrain.net/mysa2/api/index.php?out&a&227',
    alt: 'Partner Feature',
  },
  {
    img: '/assets/mib/rbhxmib-website-2017.png',
    href: 'https://www.mumsinbahrain.net/mysa2/api/index.php?out&a&65',
    alt: 'Royal Bahrain Hospital x Mums in Bahrain',
  },
];

export const ENTERTAINMENT_CARDS = [
  {
    title: 'Playgroups',
    href: '/Playgroups',
    img: '/assets/aistudio/playground_2_b14dbaa7.jpg',
    originalImg: '/assets/mib/kids_activities_0.jpg',
  },
  {
    title: 'Summer Camps',
    href: '/summer-camps-2017',
    img: '/assets/aistudio/Playground_33bddbf6.jpg',
    originalImg: '/assets/mib/resize-image.jpg',
  },
  {
    title: 'Purple Card',
    href: '/purple-card',
    img: '/assets/mib/Discover_purple1.jpg',
    originalImg: '/assets/mib/Discover_purple1.jpg',
  },
];

export const CLASSIFIEDS_ITEMS = [
  {
    href: '/bedroom-furniture-sale',
    img: '/assets/mib/1787200475500.jpg',
    title: 'Bedroom furniture...',
    desc: 'Used Dressing table and tv...',
  },
  {
    href: '/smart-samsung-tv',
    img: '/assets/mib/IMG-20260817-WA0012.jpg',
    title: 'Smart Samsung TV',
    desc: 'Samsung Smart TV works 1080p',
  },
  {
    href: '/neet-guides-cbse-books',
    img: '/assets/mib/IMG-20260810-WA0003.jpg',
    title: 'NEET GUIDES & CBSE...',
    desc: 'Neet guides for bio, chem and...',
  },
  {
    href: '/books-igcse-level',
    img: '/assets/mib/IMG-20260810-WA0007.jpg',
    title: 'Books for IGCSE & A...',
    desc: 'French books for IGCSEBio,...',
  },
  {
    href: '/books-novels-and-thesauras',
    img: '/assets/mib/IMG-20260805-WA0089.jpg',
    title: 'Books - Novels and...',
    desc: 'New York times best seller...',
  },
  {
    href: '/keyboard-stand-0',
    img: '',
    title: 'Keyboard Stand',
    desc: 'Hercules EZ-LOCK Keyboard...',
  },
  {
    href: '/items-sale-4',
    img: '/assets/mib/IMG_0232.jpeg',
    title: 'Items For Sale',
    desc: 'Dining Table + 6 Chairs - BD...',
  },
  {
    href: '/baby-safety-glass-pool-fencing',
    img: '/assets/mib/Pool_Glass_Fence.jpeg',
    title: 'Baby safety glass...',
    desc: 'A glass pool fence is a...',
  },
  {
    href: '/furniture-11',
    img: '/assets/mib/IMG_5772.jpeg',
    title: 'Furniture',
    desc: 'Mango wood coffee table and...',
  },
  {
    href: '/toys',
    img: '/assets/mib/IMG_5765.jpeg',
    title: 'Toys',
    desc: 'Nintendo switch Minimum use...',
  },
  {
    href: '/steam-deck-oled-1tb',
    img: '/assets/mib/WhatsApp_Image_2026-07-12_at_11.17.37_AM__2_.jpeg',
    title: 'Steam Deck - OLED...',
    desc: 'Steam Deck - OLED 1 TB...',
  },
  {
    href: '/sofa-2',
    img: '/assets/mib/image_13.jpg',
    title: 'Sofa',
    desc: 'Velvet sofa great...',
  },
  {
    href: '/lamps',
    img: '/assets/mib/IMG_5764.jpeg',
    title: 'Lamps',
    desc: 'Ceiling lamps Each 50 bd...',
  },
  {
    href: '/kitchen-items',
    img: '/assets/mib/f57abec5-6c85-42df-9d26-10edce770d2f.jpeg',
    title: 'Kitchen items',
    desc: 'Great shape blender. 7...',
  },
  {
    href: '/baby-change-mat-3',
    img: '/assets/mib/WhatsApp_Image_2025-12-07_at_14.25.37.jpeg',
    title: 'Baby change mat',
    desc: 'Shnuggle brand baby change...',
  },
  {
    href: '/unwanted-new-clothes',
    img: '/assets/mib/IMG_2861.jpeg',
    title: 'Unwanted new clothes',
    desc: 'Satin halter dress by British...',
  },
  {
    href: '/treadmill',
    img: '/assets/mib/WhatsApp_Image_2025-11-17_at_19.41.55__1_.jpeg',
    title: 'Treadmill',
    desc: 'Negotiable Price. Excellent...',
  },
  {
    href: '/fridge-0',
    img: '/assets/mib/WhatsApp_Image_2025-11-22_at_17.02.22.jpeg',
    title: 'Fridge',
    desc: 'Negotiable Price. Good...',
  },
  {
    href: '/sofacouch-sale',
    img: '/assets/mib/WhatsApp_Image_2025-11-17_at_19.41.55__2_.jpeg',
    title: 'Sofa/Couch for Sale',
    desc: 'Negotiable Price. Very Good...',
  },
  {
    href: '/balance-cycle-sale',
    img: '/assets/mib/IMG_9882.jpeg',
    title: 'Balance Cycle for...',
    desc: 'Balance bike for sale , with...',
  },
];

export const CATEGORY_GUIDES = [
  {
    id: 'ask-doctor',
    title: 'Ask the doctor',
    description:
      'Ask the doctor is a completely free service to all our Mums in Bahrain members. You can ask our network of doctors any health related questions.',
    href: '/ask-doctor',
    img: '/assets/mib/ask-the-doctor.jpg',
    variant: 'category-one' as const,
  },
  {
    id: 'birth-certificate',
    title: 'Birth Certificate',
    description:
      'A birth certificate is often needed for satisfying guidelines for proving birth, age, name, parentage and place of birth. Follow the steps outlined in this article to acquire a certificate.',
    href: '/birth-certificate',
    img: '/assets/mib/moving-to-bahrain.jpg',
    variant: 'category-two' as const,
  },
  {
    id: 'preparing-school',
    title: 'Preparing for New School Year',
    description:
      'The start of the new year, or joining a new school after a relocation, can be a daunting prospect for both children and parents.',
    href: '/preparing-new-school-year',
    img: '/assets/aistudio/school_building_58dd0348.jpg',
    variant: 'category-three' as const,
  },
  {
    id: 'moving-bahrain',
    title: 'Moving to Bahrain',
    description:
      "Moving to a new country is an exciting but daunting prospect. We've put together information to help you both before & during your move to Bahrain",
    href: '/discover-bahrain',
    img: '/assets/mib/ask-the-doctor.jpg',
    variant: 'category-one' as const,
  },
  {
    id: 'after-school',
    title: 'After School Activities',
    description:
      'Here we at Mums in Bahrain have put together some ideas, listing and resources that can help you and your children start school with confidence and success.',
    href: '/after-school-activities',
    img: '/assets/aistudio/School_d1be92c7.jpg',
    variant: 'category-two' as const,
  },
];

export const MORE_CARDS = [
  {
    title: 'Schools in Bahrain',
    href: 'https://www.mumsinbahrain.net/schools',
    img: '/assets/aistudio/School_d1be92c7.jpg',
    fallbackImg: '/assets/mib/3schol_0.jpg',
  },
  {
    title: 'Movies in Bahrain',
    href: 'https://www.mumsinbahrain.net/movies',
    img: '/assets/mib/cinema.jpg',
    fallbackImg: '/assets/mib/cinema.jpg',
  },
  {
    title: 'Party Catering in Bahrain',
    href: 'https://www.mumsinbahrain.net/party-catering',
    img: '/assets/mib/catering4_copy_0.jpg',
    fallbackImg: '/assets/mib/catering4_copy_0.jpg',
  },
  {
    title: 'Birthday Parties',
    href: 'http://new.mumsinbahrain.net/birthday-parties',
    img: '/assets/mib/bday_11.jpg',
    fallbackImg: '/assets/mib/bday_11.jpg',
    blankTitle: true,
  },
];

export const HAVE_YOU_SEEN_CARDS = [
  {
    title: 'Royal Hospital Bahrain',
    href: 'http://www.royalbahrainhospital.com/',
    img: '/assets/mib/hospital2.jpg',
  },
  {
    title: "Sard Child's Cultural House, Bahrain",
    href: 'http://www.sardculture.com/',
    img: '/assets/mib/more-3.jpg',
  },
  {
    title: 'purple-card',
    href: 'http://new.mumsinbahrain.net/purple-card',
    img: '/assets/mib/_Purple_Card_600x403.jpg',
  },
  {
    title: 'Bahrain Cancer Society',
    href: 'http://www.bahraincancer.com/bcs_cancer_national_campaign.asp',
    img: '/assets/mib/bahrain_society1.jpg',
  },
];

export const RECIPES_ITEMS = [
  {
    title: 'WELSH CAKES',
    href: '/welsh-cakes',
    img: '/assets/mib/WELSH_CAKES.jpg',
  },
  {
    title: 'CHOCOLATE CHIP COOKIES',
    href: '/chocolate-chip-cookies',
    img: '/assets/mib/a5371459-75b5-4545-b1b9-89bcf1ffb9dc.jpg',
  },
  {
    title: 'CHOCOLATE SHAWARMA',
    href: '/chocolate-shawarma',
    img: '',
  },
];

export const EVENT_TABS = [
  {
    id: 'summer-camps',
    label: 'Summer Camps',
    flyers: [
      { img: '/assets/mib/Bright__bi_Summer_Club_2015.jpg', alt: 'Bright Beginnings Summer Camp 2015' },
      { img: '/assets/mib/Play_Summer_Camp_Flier_2015_.jpg', alt: 'Play- Seef Mall Summer Camp 2015' },
      { img: '/assets/mib/Summer_Camp_life_fit.JPG', alt: 'Studio Ceramics Summer Camp 2015' },
      { img: '/assets/mib/Summer_Camp_Studio_Ceramics.jpg', alt: 'Studio Ceramics Summer Camp 2015' },
      { img: '/assets/mib/Summer_Camp_Pingus_2015.jpg', alt: '' },
      { img: '/assets/mib/kidsacademy.jpg', alt: 'Kids Academy' },
      { img: '/assets/mib/keystone_summercamp.jpg', alt: 'Summer Camp 2015' },
    ],
  },
  {
    id: 'brunches',
    label: 'Brunches',
    flyers: [
      { img: '/assets/mib/01-Flavours-Around-the-world2_mniejszy.jpg', alt: '' },
      { img: '/assets/mib/Seafood-Night.jpg', alt: '' },
      { img: '/assets/mib/03-Grill-and-Pasta.jpg', alt: '' },
      { img: '/assets/mib/03-Grill-and-Pasta_0.jpg', alt: '' },
      { img: '/assets/mib/Steak-Night.jpg', alt: '' },
    ],
  },
  {
    id: 'jobs',
    label: 'Jobs',
    flyers: [],
    note: '1',
  },
  {
    id: 'bahrain-events',
    label: 'Bahrain Events',
    flyers: [
      { img: '/assets/mib/03-Grill-and-Pasta_0.jpg', alt: '' },
      { img: '/assets/mib/chuckle_club_June.jpg', alt: '' },
      { img: '/assets/mib/PLAY-LITTLEWARRIORCOURSE.jpg', alt: '' },
      { img: '/assets/mib/01-Flavours-Around-the-world2_mniejszy.jpg', alt: '' },
      { img: '/assets/mib/Steak-Night.jpg', alt: '' },
    ],
  },
  {
    id: 'seminars',
    label: 'Seminars',
    flyers: [
      { img: '/assets/mib/PLAY-LITTLEWARRIORCOURSE.jpg', alt: '' },
      { img: '/assets/mib/emailinvite.jpg', alt: '' },
    ],
  },
  {
    id: 'others',
    label: 'Others',
    flyers: [
      { img: '/assets/mib/GH-Sun-and-Fun_Flyer.jpg', alt: '' },
      { img: '/assets/mib/chuckle_club_June.jpg', alt: '' },
      { img: '/assets/mib/emailinvite.jpg', alt: '' },
      { img: '/assets/mib/Seafood-Night.jpg', alt: '' },
      { img: '/assets/mib/Steak-Night.jpg', alt: '' },
    ],
  },
];

export const MOTHER_STORIES = [
  {
    name: 'Fatima AlAlawi',
    country: 'Bahrain',
    href: '/fatima-alalawi',
    img: '/assets/mib/interview1.jpg',
    alt: 'Fatima AlAlawi',
  },
  {
    name: 'Abeer Rasti',
    country: 'Bahrain',
    href: '/abeer-rasti',
    img: '/assets/mib/abeer_0.jpg',
    alt: 'Abeer Rasti',
  },
  {
    name: 'Musheera',
    country: 'Bahrain',
    href: '/musheera',
    img: '/assets/mib/IMG_8569.JPG',
    alt: "Musheera's Story",
  },
  {
    name: 'Caroline',
    country: 'South Africa',
    href: '/caroline',
    img: '/assets/mib/unnamed.jpg',
    alt: "Caroline's Story",
  },
];

export const DIRECTORY_GETTING_AROUND = [
  { name: 'A Box of Goodness', detail: '32166900 Sanabis' },
  { name: 'Abdul Kasem', detail: '34362013' },
  { name: 'Ahmadi Packing & Forwarding', detail: '17402176, 38384528, 36424881 Manama, Bahrain' },
];

export const DIRECTORY_ACTIVITIES = [
  { name: 'EZ Pottery Studio', detail: '39429447 Jannusan' },
  { name: 'Aces Taekwondo Academy', detail: '39658741 Amwaj Islands (Tala)' },
  { name: 'Albanna Taekwondo Center', detail: '36668390 Juffair' },
];

export const FOOTER_COLUMNS = [
  [
    {
      heading: 'About Bahrain',
      links: [
        { label: 'Visiting Bahrain', href: '/visasandresidency' },
        { label: 'Residential Areas in Bahrain', href: '/where-stay-bahrain' },
        { label: 'Family Clubs', href: '/family-clubs' },
        { label: 'Public Holidays Bahrain', href: '/public-holidays-bahrain-2017' },
      ],
    },
    {
      heading: 'Beauty',
      links: [
        { label: 'Healthy Recipes', href: '/Bahrain-Guide' },
        { label: 'Fitness', href: '/gym-fitness-bahrain' },
        { label: 'Nutritions', href: '/nutrition' },
        { label: 'Massage And Spa', href: '/' },
      ],
    },
    {
      heading: 'Events',
      links: [],
    },
  ],
  [
    {
      heading: 'Education',
      links: [
        { label: 'Schools', href: '/schools' },
        { label: 'Back To School', href: '/preparing-new-school-year' },
        { label: 'Children’s Furniture', href: '/childrens-furniture' },
        { label: 'Learning Resources', href: '/childrens-books' },
      ],
    },
    {
      heading: 'Parenting',
      links: [
        { label: 'Baby Shops', href: '/baby-equipment' },
        { label: 'Real Life Stories', href: '/mother-stories-list' },
        { label: 'Mothercare', href: '/mothercare' },
        { label: 'Online Consultations', href: '/ask-expert' },
      ],
    },
    {
      heading: 'Brunches in Bahrain',
      links: [],
    },
  ],
  [
    {
      heading: 'Purple Club',
      links: [
        { label: 'What Is Purple Card', href: '/what-purple-card' },
        { label: 'Where To Use', href: '/purple-card' },
        { label: 'Where To Buy', href: '/where-buy' },
        { label: 'Purple Card Offers', href: '/purple-card' },
      ],
    },
    {
      heading: 'Expert Corner',
      links: [
        { label: 'Ask A Doctor', href: '/ask-doctor' },
        { label: 'Relationship Consultant', href: '/ask-expert' },
        { label: 'Family Therapist', href: '/ask-expert' },
        { label: 'Life Coaching', href: '/ask-expert' },
      ],
    },
    {
      heading: 'Mums In Business',
      links: [],
    },
  ],
  [
    {
      heading: 'Explore Mums Website',
      links: [
        { label: 'Baby Essentials', href: '/nursery-buys' },
        { label: 'Children’s Books', href: '/childrens-books' },
        { label: 'Gifts Shops', href: '/gifts-trinkets' },
        { label: 'Toys&Games Shops', href: '/toys-games' },
        { label: 'Summer Camps Bahrain', href: '/summer-camps-2021' },
        { label: 'Movie Timings', href: '/' },
        { label: 'Activity Centers', href: '/kids-clubs-entertainment' },
        { label: 'Family Clubs', href: '/family-clubs' },
        { label: 'Aziza Birds Kingdom', href: '/azziza-birds-kingdom-0' },
        { label: 'Real Estate Agency', href: '/real-estate-agents' },
        { label: 'Charities', href: '/charities' },
        { label: 'Removal Companies', href: '/shippingremoval-companies' },
        { label: 'Birthday Venues', href: '/party-venues' },
      ],
    },
    {
      heading: 'Contact Us',
      links: [],
    },
  ],
];
