export type Venue = {
  id: string;
  name: string;
  nameTe: string;
  capacity: string;
  area: string;
  features: string[];
  featuresTe: string[];
  image: string;
  tag: string;
  tagTe: string;
};

export const VENUES: Venue[] = [
  {
    id: 'grand',
    name: 'Grand Mahal',
    nameTe: 'గ్రాండ్ మహల్',
    capacity: '500–800 guests',
    area: '8,000 sq ft',
    features: ['AC Hall', 'Stage & Lighting', 'Parking for 200+', 'Elevator', 'Generator Backup'],
    featuresTe: ['ఏసీ హాల్', 'స్టేజ్ & లైటింగ్', '200+ కారుల పార్కింగ్', 'లిఫ్ట్', 'జనరేటర్'],
    image: 'https://www.svbanquethalls.com/venues.jpg',
    tag: 'Weddings & Receptions',
    tagTe: 'వివాహాలు & రిసెప్షన్లు',
  },
  {
    id: 'royal',
    name: 'Royal Darbar',
    nameTe: 'రాయల్ దర్బార్',
    capacity: '200–400 guests',
    area: '4,500 sq ft',
    features: ['AC Hall', 'Stage', 'Parking', 'Generator', 'Catering Kitchen'],
    featuresTe: ['ఏసీ హాల్', 'స్టేజ్', 'పార్కింగ్', 'జనరేటర్', 'క్యాటరింగ్ కిచెన్'],
    image: 'https://www.svbanquethalls.com/events.jpg',
    tag: 'Engagements & Birthdays',
    tagTe: 'నిశ్చితార్థాలు & పుట్టినరోజులు',
  },
  {
    id: 'lotus',
    name: 'Lotus Terrace',
    nameTe: 'లోటస్ టెరస్',
    capacity: '100–200 guests',
    area: '2,500 sq ft',
    features: ['Open Terrace', 'Decor Ready', 'Parking', 'Catering Available'],
    featuresTe: ['ఓపెన్ టెరస్', 'డెకోర్ రెడీ', 'పార్కింగ్', 'క్యాటరింగ్ అందుబాటులో'],
    image: 'https://www.svbanquethalls.com/amenities.jpg',
    tag: 'Intimate Gatherings',
    tagTe: 'చిన్న సంబరాలు',
  },
];

export type Service = {
  id: string;
  icon: string;
  title: string;
  titleTe: string;
  desc: string;
  descTe: string;
};

export const SERVICES: Service[] = [
  { id: 'food',    icon: '🍽️', title: 'Catering',     titleTe: 'ఆహారం',       desc: 'Customizable multi-cuisine menus', descTe: 'మీ ఇష్టానుసారం వంటకాలు' },
  { id: 'decor',   icon: '🌸', title: 'Decoration',   titleTe: 'అలంకరణ',      desc: 'Traditional & modern themes',      descTe: 'సాంప్రదాయ & ఆధునిక అలంకరణ' },
  { id: 'parking', icon: '🚗', title: 'Parking',      titleTe: 'పార్కింగ్',    desc: 'Effortless parking for all events', descTe: 'సులభమైన వాహన స్థలం' },
  { id: 'ac',      icon: '❄️', title: 'AC Halls',     titleTe: 'ఏసీ హాళ్లు',  desc: 'Fully air-conditioned spaces',     descTe: 'పూర్తి ఏసీ ప్రదేశాలు' },
  { id: 'gen',     icon: '⚡', title: 'Power Backup', titleTe: 'జనరేటర్',     desc: '24/7 generator backup',            descTe: '24/7 జనరేటర్ సహాయం' },
  { id: 'access',  icon: '♿', title: 'Accessible',   titleTe: 'అందుబాటు',    desc: 'Inclusive spaces for all',         descTe: 'అందరికీ అనువైన వసతులు' },
];

export type Review = {
  name: string;
  rating: number;
  text: string;
  avatar: string;
};

export const REVIEWS: Review[] = [
  { name: 'Priya Sharma',        rating: 5, avatar: 'P', text: 'Beautiful halls with traditional decor. Perfect for our wedding reception. The team made everything seamless and stress-free.' },
  { name: 'Rajesh Kumar',        rating: 5, avatar: 'R', text: 'Very luxurious banquet hall. Really had a blast here. Suitable for marriages, birthdays etc. Adds a really rich look to the party.' },
  { name: 'SAM',                 rating: 5, avatar: 'S', text: 'Hall was comfortable and pretty clean with AC in full swing. Staff cooperated well. Very comfortable for 300 members.' },
  { name: 'Ravinder Vunyale',    rating: 4, avatar: 'R', text: 'Good one for birthday parties and small occasions. Good dining space. Highly recommended!' },
  { name: 'Subrahmanyam Immaneni', rating: 5, avatar: 'S', text: 'Excellent venue with great ambiance. Staff were very helpful and facilities were top-notch. Highly recommended!' },
];

export const EVENTS = [
  { label: 'Wedding',          labelTe: 'వివాహం',          emoji: '💍' },
  { label: 'Reception',        labelTe: 'రిసెప్షన్',        emoji: '🥂' },
  { label: 'Engagement',       labelTe: 'నిశ్చితార్థం',     emoji: '💑' },
  { label: 'Birthday Party',   labelTe: 'పుట్టినరోజు',      emoji: '🎂' },
  { label: 'Corporate Event',  labelTe: 'కార్పొరేట్ ఈవెంట్', emoji: '💼' },
  { label: 'Baby Shower',      labelTe: 'బేబీ షవర్',       emoji: '🍼' },
  { label: 'Anniversary',      labelTe: 'వార్షికోత్సవం',    emoji: '🎊' },
  { label: 'Other',            labelTe: 'ఇతర',              emoji: '✨' },
];
