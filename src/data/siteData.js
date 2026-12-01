export const EVENT_INFO = {
  brandName: 'TerraPulse',
  year: '2027',
  tagline: 'Asia-Pacific Agrifood Innovation Summit',
  dates: '23–24',
  month: 'March',
  fullDateLabel: '23–24 March 2027',
  targetIsoDate: '2027-03-23T09:00:00+11:00',
  venue: 'Melbourne Convention & Exhibition Centre',
  city: 'Melbourne, Australia',
  organiser: 'AgriFuture Nexus Australia',
  heroHeadlineLine1: 'Tickets are',
  heroHeadlineLine2: 'available now.',
  heroSubtext:
    'Join 2,000+ producers, founders, researchers, and global investors shaping climate-resilient food systems in Melbourne.',
  heroVideoUrl: 'https://assets.mixkit.co/videos/35854/35854-720.mp4',
  promoVideoUrl: 'https://assets.mixkit.co/videos/15959/15959-720.mp4',
  heroPosterUrl:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/The_combine_Claas_Lexion_584_in_the_wheat_harvest.jpg/1280px-The_combine_Claas_Lexion_584_in_the_wheat_harvest.jpg',
};

export const INTRO_SECTION_DATA = {
  eyebrow: 'Melbourne 2027 • Global Convening',
  heading: 'Where Australian producers meet frontier food-system capital and deep tech.',
  paragraph:
    'TerraPulse brings together broadacre farmers, protected-cropping pioneers, food manufacturers, soil scientists, venture investors, and policymakers for two days of high-impact exchange. Explore live robotics demonstrations, commercial carbon frameworks, and export-ready innovations built for resilient Asia-Pacific agriculture.',
  image:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/XAG_drone%2C_Agritechnica_2023%2C_Hanover_%28P1160326%29.jpg/1280px-XAG_drone%2C_Agritechnica_2023%2C_Hanover_%28P1160326%29.jpg',
  imageAlt: 'Autonomous agricultural drone showcased for precision crop management',
  ctaLabel: 'Explore the 2027 Program',
};

export const EDITORIAL_SPOTLIGHT_DATA = {
  sectionTitle: 'Featured Briefings & Field Reports',
  verticalImage:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/IFarm.fi_Vertical_farm_Finland.jpg/1280px-IFarm.fi_Vertical_farm_Finland.jpg',
  verticalImageAlt: 'Multi-tier indoor vertical hydroponic farm',
  articles: [
    {
      id: 'ed-1',
      category: 'Insights',
      date: '18 Nov 2026',
      title: 'Inside Victoria’s Autonomous Glasshouse Corridor: Scaling Controlled-Environment Yields',
      excerpt:
        'AI-driven climate orchestration and closed-loop water recycling are cutting energy intensity by 38% across Australian commercial glasshouses.',
      linkLabel: 'Read full briefing',
    },
    {
      id: 'ed-2',
      category: 'AgTech',
      date: '11 Nov 2026',
      title: 'Swarm Robotics in Broadacre Cropping: From Trial Paddocks to Commercial Fleets',
      excerpt:
        'Why lightweight autonomous weeding units are outperforming heavy machinery in wet-season grain and pulse production.',
      linkLabel: 'Explore robotics report',
    },
    {
      id: 'ed-3',
      category: 'Capital',
      date: '03 Nov 2026',
      title: '2027 APAC Agrifood Capital Outlook: Where Institutional Funds Are Deploying Next',
      excerpt:
        'A closer look at $4.2B in active climate and food-system venture capital targeting biological inputs and cold-chain automation.',
      linkLabel: 'View capital analysis',
    },
  ],
};

export const NAV_ITEMS = [
  {
    label: 'Event',
    href: '#explore-news',
    children: [
      { label: 'Find your path', href: '#intro' },
      { label: 'Emerging leaders program', href: '#latest-news' },
      { label: 'Partners & exhibitors', href: '#explore-news' },
      { label: 'Partnership opportunities', href: '#newsletter' },
      { label: 'Sideline events', href: '#latest-news' },
      { label: 'Startups & scaleups', href: '#explore-news' },
    ],
  },
  {
    label: 'Past Events',
    href: '#latest-news',
    children: [
      { label: 'TerraPulse 2026 — Brisbane', href: '#latest-news' },
      { label: 'TerraPulse 2025 — Perth', href: '#latest-news' },
      { label: 'TerraPulse 2024 — Sydney', href: '#latest-news' },
    ],
  },
  { label: 'News & Insights', href: '#explore-news' },
  { label: 'About', href: '#intro' },
  { label: 'Contact', href: '#newsletter' },
];

export const FILTER_TYPES = ['All', 'Insights', 'News', 'Resources'];

export const YEAR_TAGS = ['2027', '2026', '2025'];

export const POPULAR_TOPICS = [
  'AgTech',
  'Robotics',
  'Soil Carbon',
  'Climate Resilience',
  'Vertical Farming',
  'Venture Capital',
  'Biosecurity',
  'Supply Chain',
  'Water Tech',
  'Podcast',
  'Startup',
  'Sustainability',
];

export const FEATURED_ARTICLES = [
  {
    id: 1,
    featured: true,
    type: 'Insights',
    eventTag: 'TerraPulse 2027',
    year: '2027',
    topics: ['AgTech', 'Robotics', 'Sustainability'],
    title: 'Precision Drone Telemetry: Cutting Spray Inputs Across Australian Grain Belts',
    excerpt:
      'High-resolution multispectral mapping combined with variable-rate drone application is helping growers reduce input costs while improving paddock-level soil and crop resilience.',
    relatedParagraph:
      'Across Western Australia, South Australia, and Victoria, commercial grain and horticulture enterprises are pairing aerial telemetry with automated spot-spraying fleets. At TerraPulse 2027, growers and engineering leads will share verified ROI benchmarks from 120,000+ hectares of commercial deployment.',
    date: '18 Nov 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Agricultural_drone_spraying_on_paddy_field.jpg/1280px-Agricultural_drone_spraying_on_paddy_field.jpg',
  },
  {
    id: 2,
    featured: false,
    type: 'News',
    eventTag: 'TerraPulse 2027',
    year: '2027',
    topics: ['Robotics', 'Startup', 'AgTech'],
    title: 'Melbourne Startup Showcase Opens Applications for 40 Deep-Tech Founders',
    excerpt: 'Early-stage agrifood ventures pitch directly to APAC climate and food-system VCs.',
    date: '12 Nov 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Drone_crop_fertilizer.jpg/1280px-Drone_crop_fertilizer.jpg',
  },
  {
    id: 3,
    featured: false,
    type: 'Insights',
    eventTag: 'Insights',
    year: '2027',
    topics: ['Soil Carbon', 'Climate Resilience', 'Sustainability'],
    title: 'Broadacre Carbon Verification: What Growers Need From Satellite Telemetry',
    excerpt: 'Bridging low-cost remote sensing with audit-grade soil organic carbon credits.',
    date: '04 Nov 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Combine_in_wheat_field.jpg/1280px-Combine_in_wheat_field.jpg',
  },
  {
    id: 4,
    featured: false,
    type: 'Resources',
    eventTag: 'Resources',
    year: '2026',
    topics: ['Water Tech', 'Supply Chain'],
    title: 'Smart Irrigation Benchmarks Across Murray-Darling Horticulture Hubs',
    excerpt: 'Sensor-driven scheduling cuts water waste and protects export-grade fruit.',
    date: '27 Oct 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Lexington_Farm_Irrigation_Lexington%2C_SC.jpg/1280px-Lexington_Farm_Irrigation_Lexington%2C_SC.jpg',
  },
  {
    id: 5,
    featured: false,
    type: 'Insights',
    eventTag: 'Podcast',
    year: '2026',
    topics: ['Vertical Farming', 'Podcast', 'Venture Capital'],
    title: 'Field Notes Ep. 42: Commercialising Indoor Hydroponics at Regional Scale',
    excerpt: 'Founders unpack LED energy economics, co-location, and retail contracts.',
    date: '09 Oct 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Indoor_Hydroponics_of_Morus%2C_Japan_%2838459770052%29.jpg/1280px-Indoor_Hydroponics_of_Morus%2C_Japan_%2838459770052%29.jpg',
  },
];

export const LATEST_ARTICLES = [
  {
    id: 101,
    type: 'News',
    eventTag: 'TerraPulse 2027',
    title: 'Early-Bird Delegate Passes Now Open for Melbourne 2027',
    excerpt:
      'Secure priority access to mainstage keynotes, technical field tours across regional Victoria, and curated investor-founder roundtables designed to accelerate commercial partnerships.',
    date: '25 Nov 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/The_combine_Claas_Lexion_584_in_the_wheat_harvest.jpg/1280px-The_combine_Claas_Lexion_584_in_the_wheat_harvest.jpg',
  },
  {
    id: 102,
    type: 'Insights',
    eventTag: 'Insights',
    title: 'Regional Solar Microgrids: Cutting Cold-Storage & Dairy Energy Costs by 44%',
    excerpt:
      'A practical ROI framework from Australian dairy and packhouse operators combining agrivoltaics with on-site battery storage to stabilise peak tariff exposure.',
    date: '15 Nov 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Chittering_Solar_Farm_-_geograph.org.uk_-_3154095.jpg/1280px-Chittering_Solar_Farm_-_geograph.org.uk_-_3154095.jpg',
  },
  {
    id: 103,
    type: 'Resources',
    eventTag: 'Resources',
    title: 'Protected Cropping Playbook: Climate-Controlled Hydroponic Expansion',
    excerpt:
      'Engineering and unit-economics lessons from commercial growers scaling year-round leafy greens and berries near Australian metropolitan logistics corridors.',
    date: '06 Nov 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Oaks_Hydroponics_2.jpg/1280px-Oaks_Hydroponics_2.jpg',
  },
  {
    id: 104,
    type: 'Insights',
    eventTag: 'Sustainability',
    title: 'Aerial Vineyard Monitoring & Drought-Resilient Canopy Management',
    excerpt:
      'Viticulture researchers share five-year trial data on thermal drone imaging, precision deficit irrigation, and soil moisture retention across South Australia.',
    date: '28 Oct 2026',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Aerial_View_-_Landschaft_Markgr%C3%A4flerland1.jpg/1280px-Aerial_View_-_Landschaft_Markgr%C3%A4flerland1.jpg',
  },
];

export const CONTRIBUTORS = [
  {
    id: 'c1',
    name: 'Dr. Claire Henderson',
    role: 'Chief Scientist, Southern Soil Lab',
    location: 'Melbourne, VIC',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&fit=crop&crop=faces',
  },
  {
    id: 'c2',
    name: 'Marcus Thorne',
    role: 'Managing Partner, Outback Ventures',
    location: 'Sydney, NSW',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&fit=crop&crop=faces',
  },
  {
    id: 'c3',
    name: 'Priya Nair',
    role: 'Founder & CEO, Verdant Robotics',
    location: 'Adelaide, SA',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&fit=crop&crop=faces',
  },
  {
    id: 'c4',
    name: 'Liam O’Connor',
    role: 'Broadacre Producer & Chair, GrainNext',
    location: 'Toowoomba, QLD',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&fit=crop&crop=faces',
  },
  {
    id: 'c5',
    name: 'Daniel Tan',
    role: 'Director of APAC Food Systems',
    location: 'Perth, WA',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&fit=crop&crop=faces',
  },
];

export const SECTORS = [
  'Primary Production / Farming',
  'AgTech & Robotics',
  'Food & Beverage Manufacturing',
  'Research & Academia',
  'Venture Capital & Finance',
  'Policy & Government',
  'Supply Chain & Logistics',
];

export const INDUSTRIES = [
  'Grains & Oilseeds',
  'Horticulture & Protected Cropping',
  'Dairy & Livestock',
  'Viticulture & Wine',
  'Aquaculture & Fisheries',
  'Biologicals & Crop Inputs',
  'Precision Agriculture & Drones',
  'Food Processing & Packaging',
  'Climate & Carbon Markets',
  'Water & Irrigation Tech',
  'Alternative Proteins',
  'Supply Chain & Traceability',
];

export const COUNTRIES = [
  'Australia',
  'New Zealand',
  'Singapore',
  'United States',
  'United Kingdom',
  'Canada',
  'India',
  'Japan',
  'Germany',
  'Netherlands',
  'Brazil',
  'Other',
];
