// The Farm School — single source of truth for page content.
// Every fact, name, price, date and quote here is carried from the client brief,
// the existing site data, or the Community Picnic registration guide. Nothing invented.

export const SITE = {
  name: 'The Farm School',
  tagline: 'The world is a classroom. And our curriculum is LIFE.',
  email: 'thefarmschoolddn@gmail.com',
  phoneDisplay: '+91 89793 49520',
  phoneDisplayAlt: '+91-8979349520',
  phoneTel: '+918979349520',
  whatsapp: '918979349520',
  address: {
    line1: 'Banjarewala Grunt Village',
    line2: 'near Biharigarh, Uttarakhand',
    route: 'Delhi-Dehradun Expressway route',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=30.122694%2C77.881111',
  instagram: 'https://instagram.com/thefarmschool',
  credits: 'Conceptualised, designed and curated by Phirki Edutainment.',
  venuePartner: 'Hosting Farm Partner: Masers Grandpaa.',
  metaDescription:
    'The Farm School is a Forest School rooted in a farm. Children learn through nature, food, animals, farming, artisans, communities and real-world experiences.',
} as const;

export function wa(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export interface NavLink {
  href: string;
  label: string;
}

export const NAV: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Our Curriculum' },
  { href: '/farm-club', label: 'Farm Club' },
  { href: '/campus', label: 'Visit the Farm' },
  { href: '/collaborate', label: 'Collaborate' },
  { href: '/about', label: 'Our Story' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Learn with us',
    links: [
      { href: '/programs', label: 'Our Curriculum' },
      { href: '/farm-club', label: 'Farm Club / Sunday School' },
      { href: '/campus', label: 'Visit the Farm' },
      { href: '/collaborate', label: 'Collaborate' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { href: '/about', label: 'Our Story' },
      { href: '/stories', label: 'Stories' },
      { href: '/contact', label: 'Contact' },
      { href: '/events', label: 'Experiences & Events' },
    ],
  },
];

export const LEGAL_LINKS: NavLink[] = [
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/media-consent', label: 'Media consent' },
  { href: '/booking-terms', label: 'Booking & cancellation' },
  { href: '/accessibility', label: 'Accessibility' },
];

/* ————————————————————————————————————————— HOME ————————————————————————————————————————— */

export const HERO = {
  title: 'The world is a classroom.',
  lede: 'And our curriculum is LIFE. A Forest School rooted in a farm.',
  description:
    'We believe learning doesn’t need four walls. It happens in the fields, with animals, through soil, food, nature, people and everyday experiences.',
  image: '/assets/hero/home-hero.jpg',
  imageAlt: 'Children walking through the fields at The Farm School campus near Dehradun',
};

export const MANIFESTO = {
  body: 'We don’t just teach subjects. We create experiences that connect learning with life.',
};

/** Source copy and facts below are taken from the client-provided website brief. */
export const BRAND_COPY = {
  supportingLine: 'And our curriculum is LIFE.',
  positioning: 'A Forest School rooted in a farm.',
  learningLine: 'Not just learning about life. Learning through life.',
  manifesto: "WE DON'T FOLLOW A TEXTBOOK. WE FOLLOW LIFE.",
  realWorldLine: 'Real People. Real Places. Real Projects.',
  peopleText:
    'A farmer teaches us about soil. A beekeeper introduces us to pollination. A baker helps us understand fermentation. An artisan teaches us how to create with our hands.',
  closing:
    'We are building a world where learning is not something children prepare for. Learning is something they live.',
  shortDescription:
    'The Farm School is a Forest School rooted in a farm. We take learning beyond textbooks and four walls through nature, farming, food, animals, artisans, real-life projects and everyday experiences. Our curriculum is life, and our purpose is the holistic development of curious, confident, compassionate and capable individuals.',
  finalThought:
    'The Farm School is not just a place children visit. It is a way of learning that can travel anywhere.',
} as const;

export const DEVELOPMENT_AREAS = [
  {
    title: 'Physical development',
    body: 'Movement, motor skills, coordination and outdoor play.',
  },
  {
    title: 'Cognitive development',
    body: 'Critical thinking, curiosity, problem-solving and reasoning.',
  },
  {
    title: 'Social development',
    body: 'Teamwork, communication, collaboration and community participation.',
  },
  {
    title: 'Emotional development',
    body: 'Empathy, confidence, patience and emotional awareness.',
  },
  {
    title: 'Creative development',
    body: 'Imagination, design, making and artistic expression.',
  },
  {
    title: 'Environmental awareness',
    body: 'Ecological understanding, sustainability and respect for nature.',
  },
] as const;

export const CURRICULUM_MODULES = [
  {
    id: 'soil-to-life',
    title: 'Soil to Life: The Living Earth',
    topics: 'Soil science and vermicomposting; waste management and composting; seeds and germination; microgreens and growing food; hydroponics and biodomes.',
  },
  {
    id: 'bees-biodiversity',
    title: 'The World of Bees & Biodiversity',
    topics: 'Pollination and beekeeping; honey harvesting; insects, bugs and butterflies; birdwatching and bird feeders; wildlife and biodiversity.',
  },
  {
    id: 'milk-microbes',
    title: 'Milk, Microbes & Fermentation',
    topics: 'The journey of milk; milk to paneer, cheese and ghee; gut microbiome and good bacteria; fermentation and sourdough; probiotics and food science.',
  },
  {
    id: 'grain-to-plate',
    title: 'Grain to Plate: The Food Journey',
    topics: 'Crop journeys and harvesting; grain to flour to bread; traditional baking; jaggery making; seasonal vegetable picking; decoding the thali.',
  },
  {
    id: 'build-make-create',
    title: 'Build, Make & Create',
    topics: 'Mud architecture and mud houses; pottery and clay modelling; carpentry and mechanics; engineering with natural materials; design and making; coding and problem-solving projects.',
  },
  {
    id: 'animal-care',
    title: 'Animal Care & Rural Life',
    topics: 'Animal behaviour and care; cows and farm animals; animal nutrition and veterinary care; nomadic herds; farmers and rural communities.',
  },
  {
    id: 'body-health',
    title: 'Body, Health & Wellbeing',
    topics: 'Gut health and nutrition; naturopathy; natural ingredients and skincare; food awareness and mindful eating; hygiene and everyday health.',
  },
  {
    id: 'life-skills',
    title: 'Life Skills & Entrepreneurship',
    topics: 'Sustainable product creation; kidspreneurs and farmers’ markets; financial literacy; communication and storytelling; community projects and collaboration.',
  },
] as const;

export const LEARNING_PATHWAYS = [
  {
    id: 'come-to-farm',
    title: 'Come to The Farm School',
    body: 'Visit our rural living classroom for private farm tours, school field trips, community picnics, birthday celebrations, short courses, workshops and seasonal experiences.',
    cta: 'Plan Your Farm Visit',
    href: '/campus',
  },
  {
    id: 'farm-school-goes-places',
    title: 'Farm School Goes Places',
    body: 'We bring our philosophy and programmes to schools, institutions, communities and organisations.',
    cta: 'Bring Farm School to Your School',
    href: '/collaborate',
  },
  {
    id: 'sunday-school',
    title: 'Sunday School',
    body: 'A city-facing, regular programme where children and families can join hands-on learning sessions, short courses and creative workshops.',
    cta: 'Explore Sunday School',
    href: '/farm-club',
  },
] as const;

export const COLLABORATION_OFFERINGS = [
  'Farm Lab in Schools',
  'Weekly Farm Club at schools',
  'Experiential curriculum design',
  'Expert and practitioner sessions',
  'Teacher training',
  'Field trips to the farm',
  'Corporate family learning',
] as const;

export const FARM_VISIT_OPTIONS = [
  {
    title: 'Private farm tours',
    body: 'Visit the farm as a group and explore learning through place, people and everyday experiences.',
  },
  {
    title: 'School field trips',
    body: 'Bring a class to connect classroom questions with real-world experiences.',
  },
  {
    title: 'Community picnics',
    body: 'Gather with family and community for a shared day of learning and participation.',
  },
  {
    title: 'Birthday celebrations',
    body: 'Celebrate together in a farm setting with hands-on experiences.',
  },
  {
    title: 'Short courses & workshops',
    body: 'Explore a topic through an experience, experiment, project or something participants create.',
  },
  {
    title: 'Seasonal experiences',
    body: 'Discover themes connected to nature, food, farming, animals, making and the changing seasons.',
  },
] as const;

export const FARM_CLUB = {
  positioning: 'One Sunday. One Living Classroom. A Lifetime of Learning.',
  description:
    'Farm Club is a proposed regular Sunday learning community where children become explorers, makers, thinkers and problem-solvers. Instead of one-time visits, children join a continuing, hands-on learning journey.',
  joinSteps: [
    'Register',
    'Choose a membership plan',
    'Join the Sunday sessions',
    'Explore a new theme or continue a project',
    'Learn from practitioners',
    'Build a personal project and learning portfolio',
  ],
  sunday: [
    { title: 'Welcome & Circle Time', body: 'Connect, share, observe and introduce the day’s big question.' },
    { title: 'Farm Exploration', body: 'Nature walks, animal interactions, farm observations and seasonal discoveries.' },
    { title: 'The Living Lab', body: 'Hands-on experiments, making, growing, building or investigating.' },
    { title: 'Meet the Practitioner', body: 'Learn from farmers, artisans, doctors, beekeepers, bakers and other experts.' },
    { title: 'Real-Life Project', body: 'Apply the learning by creating, solving or building something.' },
    { title: 'Community Meal & Food Meditation', body: 'Understand food, share a meal and practise gratitude.' },
    { title: 'Reflection & Sharing', body: 'What did we discover? What questions do we have? What will we explore next?' },
  ],
  plans: [
    { title: 'Trial Sunday', body: 'One session to experience the programme before joining.' },
    { title: 'Monthly Club', body: 'Four Sunday sessions per month.' },
    { title: 'Term Membership', body: 'A structured 12-week learning journey.' },
  ],
  journey: [
    { week: '01', theme: 'Soil & Compost', project: 'Make a compost ecosystem' },
    { week: '02', theme: 'Seeds & Growing', project: 'Start a microgreen garden' },
    { week: '03', theme: 'Bees & Pollination', project: 'Create a pollinator garden' },
    { week: '04', theme: 'Animal Care', project: 'Understand animal needs' },
    { week: '05', theme: 'Milk Lab', project: 'Make paneer or butter' },
    { week: '06', theme: 'Fermentation', project: 'Start a fermentation experiment' },
    { week: '07', theme: 'Grain to Bread', project: 'Grind, knead and bake' },
    { week: '08', theme: 'Mud Architecture', project: 'Build a mini mud house' },
    { week: '09', theme: 'Water & Irrigation', project: 'Design a water system' },
    { week: '10', theme: 'Bugs & Biodiversity', project: 'Create a bug hotel' },
    { week: '11', theme: 'Natural Materials', project: 'Make something useful' },
    { week: '12', theme: 'Harvest & Market', project: 'Host a mini farmers’ market' },
  ],
  benefits: [
    'Farm Club membership card',
    'Personal learning and project portfolio',
    'Monthly project showcases',
    'Interaction with visiting practitioners',
    'Priority registration for special experiences',
    'Opportunities to participate in community projects',
  ],
  note: 'This is a proposed sample journey. Themes can rotate with seasons, age groups and ongoing projects. Session timings, age bands, capacity and membership prices are to be finalised by The Farm School team.',
} as const;

export interface Pillar {
  id: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  span: 'wide' | 'tall' | 'standard';
}

export const PILLARS: Pillar[] = [
  {
    id: 'land',
    title: 'Living land & agriculture',
    body: 'Seed beds, terraces and seasonal crops that children sow, tend and harvest themselves.',
    image: '/assets/pillars/learn-from-life.jpg',
    imageAlt: 'Children working the soil in the market garden',
    span: 'wide',
  },
  {
    id: 'craft',
    title: 'Hands-on craft & maker studio',
    body: 'Pottery wheels, bamboo looms and wood benches taught by master artisans from the village.',
    image: '/assets/pillars/learn-from-people.jpg',
    imageAlt: 'An artisan guiding a child at the pottery wheel',
    span: 'standard',
  },
  {
    id: 'academics',
    title: 'Holistic foundational academics',
    body: 'Literacy and numeracy grow out of measurement, storytelling and the work of the day.',
    image: '/assets/pillars/reconnect-nature.jpg',
    imageAlt: 'A facilitator reading with children outdoors',
    span: 'standard',
  },
  {
    id: 'nourishment',
    title: 'Farm-to-table nourishment',
    body: 'Meals cooked from the morning harvest, eaten together at the long outdoor table.',
    image: '/assets/pillars/build-connections.jpg',
    imageAlt: 'A shared farm-to-table lunch prepared from the harvest',
    span: 'wide',
  },
];

export interface DayRhythm {
  time: string;
  title: string;
  body: string;
  image: string;
}

export const DAY_RHYTHM: DayRhythm[] = [
  {
    time: '8:30 AM',
    title: 'Morning circle & animal care',
    body: 'The day opens barefoot in the paddock: feeding the goats, checking the hens, naming what changed overnight.',
    image: '/assets/curated/nature-play.jpg',
  },
  {
    time: '10:00 AM',
    title: 'Soil, seed & ecology lab',
    body: 'Hands in the beds: sowing, composting, measuring growth and asking why the worms are where they are.',
    image: '/assets/curated/farming.jpg',
  },
  {
    time: '12:30 PM',
    title: 'Harvest & winter thali lunch',
    body: 'Whatever was picked at ten is on the plate at half past twelve, served family style under the trees.',
    image: '/assets/curated/thali.jpg',
  },
  {
    time: '2:00 PM',
    title: 'Pottery, woodwork & free play',
    body: 'The studio opens and the field empties into it: clay, offcuts, mud kitchen, swings and unhurried time.',
    image: '/assets/curated/pottery.jpg',
  },
];

export const PICNIC = {
  eyebrow: 'Next community experience',
  title: 'Community Picnic',
  date: 'Sunday, 6 December 2026',
  time: '9:00 AM to 3:00 PM',
  venue: 'Banjarewala Grunt Village, near Biharigarh',
  route: 'Delhi-Dehradun Expressway route',
  feeAdult: '₹1,299 per adult',
  feeChild: '₹1,899 per child',
  paymentUpi: 'richaaggarwaljain@okicici',
  note: 'Group discounts and transportation available on request.',
  image: '/assets/events/community-picnic.jpg',
  imageAlt: 'Families gathered at The Farm School community picnic',
  experiences: [
    'Decode Your Winter Thali: eat directly from the source',
    'Meet the field functionaries and nutritionists',
    'Tractor ride',
    'Pottery',
    'Basket weaving',
    'Meet & greet the farm animals',
    'Sensory outdoor free play',
    'Mud kitchen, soil play, sand play and swings',
    'Farm exploration and dairy experience',
  ],
  registerUrl: 'https://forms.gle/kcerva1nRbY1x6mf7',
};

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'My children came back with mud on their shoes, mustard seeds in their pockets, and genuine wonder in their eyes. They did not just hear about agriculture. They lived it.',
    author: 'Priya Sharma',
    role: 'Parent of two (7 & 10 yrs)',
    location: 'Dehradun',
    avatar: '/assets/voices/priya-sharma.jpg',
  },
  {
    quote:
      'As a science coordinator, this is the most impactful excursion we have ever run. Seeing students examine living soil and ask questions of real farmers was irreplaceable.',
    author: 'Mr. Rajesh Kumar',
    role: 'Science Head, Doon Valley School',
    location: 'Excursion leader',
    avatar: '/assets/voices/rajesh-kumar.jpg',
  },
  {
    quote:
      'Sitting together on charpais, eating steaming makki ki roti with freshly churned white butter while the children were happily engrossed in pottery: pure bliss.',
    author: 'Vikram Joshi',
    role: 'Parent & architect',
    location: 'Delhi NCR',
    avatar: '/assets/voices/vikram-joshi.jpg',
  },
  {
    quote:
      'Our leadership offsite here achieved what three hotel conferences failed to do. Grinding grain and weaving baskets broke every hierarchy and grounded the team.',
    author: 'Ananya Reddy',
    role: 'People & Culture Lead',
    location: 'Gurgaon',
    avatar: '/assets/voices/ananya-reddy.jpg',
  },
];

/* ————————————————————————————————————————— ABOUT ————————————————————————————————————————— */

export const ABOUT = {
  eyebrow: 'Our roots',
  title: 'Learning belongs outdoors, and it always has.',
  lede: 'The Farm School began with a simple observation: children in Dehradun were learning about the world from inside four walls, while the world outside was offering a better curriculum.',
  image: '/assets/about/about-hero.jpg',
  imageAlt: 'The Farm School campus at the edge of the village',
  founderImage: '/assets/about/founder.jpg',
  founderImageAlt: 'A facilitator with children in the field',
  storyImage: '/assets/about/story.jpg',
  storyImageAlt: 'An outdoor learning session under the trees',
  story: [
    'Set at Banjarewala Grunt Village near Biharigarh, on the Delhi-Dehradun Expressway route, the campus is a working farm first and a school second. Fields, orchards, a dairy shed, a pottery studio and an open-air pavilion are not backdrop: they are the classroom.',
    'The Farm School is created and curated by Phirki Edutainment, an educational initiative rather than a recreational farm. Every programme is built around child-led inquiry: the children ask, we set up the conditions, and the land answers back.',
    'We work with the people who already know this place: farmers, artisans, nutritionists and naturalists, because a lesson from someone whose life is inside the subject carries a weight that a textbook cannot.',
  ],
};

export interface Framework {
  id: 'head' | 'hand' | 'heart';
  title: string;
  body: string;
  points: string[];
}

export const FRAMEWORK: Framework[] = [
  {
    id: 'head',
    title: 'Head: inquiry & critical thinking',
    body: 'Children arrive at ideas by testing them against reality rather than by being told what is true.',
    points: [
      'Questions recorded, sorted and returned to across the week',
      'Measurement, mapping and record-keeping grown from real work',
      'Literacy and numeracy practised inside the day, not apart from it',
    ],
  },
  {
    id: 'hand',
    title: 'Hand: artisanal skill & stewardship',
    body: 'Craft is slow, physical and forgiving. It teaches patience, precision and care for materials.',
    points: [
      'Pottery, basketry, woodwork and building with natural materials',
      'Sowing, tending, harvesting and cooking the harvest',
      'Tools introduced with clear protocols and close supervision',
    ],
  },
  {
    id: 'heart',
    title: 'Heart: empathy, community & ecological care',
    body: 'A child who has fed an animal and eaten a meal they grew treats land and people differently.',
    points: [
      'Shared meals, mixed-age groups and responsibilities that matter',
      'Time with village artisans and intergenerational knowledge',
      'Stewardship of water, soil, animals and waste on the campus',
    ],
  },
];

export interface Educator {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  bio: string;
}

export const EDUCATORS: Educator[] = [
  {
    id: 'ramdas-chacha',
    name: 'Ramdas Chacha',
    role: 'Master bamboo artisan',
    location: 'Banjarewala Village',
    image: '/assets/educators/ramdas-chacha.jpg',
    bio: 'Third-generation basket weaver working wild bamboo and cane from the riverbed groves, with geometries honed over five decades.',
  },
  {
    id: 'meena-didi',
    name: 'Meena Didi',
    role: 'Dairy custodian & nutritionist',
    location: 'Biharigarh Pastures',
    image: '/assets/educators/meena-didi.jpg',
    bio: 'Shepherds indigenous Badri cow herds and directs dairy operations, pairing ancestral fermentation with contemporary nutrition science.',
  },
  {
    id: 'kisan-bhaiya',
    name: 'Kisan Bhaiya',
    role: 'Agrarian master & soil regenerator',
    location: 'Banjarewala Fields',
    image: '/assets/educators/kisan-bhaiya.jpg',
    bio: 'Practises zero-chemical bio-dynamic agriculture, reviving depleted soil through polyculture, bio-enzymes and native seed propagation.',
  },
  {
    id: 'gopi-ji',
    name: 'Gopi Ji',
    role: 'Terracotta master potter',
    location: 'Banjarewala Village',
    image: '/assets/educators/gopi-ji.jpg',
    bio: 'Master of the heavy stone hand-turned wheel, shaping alluvial mountain clay and firing it slowly with fallen pine needles.',
  },
  {
    id: 'lakshmi-amma',
    name: 'Lakshmi Amma',
    role: 'Culinary elder & herbalist',
    location: 'Banjarewala Hearth',
    image: '/assets/educators/lakshmi-amma.jpg',
    bio: 'Custodian of seasonal Garhwali culinary lore; her slow winter thali teaches micronutrients, spices and digestive fire.',
  },
  {
    id: 'ravi-bhaiya',
    name: 'Ravi Bhaiya',
    role: 'Apiarist & forest ecologist',
    location: 'Banjarewala Forest Edge',
    image: '/assets/educators/ravi-bhaiya.jpg',
    bio: 'Monitors indigenous Apis cerana colonies and documents flowering schedules across the foothills, training youth in bee-safe cultivation.',
  },
];

/* ————————————————————————————————————————— PROGRAMS ————————————————————————————————————————— */

export interface ProgramTab {
  id: string;
  label: string;
  ages: string;
  summary: string;
  rhythm: string[];
  outcomes: string[];
  integration: string;
  ratio: string;
}

export const PROGRAM_TABS: ProgramTab[] = [
  {
    id: 'seedlings',
    label: 'Early Years (Seedlings)',
    ages: 'Ages 3 to 6',
    summary:
      'The youngest children learn through the senses: mud, water, seed, animal and the long arc of an unhurried morning.',
    rhythm: [
      'Barefoot morning arrival and a short circle in the paddock',
      'Sensory exploration: mud kitchen, sand, soil and loose parts',
      'Story and song under the trees, then a shared harvest lunch',
      'Nap, free play and a gentle closing circle before pickup',
    ],
    outcomes: [
      'Language grows from naming real things in a real place',
      'Fine motor strength from pinching seeds, kneading clay and pouring',
      'Separation confidence built on rhythm, ritual and a familiar outdoors',
    ],
    integration:
      'Numbers appear as counting eggs and watering cans; letters appear as seed labels and the story of the day, written together at the close.',
    ratio: 'Small mixed-age groups with a facilitator close at hand throughout.',
  },
  {
    id: 'explorers',
    label: 'Primary Explorers',
    ages: 'Ages 6 to 10',
    summary:
      'Children move from taking part to taking charge: running beds, keeping records and following a question to the end.',
    rhythm: [
      'Morning circle, weather log and the day’s question',
      'Field work: sowing, composting, harvest or soil study',
      'Studio block: pottery, weaving, woodwork or natural building',
      'Farm-to-table lunch, reading rest and a reflection circle',
    ],
    outcomes: [
      'Literacy and numeracy practised through measurement, logs and storytelling',
      'Cause and effect understood by watching a season turn',
      'Responsibility for animals, tools and shared spaces',
    ],
    integration:
      'A harvest becomes a budget, a map and a paragraph; a compost heap becomes a lesson in fractions, chemistry and patience.',
    ratio: 'Small groups, with mixed-age pairings so older children mentor the younger.',
  },
  {
    id: 'stewards',
    label: 'Middle Years Stewards',
    ages: 'Ages 10 to 14',
    summary:
      'The adolescent years ask for real stakes: projects that fail, budgets that must balance and skills that take months to earn.',
    rhythm: [
      'Planning block: projects scoped, roles assigned, questions sharpened',
      'Deep work in the field, studio or dairy, documented as they go',
      'Workshop with a village artisan or field functionary',
      'Review circle, portfolio notes and the week’s open questions',
    ],
    outcomes: [
      'Independent project work with visible, real-world outcomes',
      'Ecological and civic literacy grounded in the campus they run',
      'Craft fluency in at least one traditional discipline',
    ],
    integration:
      'Academic work is not suspended. It is applied: ratios in the recipe, geometry in the weave, history in the seed variety.',
    ratio: 'Small cohorts with significant one-to-one time with mentors and artisans.',
  },
  {
    id: 'weekend',
    label: 'Weekend & Seasonal Workshops',
    ages: 'Families, schools & groups',
    summary:
      'Open programmes through the year: the same farm, a shorter arc, built for families and visiting schools.',
    rhythm: [
      'Arrival, welcome and a walk of the campus',
      'Two structured experiences of the day, led by our team',
      'Harvest lunch together, then unhurried free play',
      'Closing circle and time with the artisans',
    ],
    outcomes: [
      'A first taste of experiential learning for families considering a term',
      'Curriculum-linked excursions for schools planning outdoor learning',
      'Seasonal workshops: winter thali, dairy, pottery, weaving, composting',
    ],
    integration:
      'School groups arrive with a topic in mind; we build the day around it and hand back observations the classroom can use.',
    ratio: 'Facilitator-led sessions with family groups staying together throughout.',
  },
];

export const NUTRITION = {
  title: 'Decode your winter thali',
  body: 'The kitchen is a classroom with a syllabus you can taste. Menus follow the harvest: greens and roots in winter, mango and gourd in summer, ferments through the monsoon.',
  image: '/assets/curated/thali.jpg',
  imageAlt: 'A seasonal winter thali prepared from the campus harvest',
  points: [
    'Organic campus harvests, picked the same morning they are eaten',
    'Seasonal menus explained by our nutritionists at the table',
    'Dairy from the campus herd: milk, paneer, butter and ghee',
    'Children help cook what they grew, then eat together family style',
  ],
};

/* ————————————————————————————————————————— CAMPUS ————————————————————————————————————————— */

export interface CampusZone {
  id: string;
  name: string;
  body: string;
  image: string;
}

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'orchards',
    name: 'Organic orchards & seed beds',
    body: 'Seasonal vegetable beds, fruit trees and an heirloom seed collection that children sow, tend and harvest.',
    image: '/assets/curated/farming.jpg',
  },
  {
    id: 'craft-shed',
    name: 'Pottery & basket-weaving shed',
    body: 'An open studio with a stone wheel, clay pits and cane bundles, taught by Gopi Ji and Ramdas Chacha.',
    image: '/assets/curated/pottery.jpg',
  },
  {
    id: 'animals',
    name: 'Animal sanctuary & dairy',
    body: 'Goats, hens and the Badri herd: morning feeding, milking and the dairy journey from bucket to ghee.',
    image: '/assets/curated/dairy.jpg',
  },
  {
    id: 'mud-kitchen',
    name: 'Mud kitchen & sensory playgrounds',
    body: 'Water, sand, soil and loose parts with swings and open ground: where the day begins and ends.',
    image: '/assets/curated/nature-play.jpg',
  },
  {
    id: 'pavilions',
    name: 'Open-air learning pavilions',
    body: 'Shaded structures for circles, lunches, workshops and the long table where the harvest is eaten.',
    image: '/assets/curated/outdoor-learning.jpg',
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: 'fields' | 'craft' | 'animals' | 'community';
}

export const GALLERY_CATEGORIES: { id: GalleryImage['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'fields', label: 'Nature & fields' },
  { id: 'craft', label: 'Craft & studio' },
  { id: 'animals', label: 'Animals & dairy' },
  { id: 'community', label: 'Community' },
];

export const GALLERY: GalleryImage[] = [
  { src: '/assets/curated/farming.jpg', alt: 'Children working a vegetable bed', caption: 'Morning work in the market garden', category: 'fields' },
  { src: '/assets/curated/harvest.jpg', alt: 'Harvesting vegetables from the field', caption: 'Harvest, ten minutes before lunch', category: 'fields' },
  { src: '/assets/curated/village-farm.jpg', alt: 'The farm at the edge of the village', caption: 'The campus at the village edge', category: 'fields' },
  { src: '/assets/curated/field-hands.jpg', alt: 'Hands holding freshly turned soil', caption: 'Living soil, examined closely', category: 'fields' },
  { src: '/assets/curated/pottery.jpg', alt: 'Clay being shaped on a pottery wheel', caption: 'At the wheel with Gopi Ji', category: 'craft' },
  { src: '/assets/curated/weaving-craft.jpg', alt: 'Basket weaving with natural fibre', caption: 'Cane, split and softened', category: 'craft' },
  { src: '/assets/curated/artisan.jpg', alt: 'A village artisan at work', caption: 'Fifty years of practice', category: 'craft' },
  { src: '/assets/curated/dairy.jpg', alt: 'The dairy herd at the sanctuary', caption: 'The morning milking', category: 'animals' },
  { src: '/assets/curated/nature-play.jpg', alt: 'Children in free sensory play outdoors', caption: 'The mud kitchen in full session', category: 'animals' },
  { src: '/assets/curated/community.jpg', alt: 'Families gathered together outdoors', caption: 'A slow Sunday with families', category: 'community' },
  { src: '/assets/curated/picnic-event.jpg', alt: 'Families at a community picnic on the farm', caption: 'Community picnic day', category: 'community' },
  { src: '/assets/curated/outdoor-learning.jpg', alt: 'An outdoor learning session in progress', caption: 'Circle time in the pavilion', category: 'community' },
  { src: '/assets/curated/thali.jpg', alt: 'A seasonal thali served outdoors', caption: 'Winter thali, straight from the beds', category: 'community' },
  { src: '/assets/curated/hero-kids.jpg', alt: 'Children exploring the farm together', caption: 'Exploring the far field', category: 'community' },
];

export const SAFETY = [
  {
    title: 'Trained facilitators',
    body: 'Every session is led by facilitators who know the campus, the children and the protocols for the day’s work.',
  },
  {
    title: 'Child-safe tool protocols',
    body: 'Tools are introduced one at a time, by size and age, with a named adult supervising every station.',
  },
  {
    title: 'Clean drinking water',
    body: 'Filtered drinking water at every pavilion, with hand-washing points before meals and after the soil.',
  },
  {
    title: 'First-aid readiness',
    body: 'First-aid kits at each zone, a stocked campus station and a mapped route to the nearest clinic.',
  },
  {
    title: 'Animal contact managed',
    body: 'Feeding and milking happen with a handler present, briefed on gentle handling and calm approaches.',
  },
  {
    title: 'Weather and supervision',
    body: 'Covered pavilions for the monsoon, shade and water through summer, and headcounts built into the rhythm.',
  },
];

/* ————————————————————————————————————————— EVENTS ————————————————————————————————————————— */

export const EXPERIENCE_GRID = [
  { title: 'Decode your winter thali', body: 'Harvest winter greens and roots, then cook and eat what you picked.', image: '/assets/curated/thali.jpg' },
  { title: 'Tractor ride', body: 'A slow loop of the fields and orchards, with everything named on the way.', image: '/assets/curated/village-farm.jpg' },
  { title: 'Pottery', body: 'Sit at the stone wheel and pull your first vessel with clay from the riverbed.', image: '/assets/curated/pottery.jpg' },
  { title: 'Basket weaving', body: 'Split, soften and weave cane alongside Ramdas Chacha.', image: '/assets/curated/weaving-craft.jpg' },
  { title: 'Farm animals', body: 'Meet the goats, the hens and the Badri herd at feeding time.', image: '/assets/curated/dairy.jpg' },
  { title: 'Mud kitchen & soil play', body: 'Water, sand, soil and loose parts: the original open-ended toy box.', image: '/assets/curated/nature-play.jpg' },
  { title: 'Dairy experience', body: 'From the morning bucket to paneer, butter and ghee.', image: '/assets/projects/dairy-journey.jpg' },
  { title: 'Field functionaries', body: 'Farmers and nutritionists explain the work behind the food.', image: '/assets/curated/field-hands.jpg' },
  { title: 'Sensory free play', body: 'Swings, open ground and the unhurried hour after lunch.', image: '/assets/curated/hero-kids.jpg' },
];

export const SEASONAL_CALENDAR = [
  {
    season: 'Winter (November to February)',
    title: 'Decode your winter thali',
    body: 'Seasonal greens, roots and ferments with our nutritionists and Lakshmi Amma.',
  },
  {
    season: 'Winter (December to March)',
    title: 'Cane to jaggery',
    body: 'Follow sugarcane from the field to the crushing pan and the open fire.',
  },
  {
    season: 'Spring (March to June)',
    title: 'Pollination & the secret life of bees',
    body: 'An apiary morning with Ravi Bhaiya at the forest edge.',
  },
  {
    season: 'Year round',
    title: 'School learning journeys',
    body: 'Curriculum-linked excursions built with your coordinators, for any season.',
  },
  {
    season: 'Year round',
    title: 'Farm Club',
    body: 'A recurring programme for children through the season: composting, dairy, seeds and harvest.',
  },
  {
    season: 'By arrangement',
    title: 'Parent-child retreats & meaningful birthdays',
    body: 'Slow days built around your group, your ages and your occasion.',
  },
];

/* ————————————————————————————————————————— ADMISSIONS ————————————————————————————————————————— */

export const ADMISSION_STEPS = [
  {
    n: '01',
    title: 'Campus visit & walk',
    body: 'Walk the fields, the studio and the dairy with a facilitator, and see a working morning for yourself.',
  },
  {
    n: '02',
    title: 'Family interaction',
    body: 'An unhurried conversation about your child: how they learn, what they love and what you are looking for.',
  },
  {
    n: '03',
    title: 'Trial farm morning',
    body: 'Your child spends a morning on campus with the group, while you observe how the day actually runs.',
  },
  {
    n: '04',
    title: 'Enrollment & welcome',
    body: 'We confirm the programme, share the rhythm and packing list, and welcome your family to the term.',
  },
];

export const FAQ = [
  {
    q: 'Is The Farm School a regular school? Can we visit without registering?',
    a: 'The Farm School is an experiential learning initiative, not a conventional school. All visits require prior registration: we do not accept walk-ins. This lets us prepare the environment, educators and materials for a meaningful morning.',
  },
  {
    q: 'How do we get there from Dehradun?',
    a: 'The campus sits at Banjarewala Grunt Village near Biharigarh, on the Delhi-Dehradun Expressway route. It is an easy drive from Dehradun, and transportation can be arranged on request for groups: mention it in your enquiry and we will send directions and landmarks.',
  },
  {
    q: 'Are meals included, and what do children eat?',
    a: 'Full-day experiences include a farm-to-table meal cooked from the campus harvest and served family style. Tell us about allergies or dietary requirements when you register: the kitchen works around them.',
  },
  {
    q: 'How do you handle safety on a working farm?',
    a: 'Trained facilitators lead every session, tools are introduced with age-appropriate protocols, drinking water and hand-washing points are at every pavilion, and first-aid kits are kept at each zone. Animal contact always happens with a handler present.',
  },
  {
    q: 'What ages do you accept?',
    a: 'Seedlings takes ages 3 to 6, Primary Explorers 6 to 10 and Middle Years Stewards 10 to 14, with weekend and seasonal workshops open to families. Toddlers are welcome on family days with a parent alongside.',
  },
  {
    q: 'What about transport, and can we book for a whole school?',
    a: 'Transportation can be arranged from Dehradun and nearby areas, and group discounts apply for larger parties. Schools and institutions book through the admissions enquiry: share your dates, group size, age range and learning objectives.',
  },
  {
    q: 'What happens in bad weather?',
    a: 'Sessions continue in light rain with covered pavilions available. In severe weather we reschedule with a full refund or credit. Bring clothes you do not mind getting dirty, closed shoes, a hat, a water bottle and a change of clothes for children.',
  },
  {
    q: 'Can we move to a formal board later?',
    a: 'Children transition to formal schooling or board schools regularly. The foundational literacy, numeracy and inquiry habits practised here travel with them, and we are happy to talk through your specific path during the family interaction.',
  },
];

export const CONTACT_FORM_FIELDS = {
  parentName: 'Parent or guardian name',
  ageGroup: 'Child’s age group',
  date: 'Preferred visit date',
  phone: 'Phone / WhatsApp',
  message: 'Anything we should know?',
};

export const AGE_GROUPS = [
  'Seedlings (ages 3 to 6)',
  'Primary Explorers (ages 6 to 10)',
  'Middle Years Stewards (ages 10 to 14)',
  'Weekend or seasonal workshop',
  'School or institutional group',
];
