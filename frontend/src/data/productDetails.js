// src/data/productDetails.js
import { products, galleryPhotos } from './siteData';

// Extracted directly from Selfie Petti Product Catalogue - July 2026
const specs = {
  'magazine-booth': { space: '12 x 13 ft', power: false, note: 'Unlimited photo prints included. Terms & conditions apply.' },
  'robot-booth': { space: '10 x 12 ft', power: false, note: 'Unlimited photo prints included. Terms & conditions apply.' },
  'mirror-selfie-booth': { space: '10 x 12 ft', power: false, note: 'Unlimited photo prints included. Terms & conditions apply.' },
  '360-video-booth': { space: '6 x 6 ft', power: false, note: '2 machines available — the large unit fits 4 to 6 guests at once.' },
  'top-model-360-video-booth': { space: '10 x 10 ft', power: false, note: 'Transportation charges may apply.' },

  'bull-rider': { space: '20 x 20 ft', power: true, note: 'Transportation charges may apply.' },
  'hammer-striker': { space: '5 x 7 ft', power: true, note: 'Transportation charges may apply.' },
  'boxing-challenge': { space: '5 x 5 ft', power: true, note: 'Transportation charges may apply.' },
  'car-race-simulator': { space: '10 x 10 ft', power: true, note: 'Transportation charges may apply.' },
  'vr-roller-coaster': { space: '6 x 6 ft', power: false, note: 'Transportation charges may apply.' },
  'vr-richies-plank': { space: '5 x 8 ft', power: false, note: 'Transportation charges may apply.' },
  'batak-challenge': { space: '5 x 7 ft', power: true, note: 'Transportation charges may apply.' },
  'dragon-egg-catch': { space: '7 x 7 ft', power: true, note: 'Transportation charges may apply.' },
  'catch-the-stick': { space: '6 x 6 ft', power: false, note: 'Transportation charges may apply.' },
  'grab-it-quick': { space: '6 x 6 ft', power: true, note: 'Transportation charges may apply.' },
  'step-and-run': { space: '7 x 7 ft', power: true, note: 'Transportation charges may apply.' },
  'whack-the-jerry': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'the-vault-game': { space: '7 x 7 ft', power: true, note: 'Transportation charges may apply.' },
  'balloon-blast-game': { space: '3 x 3 ft', power: true, note: 'Transportation charges may apply.' },
  'touch-me-not-challenge': { space: '6 x 6 ft', power: true, note: 'Transportation charges may apply.' },
  'thug-race': { space: '5 x 5 ft', power: true, note: 'Transportation charges may apply.' },
  '10-sec-timer-challenge': { space: '5 x 5 ft', power: true, note: 'Transportation charges may apply.' },
  'cyclone-led-challenge': { space: '5 x 5 ft', power: true, note: 'Transportation charges may apply.' },
  'meen-vettai': { space: '7 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'fruit-ninja': { space: '6 x 6 ft', power: true, note: 'Transportation charges may apply.' },

  'mini-basketball': { space: '5 x 10 ft', power: false, note: 'Transportation charges may apply.' },
  'target-ball-game': { space: '10 x 7 ft', power: false, note: 'Transportation charges may apply.' },
  'foos-ball': { space: '7 x 7 ft', power: false, note: 'Transportation charges may apply.' },
  'table-football-1v1': { space: '7 x 7 ft', power: false, note: 'Transportation charges may apply.' },
  'wall-ball-maze-game': { space: '7 x 7 ft', power: false, note: 'Transportation charges may apply.' },
  'hanging-challenge': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'gel-blaster-challenge': { space: '5 x 10 ft', power: false, note: 'Transportation charges may apply.' },
  'air-gun-shooting-challenge': { space: '5 x 5 ft', power: true, note: 'Transportation charges may apply.' },
  'archery': { space: '5 x 10 ft', power: false, note: 'Transportation charges may apply.' },
  'magnet-ball-table-game': { space: '7 x 7 ft', power: false, note: 'Transportation charges may apply.' },
  'roll-the-zig-zag-challenge': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'toss-the-ring': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'toss-the-ring-into-the-arch': { space: '5 x 7 ft', power: false, note: 'Transportation charges may apply.' },
  'knock-down-the-pins': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'color-ball-matching-challenge': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'wooden-sliding-escape-game': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'catapult-king-challenge': { space: '7 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'capture-the-kingdom-challenge': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'balancing-plate-challenge': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
  'bumper-car-game': { space: '5 x 5 ft', power: false, note: 'Transportation charges may apply.' },
};

const DEFAULT_RUNNING_TIME = '3 to 4 hours';

const includedByCategory = {
  'Photography Products': [
    'Full booth setup & breakdown by our crew',
    'A dedicated on-site host for the entire session',
    'Unlimited photo prints for your guests',
    'Instant digital copies shared after the event',
    'Choice of backdrop from our standard options',
    'Props and styling accessories',
  ],
  'Arcade Games': [
    'Full game setup & breakdown by our crew',
    'A dedicated event host to run the game',
    'All equipment, props and accessories included',
    'Power handling by our on-site technician',
    'Safety briefing for players',
    'Live score tracking for friendly competition',
  ],
  'Carnival Games': [
    'Full game setup & breakdown by our crew',
    'A dedicated event host to run the game',
    'All equipment, props and accessories included',
    'Player instructions and rules explained on arrival',
    'Small prizes / scorekeeping support on request',
    'Suitable for guests of all ages',
  ],
};

export function getProductSpecs(productId) {
  return specs[productId] || { space: '6 x 6 ft', power: false, note: 'Transportation charges may apply.' };
}

export function getWhatsIncluded(category) {
  return includedByCategory[category] || includedByCategory['Arcade Games'];
}

export function getRunningTime() {
  return DEFAULT_RUNNING_TIME;
}

export function getLongDescription(product) {
  const { space } = getProductSpecs(product.id);
  return [
    `Featured in the official SelfiePetti product catalogue. Recommended space: ${space}. Standard experience duration is ${DEFAULT_RUNNING_TIME}. Transportation charges may apply.`,
    `Guests understand the interaction immediately, while our event host keeps everything moving smoothly. The result is a simple, engaging experience people want to repeat and share.`,
  ];
}

// "Pairs well with this experience" — same category first, then fill from the rest
export function getSuggestedProducts(product, count = 3) {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, count);
}

const galleryCategoryMap = {
  'Photography Products': ['Photo Booths', 'Robot Booth'],
  'Arcade Games': ['Event Games', 'Arcade & Simulators'],
  'Carnival Games': ['Event Games'],
};

// Pulls a few relevant shots from your gallery to round out the detail page
export function getProductGallery(product, count = 4) {
  const wantedCategories = galleryCategoryMap[product.category] || ['Event Games'];
  const matches = galleryPhotos.filter((g) => wantedCategories.includes(g.category));
  return matches.slice(0, count);
}