export interface HoleInfo {
  holeNumber: number;
  name: string;
  replicaOf: string;
  courseOrigin: string;
  par: number;
  yards: number;
  strokeIndex: number;
  description: string;
  proTip: string;
  featureBadge: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'snacks' | 'appetisers' | 'starters' | 'pizza' | 'pasta' | 'burgers' | 'mains' | 'salads' | 'sides' | 'kids' | 'desserts' | 'drinks' | 'deals';
  subCategory?: string; // e.g. 'Veg', 'Non-Veg', 'Sharers', 'Combos'
  price: number;
  description: string;
  isPopular?: boolean;
  dietary?: string[]; // e.g. ['Vegetarian', 'Vegan', 'Halal', 'Gluten-Free', 'Dairy-Free', 'Indo-Italian']
  emoji: string;
  dealHighlight?: string;
  portionSize?: string;
  allergens?: string[];
}

export interface RangePackage {
  id: string;
  name: string;
  duration: string;
  price: number;
  priceLabel: string;
  ballsIncluded: string;
  maxPeople: number;
  description: string;
  features: string[];
  isBestValue?: boolean;
}

export const MAJORS_HOLES: HoleInfo[] = [
  {
    holeNumber: 1,
    name: 'The Brabazon Temptation',
    replicaOf: 'The Belfry - 10th Hole',
    courseOrigin: 'Ryder Cup Brabazon Course, UK',
    par: 4,
    yards: 305,
    strokeIndex: 5,
    description: 'The iconic Seve Ballesteros risk-and-reward hole. Water guards the right flank before a narrow tiered green.',
    proTip: 'Lay up with an iron for an easy wedge approach, or pull driver if you dare challenge the water fronting the green!',
    featureBadge: 'Risk & Reward Par 4'
  },
  {
    holeNumber: 2,
    name: 'The Postage Stamp',
    replicaOf: 'Royal Troon - 8th Hole',
    courseOrigin: 'The Open Championship, Scotland',
    par: 3,
    yards: 123,
    strokeIndex: 7,
    description: 'One of the most famous par-3s in championship golf. A tiny target defended by the dreaded "Coffin" pot bunkers.',
    proTip: 'Distance control is paramount. Take enough club to reach the center regardless of wind and avoid the cavernous sand left.',
    featureBadge: 'Iconic Par 3'
  },
  {
    holeNumber: 3,
    name: 'Golden Bell',
    replicaOf: 'Augusta National - 12th Hole',
    courseOrigin: 'The Masters, Georgia USA',
    par: 3,
    yards: 155,
    strokeIndex: 3,
    description: 'The heart of Amen Corner! A shallow, diagonal green framed by flowering azaleas and fronted by the treacherous Rae’s Creek.',
    proTip: 'Aim for the center bunker in the background. The swirling winds trick even the world’s greatest Masters champions.',
    featureBadge: 'Amen Corner Legend'
  },
  {
    holeNumber: 4,
    name: 'The Road Hole',
    replicaOf: 'St Andrews Old Course - 17th Hole',
    courseOrigin: 'Home of Golf, Scotland',
    par: 4,
    yards: 420,
    strokeIndex: 1,
    description: 'The legendary penultimate test. Blind tee shot over railway sheds with the deep, punishing Road Bunker awaiting errant approaches.',
    proTip: 'Keep your tee shot down the left side to avoid the hotel corner. On the approach, aim right to let the ball run onto the green.',
    featureBadge: 'Championship Par 4'
  },
  {
    holeNumber: 5,
    name: 'Pacific Cliff',
    replicaOf: 'Pebble Beach - 7th Hole',
    courseOrigin: 'Monterey Peninsula, California USA',
    par: 3,
    yards: 107,
    strokeIndex: 9,
    description: 'A miniature downhill masterclass perched beside crashing waves, surrounded by six hungry sand bunkers.',
    proTip: 'A smooth wedge with high trajectory will hold the firm putting surface. Don’t spin it off the front shelf.',
    featureBadge: 'Short & Scenic'
  },
  {
    holeNumber: 6,
    name: 'The Island Green',
    replicaOf: 'TPC Sawgrass - 17th Hole',
    courseOrigin: 'THE PLAYERS Stadium, Florida USA',
    par: 3,
    yards: 137,
    strokeIndex: 4,
    description: 'Pure adrenaline. A green completely isolated inside a lake with nowhere to miss except the walkway.',
    proTip: 'Commit to the yardage and strike with confidence. Aim directly for the fat part of the green, ignoring the flag.',
    featureBadge: 'Pure Drama'
  },
  {
    holeNumber: 7,
    name: 'The Dune Valley',
    replicaOf: 'Royal Birkdale - 12th Hole',
    courseOrigin: 'Open Rota Links, Southport UK',
    par: 3,
    yards: 183,
    strokeIndex: 2,
    description: 'A demanding long iron into a natural amphitheater framed by towering sandy ridges and steep grassy knolls.',
    proTip: 'Club up one club to ensure you carry the false front and avoid the deep swale on the right side.',
    featureBadge: 'Tough Long Par 3'
  },
  {
    holeNumber: 8,
    name: 'The Championship Finale',
    replicaOf: 'Wentworth West - 18th Hole',
    courseOrigin: 'BMW PGA Championship, Virginia Water UK',
    par: 5,
    yards: 508,
    strokeIndex: 6,
    description: 'Sweeping right-to-left dogleg par 5 with a meandering ditch and water guarding the front of a tiered grandstand green.',
    proTip: 'Long hitters can reach in two with a high wood. Shorter players should leave 90 yards for an aggressive third shot.',
    featureBadge: 'Eagle Opportunity'
  },
  {
    holeNumber: 9,
    name: 'Swilcan Bridge Finish',
    replicaOf: 'St Andrews Old Course - 18th Hole',
    courseOrigin: 'The Home of Golf, Scotland',
    par: 4,
    yards: 357,
    strokeIndex: 8,
    description: 'Walk across our replica stone Swilcan Bridge onto the sprawling 18th green directly in front of the clubhouse.',
    proTip: 'Keep your drive well right of the Valley of Sin. A crisp wedge will leave a heroic birdie putt under the clubhouse terrace.',
    featureBadge: 'Historic Clubhouse Finish'
  }
];

export interface RangeTariff {
  period: string;
  days: string;
  times: string;
  downstairs: number;
  upstairs: number;
  badge?: string;
  notes?: string;
}

export const RANGE_TARIFFS: RangeTariff[] = [
  {
    period: 'Midweek Daytime (Off-Peak)',
    days: 'Monday – Friday',
    times: '9:00 AM – 5:00 PM',
    downstairs: 10.00,
    upstairs: 12.50,
    badge: 'Best Value',
    notes: '1 Hour & 100 balls. £5 for each additional player. Power Tee downstairs, panoramic upstairs.'
  },
  {
    period: 'Midweek Evening (Peak)',
    days: 'Monday – Friday',
    times: '5:00 PM – 9:00 PM',
    downstairs: 12.50,
    upstairs: 15.00,
    badge: 'Floodlit Atmosphere',
    notes: '1 Hour & 100 balls. £5 for each additional player. Full floodlights, covered bays (rain & sun shade), lively Anthem Sports Bar terrace.'
  },
  {
    period: 'Weekend All-Day',
    days: 'Saturday & Sunday',
    times: '9:00 AM – 9:00 PM',
    downstairs: 15.00,
    upstairs: 17.50,
    badge: 'Weekend Prime',
    notes: '1 Hour & 100 balls. £5 for each additional player. Peak weekend sessions across both tiers.'
  }
];

export interface CourseGreenFee {
  holes: '9 Holes' | '18 Holes';
  monFri: number;
  satSun: number;
  juniorPrice?: number;
  description: string;
}

export const COURSE_GREEN_FEES: CourseGreenFee[] = [
  {
    holes: '9 Holes',
    monFri: 12.50,
    satSun: 14.00,
    juniorPrice: 10.00,
    description: 'Play 9 championship replicas including Augusta 12th Amen Corner and Troon Postage Stamp.'
  },
  {
    holes: '18 Holes',
    monFri: 14.00,
    satSun: 18.00,
    juniorPrice: 12.00,
    description: 'Complete 18-hole championship challenge across the full replica course loop.'
  }
];

export const MINIGOLF_PRICING = {
  kids: 6.95,
  adults: 9.95,
  familyPass: 29.95, // 2 adults + 2 kids (regular £33.80, save £3.85)
  student: 7.50
};

export const DARTS_PRICING = {
  halfHour2People: 10.00,
  oneHour: 20.00,
  ninetyMins: 30.00,
  dartsAndDineCombo: 44.50
};

export const DRINK_AND_RANGE_OFFER = {
  title: 'Drink & Driving Range Offer',
  price: 40.00,
  players: 2,
  duration: '1 Hour',
  balls: '100 Balls to share',
  food: '1 Pizza with 2 toppings + 2 pints of beer or soft drink',
  extraPlayerPrice: 5.00
};

export const RANGE_PACKAGES: RangePackage[] = [
  {
    id: 'midweek-daytime-bay',
    name: 'Midweek Daytime Bay (9am – 5pm)',
    duration: '1 Hour (Mon – Fri 9am – 5pm)',
    price: 10.00,
    priceLabel: 'from £10 downstairs · £12.50 upstairs',
    ballsIncluded: '100 Balls Included',
    maxPeople: 4,
    description: '1 hour bay hire with 100 balls. £10.00 downstairs (with Power Tee auto-feed) or £12.50 upstairs. £5 for each additional player.',
    features: [
      '1 Hour covered bay (shelter from rain & shade from sun)',
      '100 Balls included per session',
      'Automated Power Tee technology on downstairs tier',
      '£5 for each additional player',
      'Target greens from 50 to 300+ yards'
    ]
  },
  {
    id: 'midweek-evening-bay',
    name: 'Midweek Evening Bay (5pm – 9pm)',
    duration: '1 Hour (Mon – Fri 5pm – 9pm)',
    price: 12.50,
    priceLabel: '£12.50 downstairs · £15 upstairs',
    ballsIncluded: '100 Balls Included',
    maxPeople: 4,
    description: 'Prime floodlit evening practice in covered bays. 1 hour with 100 balls. £12.50 downstairs or £15.00 upstairs. £5 for each additional player.',
    features: [
      '1 Hour full floodlit range illuminated until 10 PM',
      '100 Balls included per session',
      'Covered bays providing shelter from rain & sun (open-air)',
      '£5 for each additional player',
      'Bay-side food & drink ordering from Blue Zenzer & Anthem Sports Bar'
    ]
  },
  {
    id: 'weekend-bay',
    name: 'Weekend All-Day Bay (9am – 9pm)',
    duration: '1 Hour (Sat & Sun 9am – 9pm)',
    price: 15.00,
    priceLabel: '£15 downstairs · £17.50 upstairs',
    ballsIncluded: '100 Balls Included',
    maxPeople: 4,
    description: 'Weekend prime-time bays. 1 hour with 100 balls. £15.00 downstairs or £17.50 upstairs. £5 for each additional player.',
    features: [
      '1 Hour weekend bay reservation with zero queuing',
      '100 Balls included per session',
      'Choice of lower tier Power Tee or upper deck view',
      '£5 for each additional player',
      'Full Anthem Sports Bar and terrace access'
    ]
  },
  {
    id: 'drink-and-range-offer',
    name: 'Drink & Driving Range Offer',
    duration: '1 Hour (2 People)',
    price: 40.00,
    priceLabel: '£40 for 2 People',
    ballsIncluded: '100 Balls to share',
    maxPeople: 2,
    isBestValue: true,
    description: 'The ultimate social package! 1 hour driving range bay hire for 2 people with 100 balls to share, plus 1 pizza with 2 toppings and 2 pints of beer or soft drink.',
    features: [
      '1 Hour bay hire for 2 people',
      '100 Balls to share',
      '1 Artisan pizza with your choice of 2 toppings',
      '2 Pints of beer or soft drink',
      '£5 for each additional player',
      'Automated Power Tee & covered bays (rain & sun shade)'
    ]
  }
];

export const KITCHEN_MENU: MenuItem[] = [
  // 1. Bar Snacks
  {
    id: 'snack-chilli-crisps',
    name: 'Chilli Crisps',
    category: 'snacks',
    subCategory: 'Bar Snacks',
    price: 3.95,
    description: 'Chili and lime crisps tossed with onions, chillies, and fresh lime juice.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🌶️',
    isPopular: true
  },
  {
    id: 'snack-roasted-nuts',
    name: 'Roasted / Chilli Nuts',
    category: 'snacks',
    subCategory: 'Bar Snacks',
    price: 2.50,
    description: 'Crunchy golden roasted or spicy chilli peanuts, perfect with ice-cold beer.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥜',
    allergens: ['Peanuts', 'Nuts']
  },
  {
    id: 'snack-masala-nuts',
    name: 'Masala Nuts',
    category: 'snacks',
    subCategory: 'Bar Snacks',
    price: 3.95,
    description: 'Chilli nuts mixed with onions, fresh chillies, and freshly squeezed lime juice.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🥜',
    isPopular: true,
    allergens: ['Peanuts', 'Nuts']
  },
  {
    id: 'snack-bombay-mix',
    name: 'Bombay Mix',
    category: 'snacks',
    subCategory: 'Bar Snacks',
    price: 5.95,
    description: 'Chilli crisps and chilli peanuts mixed with onions, chillies, and zesty fresh lime juice.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🍿',
    portionSize: 'Sharer bowl',
    allergens: ['Peanuts', 'Nuts']
  },

  // 2. Appetisers
  {
    id: 'app-olives',
    name: 'Olives',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 3.95,
    description: 'Marinated Mediterranean pitted olives in extra virgin olive oil and fragrant herbs.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🫒'
  },
  {
    id: 'app-garlic-bread',
    name: 'Garlic Bread',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 6.50,
    description: 'Crisp toasted artisan bread generously brushed with fresh garlic and herb butter.',
    dietary: ['Vegetarian'],
    emoji: '🥖',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'app-garlic-bread-cheese',
    name: 'Garlic Bread with Cheese',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.15,
    description: 'Crisp garlic bread blanketed with melted fior di latte mozzarella cheese.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🧀',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'app-chilli-cheese-garlic-bread',
    name: 'Chilli Cheese Garlic Bread',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.50,
    description: 'Crisp toasted bread topped with garlic butter, melted mozzarella, and fresh chopped green chillies.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🌶️',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'app-dough-balls',
    name: 'Dough Balls with Mozzarella',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.50,
    description: 'Freshly baked warm pizza dough balls filled with molten mozzarella cheese.',
    dietary: ['Vegetarian'],
    emoji: '🧆',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'app-corn-ribs',
    name: 'Corn Ribs',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.95,
    description: 'Tender charred sweetcorn ribs tossed in signature spice rub and served with fresh lime.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🌽',
    isPopular: true
  },
  {
    id: 'app-loaded-fries',
    name: 'Loaded Fries',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.95,
    description: 'Curly fries loaded with cheese sauce, pickled onion, and crispy onion, topped with your choice of truffle sauce or firecracker sauce and jalapenos.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🍟',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'app-loaded-tater-tots',
    name: 'Loaded Tater Tots',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.95,
    description: 'Crispy tater tots loaded with cheese sauce, pickled onions, and crispy onion, topped with your choice of truffle sauce or firecracker sauce and jalapenos.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🥔',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'app-hummus-flatbread',
    name: 'Hummus with Fresh Flat Bread',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 9.50,
    description: 'Velvety smooth chickpea hummus drizzled with olive oil, served with warm freshly baked flatbread.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🫓',
    allergens: ['Gluten', 'Sesame']
  },
  {
    id: 'app-classic-loaded-nachos',
    name: 'Classic Loaded Nachos',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 9.50,
    description: 'Tortilla chips loaded with guacamole, salsa, cheese sauce, jalapenos, and sour cream, garnished with spring onion.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🧀',
    portionSize: 'Sharer Plate',
    allergens: ['Dairy']
  },
  {
    id: 'app-indian-twist-nachos',
    name: 'Indian Twist Nachos',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 9.50,
    description: 'Tortilla chips with mint sauce, salsa, cheese sauce, fried chickpeas, and garnished with crispy onion.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🌶️',
    portionSize: 'Sharer Plate',
    allergens: ['Dairy']
  },

  // 3. Veg Starters
  {
    id: 'veg-samosa',
    name: 'Veg Samosa (4 Pcs)',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 7.50,
    description: 'Deep-fried stuffed vegetable pastry with spiced potatoes and garden peas, served with chutneys.',
    dietary: ['Vegetarian', 'Vegan'],
    portionSize: '4 Pieces',
    emoji: '🥟',
    allergens: ['Gluten']
  },
  {
    id: 'veg-pizza-samosa',
    name: 'Pizza Samosa (4 Pcs)',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 7.95,
    description: 'Crispy outer layer of a samosa with the cheesy and delicious filling of pizza.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    portionSize: '4 Pieces',
    isPopular: true,
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'veg-spring-rolls',
    name: 'Vegetable Spring Rolls',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 8.25,
    description: 'Crisp Chinese vegetable spring rolls served with sweet chilli dipping sauce.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥢',
    allergens: ['Gluten', 'Soy']
  },
  {
    id: 'veg-mogo-picante',
    name: 'Mogo Picante',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 9.95,
    description: 'Fried cassava batons tossed in extra spicy chilli garlic sauce.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    isPopular: true,
    emoji: '🍟'
  },
  {
    id: 'veg-spicy-mogo-pomodoro',
    name: 'Spicy Mogo Pomodoro',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 11.50,
    description: 'Fried cassava tossed in basil-flavoured spicy tomato sauce.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍅'
  },
  {
    id: 'veg-beetroot-tofu-tikki',
    name: 'Beetroot Tofu Tikki',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 11.25,
    description: 'Spiced beetroot and tofu mince cooked to perfection, served with spicy chilli sauce.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🧆',
    allergens: ['Soy']
  },
  {
    id: 'veg-paneer-tikka',
    name: 'Paneer Tikka',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 12.50,
    description: 'Tender paneer pieces marinated in garlic and herb paste with onion and peppers, cooked to perfection on the grill.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🧀',
    allergens: ['Dairy']
  },
  {
    id: 'veg-paneer-creamy-red-pesto',
    name: 'Paneer in Creamy Red Pesto',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 13.95,
    description: 'Paneer tossed in spicy red pepper and tomato sauce with rich creamy herbs.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🍲',
    allergens: ['Dairy', 'Nuts']
  },
  {
    id: 'veg-stuffed-mushroom',
    name: 'Stuffed Mushroom',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 11.95,
    description: 'Portobello mushroom filled with spinach & ricotta, served with garlic cream sauce.',
    dietary: ['Vegetarian'],
    emoji: '🍄',
    allergens: ['Dairy']
  },
  {
    id: 'veg-spinach-artichoke-formaggio',
    name: 'Spinach & Artichoke Formaggio',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 14.95,
    description: 'Cheese dip with pimiento peppers, mushrooms, artichoke & spinach, served with garlic bread.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🫕',
    portionSize: 'Sharer Dip',
    allergens: ['Dairy', 'Gluten']
  },

  // 4. Meat & Fish Starters
  {
    id: 'meat-boneless-chicken-bites',
    name: 'Boneless Chicken Bites',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 8.50,
    description: 'Crispy fried chicken with your choice of Buffalo, BBQ, or Ranch sauce.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍗',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'meat-crispy-chicken-wings',
    name: 'Crispy Chicken Wings',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 10.95,
    description: 'Succulent chicken with your choice of sauce: Buffalo, BBQ, or Ranch.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍗',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'meat-grilled-chicken-wings',
    name: 'Grilled Chicken Wings',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 11.95,
    description: 'Spicy marinated chicken wings cooked on the grill to perfection.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🔥',
    allergens: ['Dairy']
  },
  {
    id: 'meat-chicken-tikka',
    name: 'Chicken Tikka',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 11.95,
    description: 'Boneless pieces of chicken marinated in spiced yogurt and cooked on the grill.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍢',
    allergens: ['Dairy']
  },
  {
    id: 'fish-tempura-prawns',
    name: 'Tempura Prawns',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 14.00,
    description: 'Tender sweet shrimp in tempura batter, fried until golden and served with a sweet chilli dip.',
    dietary: ['Pescetarian'],
    isPopular: true,
    emoji: '🍤',
    allergens: ['Crustaceans', 'Gluten']
  },
  {
    id: 'fish-fried-calamari',
    name: 'Fried Calamari',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 13.95,
    description: 'Flash-fried crispy calamari served with chilli and lime mayo.',
    dietary: ['Pescetarian'],
    emoji: '🦑',
    allergens: ['Molluscs', 'Gluten', 'Egg']
  },
  {
    id: 'fish-dust-fried-fish',
    name: 'Dust Fried Fish',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 13.95,
    description: 'Dust fried tilapia tossed in spicy tomato sauce.',
    dietary: ['Pescetarian'],
    emoji: '🐟',
    allergens: ['Fish', 'Gluten']
  },
  {
    id: 'fish-lemon-garlic-prawns',
    name: 'Lemon Garlic Prawns',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 16.50,
    description: 'Tempura prawns tossed in lemon, garlic, white wine sauce with cherry tomatoes and spinach.',
    dietary: ['Pescetarian'],
    emoji: '🦐',
    allergens: ['Crustaceans', 'Gluten']
  },
  {
    id: 'fish-chilli-garlic-prawns',
    name: 'Chilli Garlic Prawns',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 16.50,
    description: 'Spicy king prawns tossed in spicy tomato sauce, served with toast & lemon salad.',
    dietary: ['Pescetarian'],
    emoji: '🦐',
    allergens: ['Crustaceans', 'Gluten']
  },

  // 5. 12-Inch Stone-Baked Pizzas - Vegetarian
  {
    id: 'pizza-margherita',
    name: 'Margherita',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 13.50,
    description: 'The classic, just cheese & tomato on our 12-inch stone-baked base.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-garlic-confit',
    name: 'Garlic Confit Pizza',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 15.50,
    description: 'Thin crispy base without any sauce, topped with garlic, cheese, oregano, and chilli flakes.',
    dietary: ['Vegetarian'],
    emoji: '🧄',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-zenzero-hot',
    name: 'Zenzero Hot',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 16.50,
    description: 'House special spicy pizza with all the chillies (green, red, and jalapeños), mixed peppers, and black olives.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🌶️',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-hot-chilli-paneer',
    name: 'Hot Chilli Paneer',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 17.95,
    description: 'Red & green chillies, red onion, mushrooms, peppers, garlic, and spiced paneer on a 12-inch stone-baked crust.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-veg-chilli-coriander',
    name: 'Veg Chilli Coriander',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 17.95,
    description: 'Indo-Italian pizza with mixed peppers & sweetcorn marinated in fresh chillies, coriander, and turmeric.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🌿',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-garden',
    name: 'Garden Pizza',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 17.95,
    description: 'Thin-based pizza topped with mixed peppers, mixed chillies, green peas, spinach, garlic, and finished with coriander.',
    dietary: ['Vegetarian'],
    emoji: '🥦',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-four-season-veg',
    name: 'Four Season Veg',
    category: 'pizza',
    subCategory: 'Vegetarian Pizzas',
    price: 17.95,
    description: 'Classic margherita with a choice of any four seasonal veg toppings.',
    dietary: ['Vegetarian'],
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },

  // 12-Inch Stone-Baked Pizzas - Non-Vegetarian
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni Pizza',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 16.00,
    description: 'Margherita pizza topped with premium pepperoni slices on 12-inch stone-baked crust.',
    isPopular: true,
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-american-hot',
    name: 'American Hot',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 18.50,
    description: 'Sizzling pizza with pepperoni, onions, chillies, and jalapeños.',
    isPopular: true,
    emoji: '🌶️',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-peri-peri-chicken',
    name: 'Peri Peri Chicken Pizza',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 18.50,
    description: 'Perfectlys spiced chicken pieces topped with onions and bell peppers.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍗',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-chicken-tikka',
    name: 'Chicken Tikka',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 18.50,
    description: 'Indo-Italian pizza with classic chicken tikka, onion, mint, and coriander on 12-inch stone-baked base.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-chicken-chilli-coriander',
    name: 'Chicken Chilli Coriander',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 18.50,
    description: 'Indo-Italian pizza with chicken marinated in fresh chillies, turmeric, and coriander.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-lamb-keema-calzone',
    name: 'Lamb Keema Calzone or Pizza',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 19.50,
    description: 'Half-moon folded calzone or open stone-baked pizza filled/topped with Indian-spiced lamb mince, green peas, and mozzarella.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    isPopular: true,
    emoji: '🥟',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pizza-four-season-non-veg',
    name: 'Four Season Non-Veg',
    category: 'pizza',
    subCategory: 'Non-Vegetarian Pizzas',
    price: 18.50,
    description: 'Classic margherita with a choice of any four toppings (Extra Veg: £2.25 | Extra Non-Veg: £2.95).',
    emoji: '🍕',
    allergens: ['Gluten', 'Dairy']
  },

  // 6. Pasta - Vegetarian
  {
    id: 'pasta-spaghetti-napoletana',
    name: 'Spaghetti Napoletana',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 13.00,
    description: 'Pasta tossed in classic slow-simmered tomato and herb sauce.',
    dietary: ['Vegetarian', 'Vegan Friendly'],
    emoji: '🍝',
    allergens: ['Gluten']
  },
  {
    id: 'pasta-penne-arrabiata',
    name: 'Penne Arrabiata',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 14.00,
    description: 'Pasta tossed in spicy tomato & basil sauce with garlic and fresh red chillies.',
    dietary: ['Vegetarian', 'Vegan Friendly'],
    isPopular: true,
    emoji: '🌶️',
    allergens: ['Gluten']
  },
  {
    id: 'pasta-linguini-saffron-alfredo',
    name: 'Linguini Saffron Alfredo',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 15.00,
    description: 'Pasta tossed in spicy saffron-flavoured alfredo sauce with sweetcorn, peppers, asparagus, spinach, and cherry tomatoes.',
    dietary: ['Vegetarian'],
    emoji: '🍝',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pasta-fettuccine-alfredo-mushroom-broccoli',
    name: 'Fettuccine Alfredo Mushroom & Broccoli',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 16.00,
    description: 'Pasta tossed in a creamy alfredo sauce with roasted mushrooms and broccoli.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🥦',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pasta-penne-chilli-alfredo',
    name: 'Penne Chilli Alfredo',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 16.00,
    description: 'Pasta tossed in spicy alfredo sauce with chillies, asparagus, mushrooms, sweetcorn, and chilli flakes.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🌶️',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pasta-spaghetti-pesto',
    name: 'Spaghetti Pesto',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 16.00,
    description: 'Pasta tossed in olive oil, garlic, chilli flakes, and fragrant basil pesto.',
    dietary: ['Vegetarian'],
    emoji: '🌿',
    allergens: ['Gluten', 'Dairy', 'Nuts']
  },
  {
    id: 'pasta-fettuccine-zenzero',
    name: 'Fettuccine Zenzero',
    category: 'pasta',
    subCategory: 'Vegetarian Pasta',
    price: 18.00,
    description: 'House special with spicy tomato sauce, spinach, asparagus, broccoli, pine nuts, a touch of cream, and feta crumble.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍝',
    allergens: ['Gluten', 'Dairy', 'Nuts']
  },

  // Pasta - Non-Vegetarian
  {
    id: 'pasta-spaghetti-pesto-chicken',
    name: 'Spaghetti Pesto with Chicken',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 18.00,
    description: 'Pasta tossed in olive oil, garlic, chilli flakes, basil pesto, and succulent grilled chicken.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍗',
    allergens: ['Gluten', 'Dairy', 'Nuts']
  },
  {
    id: 'pasta-linguini-chicken-spinach',
    name: 'Linguini Chicken & Spinach',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 18.00,
    description: 'Pasta tossed in butter, white wine, lemon, pine nuts, spinach, mushrooms, cherry tomatoes, and grilled chicken slices.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍝',
    allergens: ['Gluten', 'Dairy', 'Nuts']
  },
  {
    id: 'pasta-fettuccine-fra-diablo',
    name: 'Fettuccine Fra Diablo',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 19.00,
    description: 'House special with prawns, spicy tomato sauce, spinach, asparagus, pine nuts, a touch of cream, and feta crumble.',
    dietary: ['Pescetarian'],
    isPopular: true,
    emoji: '🦐',
    allergens: ['Gluten', 'Dairy', 'Crustaceans', 'Nuts']
  },
  {
    id: 'pasta-spaghetti-lamb-bolognese',
    name: 'Spaghetti Lamb Bolognese',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 19.00,
    description: 'Pasta tossed in seasoned slow-cooked minced lamb ragù.',
    dietary: ['Halal Friendly'],
    emoji: '🍝',
    allergens: ['Gluten', 'Dairy', 'Celery']
  },
  {
    id: 'pasta-linguini-lamb-keema-alfredo',
    name: 'Linguini Lamb Keema Alfredo',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 19.00,
    description: 'Indian-spiced lamb mince tossed in creamy alfredo sauce with a touch of chillies.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍝',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'pasta-penne-prawn-saffron-alfredo',
    name: 'Penne Prawn Saffron Alfredo',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 19.00,
    description: 'Pasta tossed in spicy alfredo sauce with chillies, asparagus, mushrooms, sweetcorn, chilli flakes, and juicy prawns.',
    dietary: ['Pescetarian'],
    emoji: '🍤',
    allergens: ['Gluten', 'Dairy', 'Crustaceans']
  },
  {
    id: 'pasta-linguini-seafood-medley',
    name: 'Linguini Seafood Medley',
    category: 'pasta',
    subCategory: 'Non-Vegetarian Pasta',
    price: 20.00,
    description: 'Pasta tossed in mixed seafood, roasted mushrooms, chillies, cherry tomatoes, and a splash of vodka.',
    dietary: ['Pescetarian'],
    emoji: '🦑',
    allergens: ['Gluten', 'Dairy', 'Crustaceans', 'Molluscs']
  },

  // 7. Burgers (Served with skin-on fries; upgrade to curly fries for £1.00 extra)
  {
    id: 'burger-vegan-greens',
    name: 'Vegan Greens',
    category: 'burgers',
    subCategory: 'Burgers',
    price: 16.00,
    description: 'Vegetable pea patty with vegan garlic mayo, guacamole, lettuce, and tomato in a toasted brioche bun. Served with skin-on fries (upgrade to curly fries for £1.00).',
    dietary: ['Vegan', 'Plant-Based'],
    emoji: '🌱',
    allergens: ['Gluten']
  },
  {
    id: 'burger-chicken-tikka',
    name: 'Chicken Tikka Burger',
    category: 'burgers',
    subCategory: 'Burgers',
    price: 18.00,
    description: 'Grilled chicken tikka breast, lettuce, tomato, grilled onion, and homemade mint sauce in a toasted brioche bun. Served with skin-on fries (upgrade to curly fries for £1.00).',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍔',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'burger-the-birdie',
    name: 'The Birdie',
    category: 'burgers',
    subCategory: 'Burgers',
    price: 18.00,
    description: 'Deep-fried crispy chicken with cheddar cheese, lettuce, gherkin, pickled onion, garlic mayo, and sriracha sauce in a toasted brioche bun. Served with skin-on fries (upgrade to curly fries for £1.00).',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍗',
    allergens: ['Gluten', 'Dairy', 'Egg']
  },
  {
    id: 'burger-paneer-tikka',
    name: 'Paneer Tikka Burger',
    category: 'burgers',
    subCategory: 'Burgers',
    price: 18.00,
    description: 'Grilled paneer marinated in tikka spices, lettuce, tomato, grilled onion, and homemade mint sauce in a toasted brioche bun. Served with skin-on fries (upgrade to curly fries for £1.00).',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🧀',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'burger-lamb-keema',
    name: 'Lamb Keema Burger',
    category: 'burgers',
    subCategory: 'Burgers',
    price: 19.00,
    description: 'Juicy lamb keema patty with cheddar cheese, lettuce, tomato, grilled onion, and homemade mint sauce in a toasted brioche bun. Served with skin-on fries. (Add extra lamb patty: £3.00 | Upgrade to curly fries: £1.00).',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍔',
    allergens: ['Gluten', 'Dairy']
  },

  // 8. Main Courses - Vegetarian
  {
    id: 'main-spicy-vegetable-risotto',
    name: 'Spicy Vegetable Risotto',
    category: 'mains',
    subCategory: 'Vegetarian Mains',
    price: 16.00,
    description: 'Arborio rice slowly cooked with tomato sauce, broccoli, artichokes, green peas, and chillies.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    emoji: '🍚',
    allergens: ['Dairy']
  },
  {
    id: 'main-masala-risotto',
    name: 'Masala Risotto',
    category: 'mains',
    subCategory: 'Vegetarian Mains',
    price: 16.00,
    description: 'Indo-Italian risotto with mixed peppers and sweetcorn marinated in fresh chillies, coriander, and turmeric.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    isPopular: true,
    emoji: '🍛',
    allergens: ['Dairy']
  },
  {
    id: 'main-veg-cannelloni',
    name: 'Veg Cannelloni',
    category: 'mains',
    subCategory: 'Vegetarian Mains',
    price: 16.00,
    description: 'Pasta filled with spinach & ricotta, baked with tomato sauce, coriander pesto, and cheese sauce.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🍲',
    allergens: ['Gluten', 'Dairy']
  },
  {
    id: 'main-vegetable-lasagne',
    name: 'Vegetable Lasagne',
    category: 'mains',
    subCategory: 'Vegetarian Mains',
    price: 16.50,
    description: 'Rustic Italian lasagne packed with courgettes, artichokes, pimientos, and pumpkin, layered with tomato sauce, alfredo sauce, and cheese.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🥘',
    allergens: ['Gluten', 'Dairy']
  },

  // Main Courses - Non-Vegetarian
  {
    id: 'main-chicken-milanese',
    name: 'Chicken Milanese',
    category: 'mains',
    subCategory: 'Non-Vegetarian Mains',
    price: 22.00,
    description: 'Spiced marinated grilled chicken breast resting on a bed of fettuccine alfredo, topped with a pepper and caper relish.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🍗',
    allergens: ['Gluten', 'Dairy', 'Egg']
  },
  {
    id: 'main-spiced-chicken-veg',
    name: 'Spiced Chicken with Mix Vegetables',
    category: 'mains',
    subCategory: 'Non-Vegetarian Mains',
    price: 22.00,
    description: 'Grilled spiced marinated chicken breast served with exotic vegetables.',
    dietary: ['Halal Friendly'],
    emoji: '🍗',
    allergens: []
  },
  {
    id: 'main-grilled-rack-of-lamb',
    name: 'Grilled Rack of Lamb',
    category: 'mains',
    subCategory: 'Non-Vegetarian Mains',
    price: 28.00,
    description: 'Succulent rack of lamb served with sautéed potatoes and tossed vegetables.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🥩',
    allergens: []
  },
  {
    id: 'main-lamb-lasagne',
    name: 'Lamb Lasagne',
    category: 'mains',
    subCategory: 'Non-Vegetarian Mains',
    price: 20.00,
    description: 'Lamb mince layered with pasta sheets and slowly baked in the oven with tomato and cheese sauce.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🥘',
    allergens: ['Gluten', 'Dairy', 'Celery']
  },
  {
    id: 'main-pan-fried-tilapia',
    name: 'Pan Fried Tilapia',
    category: 'mains',
    subCategory: 'Non-Vegetarian Mains',
    price: 22.50,
    description: 'Served on a bed of sautéed potatoes and mixed tossed vegetables, topped with caper cream sauce.',
    dietary: ['Pescetarian'],
    emoji: '🐟',
    allergens: ['Fish', 'Dairy']
  },

  // 9. Salads
  {
    id: 'salad-veg-caesar',
    name: 'Veg Caesar Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 11.00,
    description: 'Crunchy lettuce topped with parmesan cheese, crunchy croutons, black olives, and special Caesar dressing.',
    dietary: ['Vegetarian'],
    emoji: '🥗',
    allergens: ['Dairy', 'Gluten', 'Egg']
  },
  {
    id: 'salad-chicken-caesar',
    name: 'Chicken Caesar Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 14.00,
    description: 'Veg Caesar salad topped with juicy grilled chicken breast slices.',
    dietary: ['Halal Friendly'],
    isPopular: true,
    emoji: '🥗',
    allergens: ['Dairy', 'Gluten', 'Egg']
  },
  {
    id: 'salad-prawn-caesar',
    name: 'Prawn Caesar Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 15.00,
    description: 'Veg Caesar salad topped with crispy golden tempura prawns.',
    dietary: ['Pescetarian'],
    emoji: '🦐',
    allergens: ['Dairy', 'Gluten', 'Egg', 'Crustaceans']
  },
  {
    id: 'salad-zenzero',
    name: 'Zenzero Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 12.00,
    description: 'Mixed leaves, roasted peppers, cherry tomatoes, cucumbers, avocado, pine nuts, and feta cheese, tossed in house dressing.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    isPopular: true,
    emoji: '🥑',
    allergens: ['Dairy', 'Nuts']
  },

  // 10. Sides
  {
    id: 'side-potato-chips',
    name: 'Potato Chips / Skin-on Fries',
    category: 'sides',
    subCategory: 'Sides',
    price: 4.50,
    description: 'Crispy skin-on potato chips freshly fried and seasoned with sea salt.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🍟'
  },
  {
    id: 'side-picante-chips',
    name: 'Picante Potato Chips',
    category: 'sides',
    subCategory: 'Sides',
    price: 4.95,
    description: 'Crispy potato chips tossed in our signature spicy picante seasoning.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    isPopular: true,
    emoji: '🌶️'
  },
  {
    id: 'side-cajun-wedges',
    name: 'Cajun Potato Wedges',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.25,
    description: 'Golden seasoned potato wedges tossed in aromatic Cajun spices.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥔'
  },
  {
    id: 'side-curly-fries',
    name: 'Curly Fries',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.50,
    description: 'Seasoned spiral-cut curly fries, crispy and golden.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🍟',
    allergens: ['Gluten']
  },
  {
    id: 'side-cheesy-fries',
    name: 'Cheesy Fries / Cheesy Chips',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.95,
    description: 'Golden potato chips smothered in rich warm cheese sauce.',
    dietary: ['Vegetarian'],
    emoji: '🧀',
    allergens: ['Dairy']
  },
  {
    id: 'side-truffle-fries',
    name: 'Truffle Fries',
    category: 'sides',
    subCategory: 'Sides',
    price: 6.95,
    description: 'Crisp fries tossed with parmesan and aromatic truffle oil.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🍟',
    allergens: ['Dairy']
  },
  {
    id: 'side-sauteed-potatoes',
    name: 'Sautéed Potatoes',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.50,
    description: 'Golden roasted potato slices sautéed with aromatic herbs and sea salt.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🥔'
  },
  {
    id: 'side-sauteed-garlic-spinach',
    name: 'Sautéed Garlic Spinach',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.50,
    description: 'Fresh baby spinach gently sautéed in extra virgin olive oil with minced garlic.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🥬'
  },
  {
    id: 'side-garlic-broccoli',
    name: 'Garlic Broccoli',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.50,
    description: 'Tender-crisp broccoli florets sautéed with crushed garlic and a touch of chilli flakes.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🥦'
  },
  {
    id: 'side-tossed-vegetables',
    name: 'Tossed Seasonal Vegetables',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.50,
    description: 'Medley of fresh market vegetables sautéed with garlic butter and herbs.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    emoji: '🥗',
    allergens: ['Dairy']
  },

  // 11. Desserts
  {
    id: 'dessert-belgian-waffle-crepe',
    name: 'Warm Belgian Waffle / Crepe',
    category: 'desserts',
    subCategory: 'Desserts',
    price: 7.50,
    description: 'Warm Belgian waffle or French crepe served with Nutella, fresh strawberries & artisanal vanilla gelato.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🧇',
    allergens: ['Gluten', 'Dairy', 'Egg', 'Nuts']
  },
  {
    id: 'dessert-chocolate-fudge-cake',
    name: 'Chocolate Fudge Cake',
    category: 'desserts',
    subCategory: 'Desserts',
    price: 7.00,
    description: 'Warm multi-layer rich chocolate fudge cake served with a scoop of vanilla gelato.',
    dietary: ['Vegetarian'],
    isPopular: true,
    emoji: '🍫',
    allergens: ['Gluten', 'Dairy', 'Egg']
  },
  {
    id: 'dessert-classic-tiramisu',
    name: 'Classic Italian Tiramisu',
    category: 'desserts',
    subCategory: 'Desserts',
    price: 6.95,
    description: 'Savoiardi sponge drenched in rich espresso coffee, layered with mascarpone cream & dusted with dark cocoa.',
    dietary: ['Vegetarian'],
    emoji: '🍰',
    allergens: ['Gluten', 'Dairy', 'Egg']
  },
  {
    id: 'dessert-warm-churros',
    name: 'Warm Churros (6 Pcs)',
    category: 'desserts',
    subCategory: 'Desserts',
    price: 6.50,
    description: '6 hot crispy churros dusted in cinnamon sugar, served with warm chocolate sauce & caramel dipping pots.',
    dietary: ['Vegetarian'],
    isPopular: true,
    portionSize: '6 Churros',
    emoji: '🍩',
    allergens: ['Gluten', 'Dairy']
  },

  // 12. Drinks & Beers
  // Beers on Draught
  {
    id: 'drink-madri-draught',
    name: 'Madrí Excepcional (Draught Pint)',
    category: 'drinks',
    subCategory: 'Beers on Draught',
    price: 6.20,
    description: 'Crisp, refreshing modern Spanish lager on draught with clean malt character (4.6% ABV).',
    isPopular: true,
    emoji: '🍺',
    allergens: ['Gluten']
  },
  {
    id: 'drink-peroni-draught',
    name: 'Peroni Nastro Azzurro (Draught Pint)',
    category: 'drinks',
    subCategory: 'Beers on Draught',
    price: 6.50,
    description: 'Iconic crisp Italian premium lager on draught with sparkling citrus finish (5.0% ABV).',
    isPopular: true,
    emoji: '🍺',
    allergens: ['Gluten']
  },
  {
    id: 'drink-neck-oil-draught',
    name: 'Beavertown Neck Oil Session IPA (Draught Pint)',
    category: 'drinks',
    subCategory: 'Beers on Draught',
    price: 6.50,
    description: 'Light, crisp, and punchy session IPA bursting with tropical notes on draught (4.3% ABV).',
    isPopular: true,
    emoji: '🍺',
    allergens: ['Gluten']
  },
  {
    id: 'drink-guinness-draught',
    name: 'Guinness (Draught Pint)',
    category: 'drinks',
    subCategory: 'Beers on Draught',
    price: 6.20,
    description: 'Cold, creamy, velvety dark Irish dry stout poured to perfection on tap (4.2% ABV).',
    emoji: '🍺',
    allergens: ['Gluten']
  },
  {
    id: 'drink-cobra-draught',
    name: 'Cobra Premium (Draught Pint)',
    category: 'drinks',
    subCategory: 'Beers on Draught',
    price: 6.00,
    description: 'Extra smooth, malty premium lager on tap, engineered to complement spicy food (4.5% ABV).',
    emoji: '🍺',
    allergens: ['Gluten']
  },

  // Beers in Bottles
  {
    id: 'drink-peroni-bottle',
    name: 'Peroni Nastro Azzurro (330ml Bottle)',
    category: 'drinks',
    subCategory: 'Beers in Bottles',
    price: 5.00,
    description: 'Classic chilled bottle of Peroni Nastro Azzurro (5.0% ABV).',
    emoji: '🍾',
    allergens: ['Gluten']
  },
  {
    id: 'drink-corona-bottle',
    name: 'Corona Extra (330ml Bottle)',
    category: 'drinks',
    subCategory: 'Beers in Bottles',
    price: 5.00,
    description: 'Chilled bottle of Mexican Corona served with a fresh lime wedge (4.5% ABV).',
    emoji: '🍾',
    allergens: ['Gluten']
  },
  {
    id: 'drink-desperados-bottle',
    name: 'Desperados Tequila Beer (330ml)',
    category: 'drinks',
    subCategory: 'Beers in Bottles',
    price: 5.50,
    description: 'Tequila-flavoured golden lager with a refreshing citrus twist (5.9% ABV).',
    emoji: '🍾',
    allergens: ['Gluten']
  },
  {
    id: 'drink-kopparberg-bottle',
    name: 'Kopparberg Premium Fruit Cider (500ml)',
    category: 'drinks',
    subCategory: 'Beers in Bottles',
    price: 6.00,
    description: 'Refreshing Swedish fruit cider (Mixed Fruit or Strawberry & Lime) served over crushed ice (4.0% ABV).',
    emoji: '🍏'
  },
  {
    id: 'drink-non-alcoholic-beer',
    name: 'Non-Alcoholic Beer (330ml Bottle)',
    category: 'drinks',
    subCategory: 'Beers in Bottles',
    price: 4.50,
    description: 'Refreshing premium alcohol-free lager bottle (0.0% ABV).',
    emoji: '🍺'
  },

  // Cocktails & Spirits
  {
    id: 'drink-aperol-spritz',
    name: 'Aperol Spritz',
    category: 'drinks',
    subCategory: 'Cocktails & Spirits',
    price: 9.50,
    description: 'Aperol aperitivo, chilled DOC Prosecco, soda spritz, garnished with a fresh orange slice on ice.',
    isPopular: true,
    emoji: '🍹'
  },
  {
    id: 'drink-passion-fruit-martini',
    name: 'Passion Fruit Martini',
    category: 'drinks',
    subCategory: 'Cocktails & Spirits',
    price: 9.50,
    description: 'Vanilla vodka, Passoa liqueur, passion fruit purée, vanilla syrup, served with a prosecco side-shot.',
    isPopular: true,
    emoji: '🍸'
  },
  {
    id: 'drink-espresso-martini',
    name: 'Espresso Martini',
    category: 'drinks',
    subCategory: 'Cocktails & Spirits',
    price: 9.50,
    description: 'Freshly pulled espresso coffee, premium vodka, and Kahlúa coffee liqueur shaken over ice.',
    emoji: '🍸'
  },

  // Soft Drinks & Shakes
  {
    id: 'drink-gelato-thick-shakes',
    name: 'Gelato Thick Shakes',
    category: 'drinks',
    subCategory: 'Soft Drinks & Shakes',
    price: 4.95,
    description: 'Thick creamy Italian gelato milkshake: Oreo Crumble, Salted Caramel, Strawberries & Cream, or Bourbon Vanilla.',
    isPopular: true,
    emoji: '🥤',
    allergens: ['Dairy']
  },
  {
    id: 'drink-fresh-juices-soft-drinks',
    name: 'Fresh Juices & Soft Drinks',
    category: 'drinks',
    subCategory: 'Soft Drinks & Shakes',
    price: 3.50,
    description: 'Choice of fresh orange juice, apple juice, Coca-Cola, Diet Coke, Sprite, Fanta, or Still/Sparkling water.',
    emoji: '🥤'
  },
  {
    id: 'drink-barista-coffee',
    name: 'Barista Specialty Coffees',
    category: 'drinks',
    subCategory: 'Soft Drinks & Shakes',
    price: 3.50,
    description: 'Freshly ground Italian roast coffees: Flat White, Cappuccino, Caffe Latte, Americano, or double Espresso.',
    emoji: '☕',
    allergens: ['Dairy Available']
  },

  // 13. Value Food & Golf Deals
  {
    id: 'deal-pizza-and-golf',
    name: 'Famous "Pizza & Golf" Deal (£17.50)',
    category: 'deals',
    subCategory: 'Golf Combos',
    price: 17.50,
    description: 'The iconic Playgolf Northwick Park deal! Get 100 Range Balls to smash on the floodlit range PLUS any fresh 12" Stone-Baked Pizza with 2 toppings of your choice.',
    isPopular: true,
    dealHighlight: 'Save £7.50 vs standard individual purchase!',
    emoji: '⚡'
  },
  {
    id: 'deal-drink-and-range-offer',
    name: 'Drink & Driving Range Offer (£40 for Two)',
    category: 'deals',
    subCategory: 'Golf Combos',
    price: 40.00,
    description: '1 Hour of driving range bay hire for 2 people with 100 balls to share, plus 1 stone-baked pizza with 2 toppings and 2 pints of beer or soft drink (£5 for each additional player).',
    isPopular: true,
    dealHighlight: '1 Hour Bay · 100 Balls · 1 Pizza · 2 Pints · £40 for 2',
    emoji: '🏌️‍♂️'
  },
  {
    id: 'deal-darts-and-pizza',
    name: 'Gran Darts & Stone-Baked Pizza Social',
    category: 'deals',
    subCategory: 'Social Combos',
    price: 24.00,
    description: '90 Minutes of interactive electronic Gran Darts oche hire, 2 Stone-Baked Pizzas to share, Loaded Nachos and 2 Pints of beer or Cocktails per person (Groups 4-8).',
    dealHighlight: 'Perfect team night out or birthday bash',
    emoji: '🎯'
  },
  {
    id: 'deal-party-bay-platter',
    name: 'The Mega Bay Feast Platter (£65)',
    category: 'deals',
    subCategory: 'Group Platters',
    price: 65.00,
    description: 'Feeds 4 to 6 hungry golfers! Includes: 2x 12" Stone-Baked Pizzas, 16x Chicken Wings, 1x Giant Loaded Nachos, and a bucket of Truffle Fries delivered to your bay.',
    dealHighlight: 'Feeds 4-6 golfers right at your driving bay',
    portionSize: 'Feeds 4-6 People',
    emoji: '🔥'
  }
];

export interface DartsGameMode {
  id: string;
  name: string;
  players: string;
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  description: string;
  howToPlay: string;
  badge: string;
}

export interface DartsPackage {
  id: string;
  title: string;
  duration: string;
  price: number;
  maxPlayers: number;
  description: string;
  includes: string[];
  isPopular?: boolean;
}

export const DARTS_GAMES: DartsGameMode[] = [
  {
    id: 'killer',
    name: 'Killer',
    players: '2–6 Players',
    difficulty: 'Easy',
    description: 'The ultimate social party game. Hit your assigned double to become a Killer, then take your friends’ lives!',
    howToPlay: 'Each player is assigned a number. First player to hit their double 3 times becomes the Killer. Killers can then target opponents numbers until one survivor remains.',
    badge: 'Party Favourite'
  },
  {
    id: 'cricket',
    name: 'Cricket & Cut-Throat',
    players: '2–4 Players / Teams',
    difficulty: 'Medium',
    description: 'Tactical target game. Open numbers 15 through 20 and Bullseye to rack up points while closing out opponents.',
    howToPlay: 'Hit each number (15-20 & Bull) three times to open it. Once open, you score points every time you hit it until your rivals also close it out.',
    badge: 'Tactical Strategy'
  },
  {
    id: 'checkout',
    name: '501 / 301 Classic Checkout',
    players: '1–4 Players',
    difficulty: 'Challenging',
    description: 'The tournament standard! Start at 501 or 301 and count down to exactly zero with smart auto-calculated checkout tips.',
    howToPlay: 'Throw 3 darts per turn. Gran Darts calculates your remaining score instantly on screen and suggests optimal double-finish routes.',
    badge: 'Championship Standard'
  },
  {
    id: 'shanghai',
    name: 'Shanghai Challenge',
    players: '2–6 Players',
    difficulty: 'Easy',
    description: 'Fast-paced round-the-board race! Hit the single, double, and triple of a number in a single turn to win instantly.',
    howToPlay: 'Play through rounds 1 to 7. Highest score wins, or achieve instant victory if you hit a Single, Double, and Treble of the round number in three darts!',
    badge: 'Quick-Fire Fun'
  },
  {
    id: 'halve-it',
    name: 'Halve-It',
    players: '2–6 Players',
    difficulty: 'Medium',
    description: 'High-stakes pressure game. Miss the designated target in your turn, and your entire accumulated score gets cut in half!',
    howToPlay: 'Each round targets a specific sector (e.g. 20s, 16s, Any Double, Bullseye). If all 3 darts miss the target, your total score is halved.',
    badge: 'High Stakes'
  }
];

export const DARTS_PACKAGES: DartsPackage[] = [
  {
    id: 'oche-30',
    title: '30-Minute Express Match',
    duration: '30 Minutes',
    price: 10.00,
    maxPlayers: 2,
    isPopular: true,
    description: 'Quick head-to-head competition for 2 players. Only £10.00 for 30 minutes with electronic Gran Darts auto-scoring.',
    includes: [
      'Smart Gran Darts electronic board with auto-scoring',
      '£10 for 2 people (half-hour session)',
      'Precision steel & soft-tip darts included',
      'Choice of 10+ animated games (Killer, Cricket, 501)',
      'Dedicated booth table service from Blue Zenzer & Anthem Sports Bar'
    ]
  },
  {
    id: 'oche-60',
    title: '60-Minute Social Oche',
    duration: '60 Minutes',
    price: 20.00,
    maxPlayers: 6,
    description: 'Full private oche lane hire for up to 6 players (£10 per half hour) with tournament brackets and animated game modes.',
    includes: [
      'Smart Gran Darts electronic board with auto-scoring',
      'Precision darts for all players',
      'Full access to all party & tournament game modes',
      'Spacious booth seating and food & drink service'
    ]
  },
  {
    id: 'darts-dine-deal',
    title: 'Darts, Dine & Unwind Combo',
    duration: '60 Mins Darts + Dinner',
    price: 44.50,
    maxPlayers: 2,
    description: 'Our top social combo: 1 hour interactive oche session + 2 freshly baked 12" stone-baked pizzas + 2 draught or bottled beers or house cocktails.',
    includes: [
      '60 Minutes Gran Darts oche hire',
      '2x Artisan 12" stone-baked pizzas from Blue Zenzer',
      '2x Draft pints (Madrí, Neck Oil IPA) or house cocktails',
      'Full table service right at your oche booth'
    ]
  },
  {
    id: 'oche-90',
    title: '90-Minute Extended Match',
    duration: '90 Minutes',
    price: 30.00,
    maxPlayers: 6,
    description: 'Ideal duration for friend groups and league players looking to play full tournaments across multiple game formats.',
    includes: [
      '90 Minutes of uninterrupted interactive darts time',
      'Animated multi-game tournaments & team scrambles',
      'Complimentary darts coaching & game introduction',
      'Booth table service for food & drinks throughout'
    ]
  }
];

export const VENUE_INFO = {
  name: 'Playgolf Northwick Park',
  address: '280 Watford Road, Harrow, Middlesex HA1 3TZ',
  phone: '020 8824 9999',
  email: 'info@playgolfnorthwickpark.com',
  tube: 'Northwick Park Station (Metropolitan Line - 2 min walk)',
  train: 'South Kenton Station (Bakerloo & London Overground - 7 min walk)',
  parking: 'Free on-site car park for 250+ vehicles',
  openingHours: [
    { days: 'Monday – Friday', hours: '8:00 AM – 10:00 PM (Last balls 9:15 PM)' },
    { days: 'Saturday & Sunday', hours: '8:00 AM – 9:00 PM (Last balls 8:15 PM)' },
    { days: 'Bank Holidays', hours: '8:00 AM – 9:00 PM' }
  ],
  features: [
    '56 Two-Tier Floodlit Covered Driving Range Bays (Rain & Sun Shade)',
    'Automated Power Tee Ball Delivery System',
    '9-Hole Majors Course (Replicas of Augusta, St Andrews & Troon)',
    '18-Hole Putt Crazy Adventure Golf',
    'Interactive Gran Darts Smart Oches & Auto-Scoring',
    'Blue Zenzer Indo-Italian Restaurant & Anthem Sports Bar (Massive Live Screen)',
    'American Golf Superstore On-Site',
    'Automated Baseball & Softball Batting Cages',
    'Private Function & Kids Party Suites'
  ]
};
