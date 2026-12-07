// Sample datasets for the client-side Engineering Playground demonstrations.
// Grounded in the capabilities documented in src/data/portfolio.js.

export const SAMPLE_PRODUCTS = [
  {
    id: 101,
    name: 'AeroSound Wireless Headphones',
    category: 'Audio',
    priceInr: 4999,
    keywords: ['wireless', 'headphones', 'bluetooth', 'noise', 'canceling', 'black', 'audio'],
  },
  {
    id: 102,
    name: 'StudioPulse Wired Headphones',
    category: 'Audio',
    priceInr: 3299,
    keywords: ['wired', 'headphones', 'studio', 'monitoring', 'audio', 'black'],
  },
  {
    id: 103,
    name: 'ProGlide Wireless Mouse',
    category: 'Peripherals',
    priceInr: 1899,
    keywords: ['wireless', 'mouse', 'ergonomic', 'bluetooth', 'usb', 'office'],
  },
  {
    id: 104,
    name: 'KeyCraft Mechanical Keyboard',
    category: 'Peripherals',
    priceInr: 4499,
    keywords: ['mechanical', 'keyboard', 'tactile', 'wireless', 'usb', 'office'],
  },
  {
    id: 105,
    name: 'AeroRise Aluminum Laptop Stand',
    category: 'Workspace',
    priceInr: 1599,
    keywords: ['aluminum', 'laptop', 'stand', 'ergonomic', 'desk', 'silver'],
  },
  {
    id: 106,
    name: 'DockOne USB-C Aluminum Hub',
    category: 'Workspace',
    priceInr: 2499,
    keywords: ['usb', 'hub', 'aluminum', 'laptop', 'adapter', 'hdmi'],
  },
  {
    id: 107,
    name: 'StrideMax Running Shoes',
    category: 'Footwear',
    priceInr: 3799,
    keywords: ['running', 'shoes', 'black', 'lightweight', 'breathable', 'sports'],
  },
  {
    id: 108,
    name: 'TerraGrip Trail Running Shoes',
    category: 'Footwear',
    priceInr: 4299,
    keywords: ['trail', 'running', 'shoes', 'outdoor', 'grip', 'sports'],
  },
  {
    id: 109,
    name: 'StudioCam 4K Webcam',
    category: 'Audio',
    priceInr: 5499,
    keywords: ['webcam', '4k', 'usb', 'streaming', 'desk', 'laptop'],
  },
  {
    id: 110,
    name: 'Lumina Desk Light Bar',
    category: 'Workspace',
    priceInr: 2199,
    keywords: ['desk', 'light', 'usb', 'monitor', 'office', 'aluminum'],
  },
  {
    id: 111,
    name: 'HydroSteel Insulated Bottle',
    category: 'Lifestyle',
    priceInr: 899,
    keywords: ['bottle', 'steel', 'insulated', 'sports', 'black', 'outdoor'],
  },
  {
    id: 112,
    name: 'BeatBox Bluetooth Mini Speaker',
    category: 'Audio',
    priceInr: 2799,
    keywords: ['bluetooth', 'speaker', 'wireless', 'portable', 'audio', 'black'],
  },
];

export const DSA_PRESET_QUERIES = [
  'wireless headphones',
  'aluminum laptop stand',
  'running shoes black',
  'bluetooth audio wireless',
];

export const SUBJECT_COLUMNS = ['Math', 'DSA', 'DBMS', 'OS', 'Python'];

// Raw messy sample student marks dataset mirroring tabular cleaning & grouping concepts
export const SAMPLE_STUDENT_RECORDS = [
  { rowId: 1, regNo: ' vit2024-001 ', name: 'ananya sharma ', Math: '88', DSA: 92, DBMS: '85', OS: 81, Python: '94' },
  { rowId: 2, regNo: 'VIT2024-002', name: '  rohan patil', Math: 72, DSA: '68', DBMS: 74, OS: '64', Python: 79 },
  { rowId: 3, regNo: 'VIT2024-003', name: 'meera nair', Math: '91', DSA: 89, DBMS: '', OS: 86, Python: '90' },
  { rowId: 4, regNo: 'vit2024-003', name: 'meera nair', Math: '91', DSA: 89, DBMS: '', OS: 86, Python: '90' },
  { rowId: 5, regNo: 'VIT2024-004', name: 'kabir desai ', Math: '54', DSA: '58', DBMS: '61', OS: 52, Python: '63' },
  { rowId: 6, regNo: 'VIT2024-005', name: 'diya kulkarni', Math: 79, DSA: '84', DBMS: 77, OS: '73', Python: 82 },
  { rowId: 7, regNo: ' vit2024-006', name: 'arjun verma', Math: '60', DSA: 55, DBMS: 'N/A', OS: '59', Python: 62 },
  { rowId: 8, regNo: 'VIT2024-007', name: 'sneha joshi', Math: 85, DSA: 88, DBMS: 82, OS: '80', Python: 91 },
];

export const ML_PRESET_TRANSACTIONS = [
  { label: 'Cab ride', description: 'Uber airport trip ride', amountInr: 650 },
  { label: 'Groceries', description: 'FreshMart organic vegetables groceries', amountInr: 1280 },
  { label: 'Electricity', description: 'City power electricity bill autopay', amountInr: 2150 },
  { label: 'Dining', description: 'Cafe mocha coffee and sandwich', amountInr: 420 },
  { label: 'Subscription', description: 'Monthly cloud streaming subscription', amountInr: 499 },
];

// Illustrative client-side token weights & amount signals (NOT trained TF-IDF/Random Forest parameters)
export const ML_CATEGORY_RULES = [
  {
    category: 'Transport',
    keywords: {
      uber: 2.2,
      ola: 2.2,
      metro: 2.0,
      cab: 2.0,
      taxi: 2.0,
      airport: 1.4,
      trip: 1.2,
      ride: 1.6,
      fuel: 2.1,
      petrol: 2.1,
      train: 1.8,
      bus: 1.7,
      flight: 1.8,
    },
    typicalRange: [100, 3000],
  },
  {
    category: 'Groceries',
    keywords: {
      freshmart: 2.1,
      grocery: 2.4,
      groceries: 2.4,
      supermarket: 2.2,
      vegetables: 2.0,
      fruits: 1.9,
      milk: 1.8,
      organic: 1.1,
      mart: 1.5,
      dairy: 1.8,
      bread: 1.6,
      store: 0.9,
    },
    typicalRange: [200, 4000],
  },
  {
    category: 'Utilities',
    keywords: {
      electricity: 2.5,
      power: 1.8,
      water: 2.0,
      gas: 1.9,
      bill: 1.8,
      broadband: 2.2,
      internet: 2.1,
      recharge: 1.9,
      autopay: 1.0,
      rent: 2.3,
      maintenance: 1.6,
    },
    typicalRange: [400, 15000],
  },
  {
    category: 'Dining',
    keywords: {
      cafe: 2.1,
      coffee: 2.2,
      mocha: 1.9,
      tea: 1.6,
      restaurant: 2.3,
      dinner: 2.0,
      lunch: 2.0,
      breakfast: 1.9,
      sandwich: 1.8,
      pizza: 2.1,
      bakery: 1.8,
      food: 1.5,
    },
    typicalRange: [80, 2500],
  },
  {
    category: 'Subscriptions',
    keywords: {
      subscription: 2.4,
      monthly: 1.5,
      annual: 1.4,
      streaming: 2.2,
      music: 1.7,
      cloud: 1.7,
      membership: 2.1,
      saas: 2.0,
      plan: 1.2,
      renewal: 1.8,
    },
    typicalRange: [150, 2000],
  },
];
