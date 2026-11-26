const fs = require('fs');

const menuItems = [
  // ==========================================
  // 1. Bar Snacks
  // ==========================================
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
    description: 'Crunchy oven-roasted peanuts tossed in fiery chilli spice blend.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥜'
  },
  {
    id: 'snack-masala-nuts',
    name: 'Masala Nuts',
    category: 'snacks',
    subCategory: 'Bar Snacks',
    price: 3.95,
    description: 'Chilli nuts mixed with diced onions, fresh green chillies, and freshly squeezed lime juice.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🥜',
    isPopular: true
  },
  {
    id: 'snack-bombay-mix',
    name: 'Bombay Mix',
    category: 'snacks',
    subCategory: 'Bar Snacks',
    price: 5.95,
    description: 'Chilli crisps and chilli peanuts mixed with onions, chillies, and fresh lime juice.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🍿',
    isPopular: true
  },

  // ==========================================
  // 2. Appetisers
  // ==========================================
  {
    id: 'app-olives',
    name: 'Olives',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 3.95,
    description: 'Marinated gourmet Mediterranean olives in aromatic herbs and cold-pressed olive oil.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🫒'
  },
  {
    id: 'app-garlic-bread',
    name: 'Garlic Bread',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 6.50,
    description: 'Crisp toasted artisan bread brushed with rich garlic and Italian herb butter.',
    dietary: ['Vegetarian'],
    emoji: '🥖'
  },
  {
    id: 'app-garlic-bread-cheese',
    name: 'Garlic Bread with Cheese',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.15,
    description: 'Crisp garlic bread blanketed in melted golden mozzarella cheese.',
    dietary: ['Vegetarian'],
    emoji: '🧀'
  },
  {
    id: 'app-chilli-cheese-garlic',
    name: 'Chilli Cheese Garlic Bread',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.50,
    description: 'Crisp toasted artisan bread with garlic butter, melted bubbling mozzarella, and fresh chopped green chillies.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🌶️',
    isPopular: true
  },
  {
    id: 'app-dough-balls',
    name: 'Dough Balls with Mozzarella',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.50,
    description: 'Warm freshly baked golden dough balls stuffed with molten mozzarella.',
    dietary: ['Vegetarian'],
    emoji: '🧆'
  },
  {
    id: 'app-corn-ribs',
    name: 'Corn Ribs',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.95,
    description: 'Charred sweetcorn ribs seasoned with aromatic spices and lime butter.',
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
    emoji: '🍟',
    isPopular: true
  },
  {
    id: 'app-loaded-tater-tots',
    name: 'Loaded Tater Tots',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 7.95,
    description: 'Tater tots loaded with cheese sauce, pickled onions, and crispy onion, topped with your choice of truffle sauce or firecracker sauce and jalapenos.',
    dietary: ['Vegetarian'],
    emoji: '🥔',
    isPopular: true
  },
  {
    id: 'app-hummus-flatbread',
    name: 'Hummus with Fresh Flat Bread',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 9.50,
    description: 'Velvety house-made hummus finished with extra virgin olive oil and paprika, served with warm freshly baked flatbread.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🫓'
  },
  {
    id: 'app-classic-nachos',
    name: 'Classic Loaded Nachos',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 9.50,
    description: 'Tortilla chips loaded with guacamole, salsa, cheese sauce, jalapenos, and sour cream, garnished with spring onion.',
    dietary: ['Vegetarian'],
    emoji: '🧀',
    isPopular: true
  },
  {
    id: 'app-indian-twist-nachos',
    name: 'Indian Twist Nachos',
    category: 'appetisers',
    subCategory: 'Appetisers',
    price: 9.50,
    description: 'Tortilla chips with mint sauce, salsa, cheese sauce, fried chickpeas, and garnished with crispy onion.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🇮🇳',
    isPopular: true
  },

  // ==========================================
  // 3. Veg Starters
  // ==========================================
  {
    id: 'starter-veg-samosa',
    name: 'Veg Samosa (4 Pcs)',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 7.50,
    description: 'Deep-fried stuffed vegetable pastry with spiced potatoes and green peas, served with tangy chutneys.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥟'
  },
  {
    id: 'starter-pizza-samosa',
    name: 'Pizza Samosa (4 Pcs)',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 7.95,
    description: 'Crispy outer layer of a samosa with the cheesy and delicious filling of stone-baked pizza.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🍕',
    isPopular: true
  },
  {
    id: 'starter-spring-rolls',
    name: 'Vegetable Spring Rolls',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 8.25,
    description: 'Crispy Chinese vegetable spring rolls packed with seasoned wok vegetables, served with sweet chilli dipping sauce.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥢'
  },
  {
    id: 'starter-mogo-picante',
    name: 'Mogo Picante',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 9.95,
    description: 'Fried cassava tossed in extra spicy chilli garlic sauce.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🔥',
    isPopular: true
  },
  {
    id: 'starter-mogo-pomodoro',
    name: 'Spicy Mogo Pomodoro',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 11.50,
    description: 'Fried cassava tossed in basil-flavoured spicy tomato sauce.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🍅',
    isPopular: true
  },
  {
    id: 'starter-beetroot-tofu',
    name: 'Beetroot Tofu Tikki',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 11.25,
    description: 'Spiced beetroot and tofu mince cooked to perfection, served with spicy chilli sauce.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🧆'
  },
  {
    id: 'starter-paneer-tikka',
    name: 'Paneer Tikka',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 12.50,
    description: 'Tender paneer pieces marinated in garlic and herb paste with onion and peppers, grilled in the tandoori deck.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🧀',
    isPopular: true
  },
  {
    id: 'starter-paneer-red-pesto',
    name: 'Paneer in Creamy Red Pesto',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 13.95,
    description: 'Paneer tossed in spicy red pepper and tomato sauce.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🫕'
  },
  {
    id: 'starter-stuffed-mushroom',
    name: 'Stuffed Mushroom',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 11.95,
    description: 'Portobello mushroom filled with spinach & ricotta, served with garlic cream sauce.',
    dietary: ['Vegetarian'],
    emoji: '🍄'
  },
  {
    id: 'starter-spinach-artichoke',
    name: 'Spinach & Artichoke Formaggio',
    category: 'starters',
    subCategory: 'Veg Starters',
    price: 14.95,
    description: 'Warm creamy cheese dip with pimiento peppers, mushrooms, artichoke & spinach, served with toasted garlic bread.',
    dietary: ['Vegetarian'],
    emoji: '🫕',
    isPopular: true
  },

  // ==========================================
  // 4. Meat & Fish Starters
  // ==========================================
  {
    id: 'starter-chicken-bites',
    name: 'Boneless Chicken Bites',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 8.50,
    description: 'Crispy fried chicken with your choice of Buffalo, BBQ, or Ranch sauce.',
    dietary: ['Halal Friendly'],
    emoji: '🍗',
    isPopular: true
  },
  {
    id: 'starter-crispy-wings',
    name: 'Crispy Chicken Wings',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 10.95,
    description: 'Succulent chicken with your choice of sauce: Buffalo, BBQ, or Ranch.',
    dietary: ['Halal Friendly'],
    emoji: '🍗'
  },
  {
    id: 'starter-grilled-wings',
    name: 'Grilled Chicken Wings',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 11.95,
    description: 'Spicy marinated chicken wings cooked on the grill to perfection.',
    dietary: ['Halal Friendly'],
    emoji: '🔥',
    isPopular: true
  },
  {
    id: 'starter-chicken-tikka',
    name: 'Chicken Tikka',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 11.95,
    description: 'Boneless pieces of chicken marinated in spiced yogurt and cooked on the grill.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍢',
    isPopular: true
  },
  {
    id: 'starter-tempura-prawns',
    name: 'Tempura Prawns',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 14.00,
    description: 'Tender sweet shrimp in tempura batter, fried until golden and served with a sweet chilli dip.',
    dietary: ['Pescetarian'],
    emoji: '🍤'
  },
  {
    id: 'starter-fried-calamari',
    name: 'Fried Calamari',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 13.95,
    description: 'Tender dusted squid fried crisp and served with chilli and lime mayo.',
    dietary: ['Pescetarian'],
    emoji: '🦑',
    isPopular: true
  },
  {
    id: 'starter-dust-fried-fish',
    name: 'Dust Fried Fish',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 13.95,
    description: 'Dust fried tilapia tossed in spicy tomato sauce.',
    dietary: ['Pescetarian', 'Indo-Italian'],
    emoji: '🐟'
  },
  {
    id: 'starter-lemon-garlic-prawns',
    name: 'Lemon Garlic Prawns',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 16.50,
    description: 'Tempura prawns tossed in lemon, garlic, white wine sauce with cherry tomatoes and spinach.',
    dietary: ['Pescetarian'],
    emoji: '🍤',
    isPopular: true
  },
  {
    id: 'starter-chilli-garlic-prawns',
    name: 'Chilli Garlic Prawns',
    category: 'starters',
    subCategory: 'Meat & Fish Starters',
    price: 16.50,
    description: 'Spicy king prawns tossed in spicy tomato sauce, served with toast & lemon salad.',
    dietary: ['Pescetarian', 'Indo-Italian'],
    emoji: '🦐',
    isPopular: true
  },

  // ==========================================
  // 5. Pizzas (12-inch stone baked)
  // ==========================================
  // Vegetarian Pizzas
  {
    id: 'pizza-margherita',
    name: 'Margherita',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 13.50,
    description: 'The classic, just cheese & tomato on our authentic stone-baked base.',
    dietary: ['Vegetarian'],
    emoji: '🍕',
    isPopular: true
  },
  {
    id: 'pizza-garlic-confit',
    name: 'Garlic Confit Pizza',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 15.50,
    description: 'Thin crispy base without any sauce, topped with garlic, cheese, oregano, and chilli flakes.',
    dietary: ['Vegetarian'],
    emoji: '🧄'
  },
  {
    id: 'pizza-zenzero-hot',
    name: 'Zenzero Hot',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 16.50,
    description: 'House special spicy pizza with all the chillies (green, red, and jalapeños), mixed peppers, and black olives.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🔥',
    isPopular: true
  },
  {
    id: 'pizza-hot-chilli-paneer',
    name: 'Hot Chilli Paneer',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 17.95,
    description: 'Red & green chillies, red onion, mushrooms, peppers, garlic, and spiced paneer cubes.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🌶️',
    isPopular: true
  },
  {
    id: 'pizza-veg-chilli-coriander',
    name: 'Veg Chilli Coriander',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 17.95,
    description: 'Indo-Italian pizza with mixed peppers & sweetcorn marinated in fresh chillies, coriander, and turmeric.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🌿'
  },
  {
    id: 'pizza-garden',
    name: 'Garden Pizza',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 17.95,
    description: 'Thin-based pizza topped with mixed peppers, mixed chillies, green peas, spinach, garlic, and finished with fresh coriander.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🥦'
  },
  {
    id: 'pizza-four-season-veg',
    name: 'Four Season Veg',
    category: 'pizza',
    subCategory: 'Vegetarian',
    price: 17.95,
    description: 'Classic margherita with a choice of any four seasonal vegetable toppings. (Extra veg: £2.25 each).',
    dietary: ['Vegetarian'],
    emoji: '🍄'
  },

  // Non-Vegetarian Pizzas
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni Pizza',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 16.00,
    description: 'Classic stone-baked margherita pizza generously topped with smoky pepperoni.',
    dietary: [],
    emoji: '🍕',
    isPopular: true
  },
  {
    id: 'pizza-american-hot',
    name: 'American Hot',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 18.50,
    description: 'Sizzling stone-baked pizza with pepperoni, sliced onions, fresh chillies, and fiery jalapeños.',
    dietary: [],
    emoji: '🌶️',
    isPopular: true
  },
  {
    id: 'pizza-peri-peri-chicken',
    name: 'Peri Peri Chicken Pizza',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 18.50,
    description: 'Perfectely spiced peri peri chicken pieces topped with red onions and sweet bell peppers.',
    dietary: ['Halal Friendly'],
    emoji: '🍗',
    isPopular: true
  },
  {
    id: 'pizza-chicken-tikka',
    name: 'Chicken Tikka',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 18.50,
    description: 'Indo-Italian pizza with classic tandoori chicken tikka, red onion, fresh mint, and coriander.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍕',
    isPopular: true
  },
  {
    id: 'pizza-chicken-chilli-coriander',
    name: 'Chicken Chilli Coriander',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 18.50,
    description: 'Indo-Italian pizza with chicken marinated in fresh chillies, turmeric, and coriander.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🌿'
  },
  {
    id: 'pizza-lamb-keema-calzone',
    name: 'Lamb Keema Calzone or Pizza',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 19.50,
    description: 'Half-moon folded or open pizza filled/topped with Indian-spiced lamb mince, green peas, and mozzarella.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🥟',
    isPopular: true
  },
  {
    id: 'pizza-four-season-meat',
    name: 'Four Season Non-Veg',
    category: 'pizza',
    subCategory: 'Non-Vegetarian',
    price: 18.50,
    description: 'Classic margherita with a choice of any four toppings. (Extra veg: £2.25 | Extra non-veg: £2.95).',
    dietary: ['Halal Friendly'],
    emoji: '🍕'
  },

  // ==========================================
  // 6. Pasta
  // ==========================================
  // Vegetarian Pasta
  {
    id: 'pasta-spaghetti-napoletana',
    name: 'Spaghetti Napoletana',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 13.00,
    description: 'Spaghetti pasta tossed in classic Italian slow-simmered plum tomato and herb sauce.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🍝'
  },
  {
    id: 'pasta-penne-arrabiata',
    name: 'Penne Arrabiata',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 14.00,
    description: 'Penne pasta tossed in spicy tomato & fresh sweet basil sauce with cracked chilli.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🌶️',
    isPopular: true
  },
  {
    id: 'pasta-linguini-saffron-alfredo',
    name: 'Linguini Saffron Alfredo',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 15.00,
    description: 'Pasta tossed in spicy saffron-flavoured alfredo sauce with sweetcorn, peppers, asparagus, spinach, and cherry tomatoes.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🍝',
    isPopular: true
  },
  {
    id: 'pasta-fettuccine-mushroom-broccoli',
    name: 'Fettuccine Alfredo Mushroom & Broccoli',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 16.00,
    description: 'Pasta tossed in a creamy alfredo sauce with roasted woodland mushrooms and broccoli florets.',
    dietary: ['Vegetarian'],
    emoji: '🥦'
  },
  {
    id: 'pasta-penne-chilli-alfredo',
    name: 'Penne Chilli Alfredo',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 16.00,
    description: 'Pasta tossed in spicy alfredo sauce with chillies, asparagus, mushrooms, sweetcorn, and chilli flakes.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🔥'
  },
  {
    id: 'pasta-spaghetti-pesto',
    name: 'Spaghetti Pesto',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 16.00,
    description: 'Pasta tossed in extra virgin olive oil, garlic, chilli flakes, and fragrant basil pesto.',
    dietary: ['Vegetarian'],
    emoji: '🌿'
  },
  {
    id: 'pasta-fettuccine-zenzero',
    name: 'Fettuccine Zenzero',
    category: 'pasta',
    subCategory: 'Vegetarian',
    price: 18.00,
    description: 'House special with spicy tomato sauce, spinach, asparagus, broccoli, pine nuts, a touch of cream, and feta crumble.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '⭐',
    isPopular: true
  },

  // Non-Vegetarian Pasta
  {
    id: 'pasta-spaghetti-pesto-chicken',
    name: 'Spaghetti Pesto with Chicken',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 18.00,
    description: 'Pasta tossed in olive oil, garlic, chilli flakes, basil pesto, and seasoned grilled chicken.',
    dietary: ['Halal Friendly'],
    emoji: '🍗'
  },
  {
    id: 'pasta-linguini-chicken-spinach',
    name: 'Linguini Chicken & Spinach',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 18.00,
    description: 'Pasta tossed in butter, white wine, lemon, pine nuts, spinach, mushrooms, cherry tomatoes, and grilled chicken slices.',
    dietary: ['Halal Friendly'],
    emoji: '🍝',
    isPopular: true
  },
  {
    id: 'pasta-fettuccine-fra-diablo',
    name: 'Fettuccine Fra Diablo',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 19.00,
    description: 'House special with succulent prawns, spicy tomato sauce, spinach, asparagus, pine nuts, a touch of cream, and feta crumble.',
    dietary: ['Pescetarian', 'Indo-Italian'],
    emoji: '🍤',
    isPopular: true
  },
  {
    id: 'pasta-spaghetti-lamb-bolognese',
    name: 'Spaghetti Lamb Bolognese',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 19.00,
    description: 'Pasta tossed in slow-braised seasoned lamb mince with aromatic herbs and tomato ragu.',
    dietary: ['Halal Friendly'],
    emoji: '🍝'
  },
  {
    id: 'pasta-linguini-lamb-keema',
    name: 'Linguini Lamb Keema Alfredo',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 19.00,
    description: 'Indian-spiced lamb mince tossed in creamy alfredo sauce with a touch of chillies.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍛',
    isPopular: true
  },
  {
    id: 'pasta-penne-prawn-saffron',
    name: 'Penne Prawn Saffron Alfredo',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 19.00,
    description: 'Pasta tossed in spicy alfredo sauce with chillies, asparagus, mushrooms, sweetcorn, chilli flakes, and sweet prawns.',
    dietary: ['Pescetarian', 'Indo-Italian'],
    emoji: '🍤'
  },
  {
    id: 'pasta-linguini-seafood-medley',
    name: 'Linguini Seafood Medley',
    category: 'pasta',
    subCategory: 'Non-Vegetarian',
    price: 20.00,
    description: 'Pasta tossed in mixed seafood, roasted mushrooms, chillies, cherry tomatoes, and a splash of vodka.',
    dietary: ['Pescetarian'],
    emoji: '🦞',
    isPopular: true
  },

  // ==========================================
  // 7. Burgers
  // ==========================================
  {
    id: 'burger-vegan-greens',
    name: 'Vegan Greens Burger',
    category: 'burgers',
    subCategory: 'Burgers & Fries',
    price: 16.00,
    description: 'Vegetable pea patty with vegan garlic mayo, guacamole, lettuce, and tomato in a toasted brioche bun. Served with skin-on fries (upgrade to curly fries +£1.00).',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🍔'
  },
  {
    id: 'burger-chicken-tikka',
    name: 'Chicken Tikka Burger',
    category: 'burgers',
    subCategory: 'Burgers & Fries',
    price: 18.00,
    description: 'Grilled chicken tikka breast, lettuce, tomato, grilled onion, and homemade mint sauce in a toasted brioche bun. Served with skin-on fries (upgrade to curly fries +£1.00).',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍔',
    isPopular: true
  },
  {
    id: 'burger-the-birdie',
    name: 'The Birdie',
    category: 'burgers',
    subCategory: 'Burgers & Fries',
    price: 18.00,
    description: 'Deep-fried crispy chicken with cheddar cheese, lettuce, gherkin, pickled onion, garlic mayo, and sriracha sauce in a toasted brioche bun. Served with skin-on fries.',
    dietary: ['Halal Friendly'],
    emoji: '🍔',
    isPopular: true
  },
  {
    id: 'burger-paneer-tikka',
    name: 'Paneer Tikka Burger',
    category: 'burgers',
    subCategory: 'Burgers & Fries',
    price: 18.00,
    description: 'Grilled paneer marinated in tikka spices, lettuce, tomato, grilled onion, and homemade mint sauce in a toasted brioche bun. Served with skin-on fries.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🧀',
    isPopular: true
  },
  {
    id: 'burger-lamb-keema',
    name: 'Lamb Keema Burger',
    category: 'burgers',
    subCategory: 'Burgers & Fries',
    price: 19.00,
    description: 'Juicy spiced lamb keema patty with cheddar cheese, lettuce, tomato, grilled onion, and homemade mint sauce in a toasted brioche bun. (Add extra lamb patty: £3.00). Served with skin-on fries.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍔',
    isPopular: true
  },

  // ==========================================
  // 8. Main Courses
  // ==========================================
  // Vegetarian Mains
  {
    id: 'main-spicy-veg-risotto',
    name: 'Spicy Vegetable Risotto',
    category: 'mains',
    subCategory: 'Vegetarian',
    price: 16.00,
    description: 'Arborio rice slowly cooked with tomato sauce, broccoli, artichokes, green peas, and chillies.',
    dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
    emoji: '🍚'
  },
  {
    id: 'main-masala-risotto',
    name: 'Masala Risotto',
    category: 'mains',
    subCategory: 'Vegetarian',
    price: 16.00,
    description: 'Indo-Italian risotto with mixed peppers and sweetcorn marinated in fresh chillies, coriander, and turmeric.',
    dietary: ['Vegetarian', 'Indo-Italian', 'Gluten-Free'],
    emoji: '🍛',
    isPopular: true
  },
  {
    id: 'main-veg-cannelloni',
    name: 'Veg Cannelloni',
    category: 'mains',
    subCategory: 'Vegetarian',
    price: 16.00,
    description: 'Pasta filled with spinach & ricotta, baked with tomato sauce, coriander pesto, and cheese sauce.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🧀'
  },
  {
    id: 'main-veg-lasagne',
    name: 'Vegetable Lasagne',
    category: 'mains',
    subCategory: 'Vegetarian',
    price: 16.50,
    description: 'Rustic Italian lasagne packed with courgettes, artichokes, pimientos, and pumpkin, layered with tomato sauce, alfredo sauce, and cheese.',
    dietary: ['Vegetarian'],
    emoji: '🥘',
    isPopular: true
  },

  // Non-Vegetarian Mains
  {
    id: 'main-chicken-milanese',
    name: 'Chicken Milanese',
    category: 'mains',
    subCategory: 'Non-Vegetarian',
    price: 22.00,
    description: 'Spiced marinated grilled chicken breast resting on a bed of fettuccine alfredo, topped with a pepper and caper relish.',
    dietary: ['Halal Friendly', 'Indo-Italian'],
    emoji: '🍗',
    isPopular: true
  },
  {
    id: 'main-spiced-chicken-veg',
    name: 'Spiced Chicken with Mix Vegetables',
    category: 'mains',
    subCategory: 'Non-Vegetarian',
    price: 22.00,
    description: 'Grilled spiced marinated chicken breast served with tossed exotic vegetables.',
    dietary: ['Halal Friendly'],
    emoji: '🥗'
  },
  {
    id: 'main-grilled-rack-lamb',
    name: 'Grilled Rack of Lamb',
    category: 'mains',
    subCategory: 'Non-Vegetarian',
    price: 28.00,
    description: 'Succulent rack of lamb cooked on the grill, served with sautéed potatoes and tossed garden vegetables.',
    dietary: ['Halal Friendly'],
    emoji: '🥩',
    isPopular: true
  },
  {
    id: 'main-lamb-lasagne',
    name: 'Lamb Lasagne',
    category: 'mains',
    subCategory: 'Non-Vegetarian',
    price: 20.00,
    description: 'Seasoned lamb mince layered with tender pasta sheets and slowly baked in the oven with rich tomato and cheese sauce.',
    dietary: ['Halal Friendly'],
    emoji: '🥘',
    isPopular: true
  },
  {
    id: 'main-pan-fried-tilapia',
    name: 'Pan Fried Tilapia',
    category: 'mains',
    subCategory: 'Non-Vegetarian',
    price: 22.50,
    description: 'Served on a bed of sautéed potatoes and mixed tossed vegetables, topped with velvety caper cream sauce.',
    dietary: ['Pescetarian'],
    emoji: '🐟'
  },

  // ==========================================
  // 9. Salads
  // ==========================================
  {
    id: 'salad-veg-caesar',
    name: 'Veg Caesar Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 11.00,
    description: 'Crunchy lettuce topped with parmesan cheese, crunchy croutons, black olives, and special Caesar dressing.',
    dietary: ['Vegetarian'],
    emoji: '🥗'
  },
  {
    id: 'salad-mediterranean',
    name: 'Mediterranean Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 11.00,
    description: 'Fresh crisp salad with cucumber, bell peppers, red onions, and kalamata olives, topped with feta crumbles.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    emoji: '🥗'
  },
  {
    id: 'salad-the-green',
    name: 'The Green',
    category: 'salads',
    subCategory: 'Salads',
    price: 12.00,
    description: 'Lettuce, sweetcorn, onions, peppers, and cucumber mixed in a rich lemon dressing, topped with crispy chickpeas, feta, and drizzled with mint sauce.',
    dietary: ['Vegetarian', 'Indo-Italian'],
    emoji: '🥑',
    isPopular: true
  },
  {
    id: 'salad-chicken-caesar',
    name: 'Chicken Caesar Salad',
    category: 'salads',
    subCategory: 'Salads',
    price: 15.00,
    description: 'Crunchy lettuce topped with parmesan cheese, seasoned croutons, tender grilled chicken breast, and special Caesar dressing.',
    dietary: ['Halal Friendly'],
    emoji: '🥗',
    isPopular: true
  },

  // ==========================================
  // 10. Sides
  // ==========================================
  {
    id: 'side-skin-on-fries',
    name: 'Skin on Fries',
    category: 'sides',
    subCategory: 'Sides',
    price: 5.95,
    description: 'Crisp golden skin-on potato fries seasoned with sea salt.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🍟'
  },
  {
    id: 'side-curly-fries',
    name: 'Curly Fries',
    category: 'sides',
    subCategory: 'Sides',
    price: 6.95,
    description: 'Seasoned spiral curly fries fried to crispy perfection.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🍟'
  },
  {
    id: 'side-cajun-wedges',
    name: 'Cajun Potato Wedges',
    category: 'sides',
    subCategory: 'Sides',
    price: 6.50,
    description: 'Fluffy potato wedges coated in smoky Cajun spices.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥔'
  },
  {
    id: 'side-garlic-broccoli',
    name: 'Garlic Broccoli',
    category: 'sides',
    subCategory: 'Sides',
    price: 6.50,
    description: 'Tender steamed broccoli sautéed in aromatic garlic butter and herbs.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    emoji: '🥦'
  },
  {
    id: 'side-picante-fries',
    name: 'Picante Fries',
    category: 'sides',
    subCategory: 'Sides',
    price: 7.50,
    description: 'Crispy fries tossed in our signature spicy picante chilli garlic seasoning.',
    dietary: ['Vegetarian', 'Vegan', 'Indo-Italian'],
    emoji: '🌶️',
    isPopular: true
  },
  {
    id: 'side-tater-tots',
    name: 'Tater Tots',
    category: 'sides',
    subCategory: 'Sides',
    price: 6.95,
    description: 'Golden, crispy grated potato bite-sized tots.',
    dietary: ['Vegetarian', 'Vegan'],
    emoji: '🥔'
  },
  {
    id: 'side-sauteed-potatoes',
    name: 'Sautéed Potatoes',
    category: 'sides',
    subCategory: 'Sides',
    price: 7.95,
    description: 'Pan-sautéed baby herb potatoes with rosemary, garlic, and sea salt.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    emoji: '🥔'
  },
  {
    id: 'side-mac-cheese-bites',
    name: 'Mac & Cheese Bites',
    category: 'sides',
    subCategory: 'Sides',
    price: 7.95,
    description: 'Golden breaded bites filled with creamy mac & cheese, served with garlic dip.',
    dietary: ['Vegetarian'],
    emoji: '🧀'
  },

  // ==========================================
  // 11. Kids Meals (£15.00)
  // ==========================================
  {
    id: 'kids-meal-deal',
    name: 'Kids Complete Meal Deal',
    category: 'kids',
    subCategory: 'Kids Meals',
    price: 15.00,
    description: 'Up to 12 years old. Includes Choice of 1 Main: Margherita Pizza (2 toppings), Chicken Nuggets (with chips), Fish Goujons (with chips), Lamb Bolognese, Pasta in Tomato Sauce, Pasta with Chicken in Cream Sauce, Pasta in Cream Sauce, or Vegetable Nuggets with Fries. Includes Soft Drink (Draught Coke, Coke Zero, Lemonade or Juices) and Dessert (Chocolate or Vanilla Ice Cream).',
    dietary: ['Halal Friendly Available', 'Vegetarian Available'],
    emoji: '🎈',
    isPopular: true
  },

  // ==========================================
  // 12. Beers & Drinks (Anthem Sports Bar)
  // ==========================================
  {
    id: 'drink-madri',
    name: 'Madrí Excepcional Draught Pint',
    category: 'drinks',
    subCategory: 'Draught Beer',
    price: 6.20,
    description: 'Smooth, full-flavoured modern European crisp golden lager on draught (4.6% ABV).',
    isPopular: true,
    emoji: '🍺'
  },
  {
    id: 'drink-peroni',
    name: 'Peroni Nastro Azzurro Draught Pint',
    category: 'drinks',
    subCategory: 'Draught Beer',
    price: 6.50,
    description: 'Crisp, refreshing premium Italian draught lager with a clean citrus finish (5.0% ABV).',
    emoji: '🍺'
  },
  {
    id: 'drink-guinness',
    name: 'Guinness Draught Pint',
    category: 'drinks',
    subCategory: 'Draught Beer',
    price: 6.50,
    description: 'Iconic Dublin stout with rich roasted barley flavours and a velvety creamy head on draught (4.2% ABV).',
    isPopular: true,
    emoji: '🍺'
  },
  {
    id: 'drink-ipa',
    name: 'Beavertown Neck Oil Session IPA Pint',
    category: 'drinks',
    subCategory: 'Draught Beer',
    price: 6.50,
    description: 'Light, crisp, punchy session IPA bursting with tropical and juicy citrus notes on draught (4.3% ABV).',
    isPopular: true,
    emoji: '🍺'
  },
  {
    id: 'drink-corona-bottle',
    name: 'Corona Extra (330ml Bottle)',
    category: 'drinks',
    subCategory: 'Bottled Beer',
    price: 5.20,
    description: 'Crisp Mexican pale lager served ice-cold with a wedge of fresh lime (4.5% ABV).',
    emoji: '🍾'
  },
  {
    id: 'drink-desperados-bottle',
    name: 'Desperados Tequila Flavoured Beer',
    category: 'drinks',
    subCategory: 'Bottled Beer',
    price: 5.50,
    description: 'Distinctive tequila-flavoured beer with a punchy kick and citrus zest (5.9% ABV).',
    emoji: '🍾'
  },
  {
    id: 'drink-cider-bottle',
    name: 'Rekorderlig Strawberry & Lime Cider',
    category: 'drinks',
    subCategory: 'Bottled Cider',
    price: 6.20,
    description: 'Swedish pear cider blended with wild strawberries and a splash of lime (500ml, 4.0% ABV).',
    emoji: '🍎'
  },
  {
    id: 'drink-draught-soft',
    name: 'Draught Soft Drinks (Pint)',
    category: 'drinks',
    subCategory: 'Soft Drinks',
    price: 3.80,
    description: 'Ice-cold pint of Coca-Cola Original, Diet Coke, Coke Zero, Sprite, or Fanta Orange.',
    emoji: '🥤'
  },
  {
    id: 'drink-juices',
    name: 'Chilled Fruit Juices',
    category: 'drinks',
    subCategory: 'Soft Drinks',
    price: 3.50,
    description: 'Choice of 100% pure Orange, Cloudy Apple, Pineapple, or Cranberry juice.',
    emoji: '🧃'
  },

  // ==========================================
  // 13. Deals & Combos
  // ==========================================
  {
    id: 'deal-drink-and-range',
    name: 'Drink & Driving Range Offer (£40)',
    category: 'deals',
    subCategory: 'Combos & Specials',
    price: 40.00,
    description: '1 Hour of driving range bay hire for 2 people with 100 balls to share, plus 1 stone-baked pizza with 2 toppings and 2 pints of beer or soft drink (£5 for each additional player).',
    dealHighlight: '1 Hour Bay · 100 Balls · 1 Stone-Baked Pizza · 2 Pints · £40 for 2',
    isPopular: true,
    emoji: '🏌️‍♂️'
  },
  {
    id: 'deal-pizza-and-golf',
    name: 'Famous "Pizza & Golf" Deal (£17.50)',
    category: 'deals',
    subCategory: 'Combos & Specials',
    price: 17.50,
    description: '100 Range Balls + Any 12" Stone-Baked Pizza with 2 toppings of your choice from Blue Zenzer.',
    dealHighlight: '100 Balls + Any 12" Stone-Baked Pizza',
    isPopular: true,
    emoji: '🍕'
  },
  {
    id: 'deal-darts-and-pizza',
    name: 'Gran Darts & Stone-Baked Pizza Social (£24pp)',
    category: 'deals',
    subCategory: 'Combos & Specials',
    price: 24.00,
    description: '90 Minutes of interactive electronic Gran Darts oche hire, 2 Stone-Baked Pizzas to share, Loaded Stadium Nachos and 2 Draft Pints or Drinks per person (Groups 4-8).',
    dealHighlight: 'Perfect team night out or birthday bash',
    emoji: '🎯'
  },
  {
    id: 'deal-party-bay-platter',
    name: 'The Mega Bay Feast Platter (£65)',
    category: 'deals',
    subCategory: 'Combos & Specials',
    price: 65.00,
    description: 'Feeds 4 to 6 people! Includes: 2x 12" Stone-Baked Pizzas, 16x Jumbo Buffalo & BBQ Wings, 1x Giant Loaded Stadium Nachos, and a bucket of Truffle Fries delivered to your bay.',
    dealHighlight: 'Feeds 4-6 golfers right at your driving bay',
    portionSize: 'Feeds 4-6 People',
    emoji: '🔥'
  }
];

const filePath = '/src/siteData.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Replace KITCHEN_MENU in siteData.ts
const startIndex = content.indexOf('export const KITCHEN_MENU: MenuItem[] = [');
const endIndex = content.indexOf('export interface DartsGameMode');

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find markers', { startIndex, endIndex });
  process.exit(1);
}

const replacement = `export const KITCHEN_MENU: MenuItem[] = ${JSON.stringify(menuItems, null, 2)};\n\n`;
const newContent = content.slice(0, startIndex) + replacement + content.slice(endIndex);

fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully updated siteData.ts with authentic menu!');
