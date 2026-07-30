import { MenuItem, Chef, Testimonial, GalleryItem, BlogPost } from './types';

const localImage = (file: string) => new URL(`../assets/images/${file}`, import.meta.url).href;

export const HERO_PAGE = {
  backgroundImage: localImage('lpo.jpg'),
  backgroundAlt: 'Kingstone Hero Background',
};

export const HERO_RIGHT_IMAGE = localImage('herl.png');

export const ABOUT_PAGE = {
  images: {
    primary: localImage('about 2.jpg'),
    secondary: localImage('about page.jpg'),
    tertiary: localImage('kings authenity taste.png'),
  },
  yearsOfPride: '15+',
  values: [
    {
      title: 'Our Mission',
      desc: 'To share the luxurious depth of Kenyan culinary heritage with the world, serving sustainably-sourced organic delicacies plated with uncompromising professional excellence.',
      icon: 'Target',
      bg: 'bg-gold-500/10 text-gold-600',
    },
    {
      title: 'Our Vision',
      desc: 'To be celebrated as Africa’s premier destination for authentic modern gastronomy, bridging traditional ancestral cooking and world-class fine-dining values.',
      icon: 'Eye',
      bg: 'bg-forest-700/10 text-forest-700',
    }
  ],
  pillars: [
    {
      title: 'Locally Sourced Produce',
      description: 'We believe in full environmental stewardship and regional support. 100% of our vegetables and grain outputs are bought at ethical fair-trade price points from smallholder farmers in Limuru, Nakuru, and Machakos.',
      icon: 'Sprout',
    },
    {
      title: 'Ancestral Culinary Heritage',
      description: 'Our recipes aren’t invented in modern laboratories; they are inherited from mothers and grandmothers across Kenya, calibrated for the modern palate without losing their genuine, smoky essence.',
      icon: 'Flame',
    },
    {
      title: 'Uncompromised Safety & Hospitality',
      description: 'We adhere to clinical grade sanitation standards while preserving the generous, relaxed, open-door hospitality (Karibu) that defines traditional Kenyan family gatherings.',
      icon: 'ShieldCheck',
    }
  ]
};

export const KINGSTONE_DIFFERENCE = {
  image: localImage('kings authenity taste.png'),
  alt: 'Kingstone authentic culinary signature',
};

export const BUILDER_IMAGES = {
  ugali: localImage('ugali.jpg'),
  waliWaNazi: localImage('wali wa nazi.jpg'),
  pilau: localImage('pilau.jpg'),
  chapati: localImage('chapati.jpg'),
  mukimo: localImage('mukimo.jpg'),
  viaziKarai: localImage('viazi karai.jpg'),
  stew: localImage('stew.jpg'),
  swahiliChicken: localImage('swahiil chiken.jpg'),
  wetGoat: localImage('wet goat.jpg'),
  friedNilePerch: localImage('fried nile perch.jpg'),
  porkChoma: localImage('pork choma.jpg'),
  sukumaWiki: localImage('skuma wiki.jpg'),
  managu: localImage('managu.jpg'),
  mrenda: localImage('mrenda.jpg'),
  matoke: localImage('matoke.jpg'),
  fruitSalad: localImage('fruit salad.jpg'),
  boiledEggs: localImage('boiled eggs.jpg'),
  classicMandazi: localImage('classic mandazi.jpg'),
  chunkyMasala: localImage('chunky masala.jpg'),
  freshMangoJuice: localImage('fresh mango juice.jpg'),
  chai: localImage('chai.jpg'),
  coffee: localImage('cofee.jpg'),
  mineralWater: localImage('mineral water.jpg'),
  soda: localImage('soda.jpg'),
};

export const GALLERY_IMAGES = {
  nyamaChoma: localImage('goat ribs.jpg'),
  friedTilapia: localImage('fried nile perch.jpg'),
  mangoJuice: localImage('fresh mango juice.jpg'),
  luxuriousInterior: localImage('about page.jpg'),
  alfrescoTerrace: localImage('kings authenity taste.png'),
  privateEvent: localImage('grilled beaf.jpg'),
  patrons: localImage('david kiprop.jpg'),
};

export const VISUAL_INDULGENCE_GALLERY = [
  {
    image: localImage('goat ribs.jpg'),
    titleEn: 'Acacia Grilled Meats',
    titleSw: 'Nyama Choma za Acacia',
    alt: 'Acacia Grilled Meats',
  },
  {
    image: localImage('fried nile perch.jpg'),
    titleEn: 'Victoria Lake Tilapia',
    titleSw: 'Tilapia wa Ziwa Victoria',
    alt: 'Victoria Lake Tilapia',
  },
  {
    image: localImage('about 2.jpg'),
    titleEn: 'Luxurious Interior Lounge',
    titleSw: 'Sebule ya Kifahari ya Ndani',
    alt: 'Luxurious Interior Lounge',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // --- BREAKFAST ---
  {
    id: 'b1',
    name: 'Classic Mandazi',
    description: 'Golden-brown, fluffy Kenyan-style cardamom-infused doughnuts, served warm.',
    price: 50,
    category: 'Breakfast',
    rating: 4.8,
    image: localImage('classic mandazi.jpg'),
    isSpecial: true
  },
  {
    id: 'b2',
    name: 'Soft Layered Chapati',
    description: 'Multi-layered, soft, and flaky pan-fried flatbread, a classic Kenyan staple.',
    price: 70,
    category: 'Breakfast',
    rating: 4.9,
    image: localImage('chapati.jpg')
  },
  {
    id: 'b3',
    name: 'Golden Pancakes',
    description: 'Three fluffy, home-style sweet pancakes served with organic honey or maple syrup.',
    price: 200,
    category: 'Breakfast',
    rating: 4.5,
    image: localImage('pan cakes.jpg')
  },
  {
    id: 'b4',
    name: 'Kingstone Spanish Omelette',
    description: 'Fluffy three-egg omelette stuffed with fresh onions, bell peppers, tomatoes, and herbs.',
    price: 180,
    category: 'Breakfast',
    rating: 4.7,
    image: localImage('omolete.jpg')
  },
  {
    id: 'b5',
    name: 'Boiled Eggs with Kachumbari',
    description: 'Two organic boiled eggs topped with fresh spicy tomato and onion salsa.',
    price: 100,
    category: 'Breakfast',
    rating: 4.6,
    image: localImage('boiled eggs.jpg')
  },
  {
    id: 'b6',
    name: 'Farmers Sausages (Pair)',
    description: 'Two premium grilled beef sausages, bursting with local spice and flavor.',
    price: 150,
    category: 'Breakfast',
    rating: 4.6,
    image: localImage('sausage.jpg')
  },
  {
    id: 'b7',
    name: 'Kenyan Mixed Tea (Chai)',
    description: 'Authentic spiced milk tea brewed with locally sourced tea leaves from Kericho and fresh milk.',
    price: 100,
    category: 'Breakfast',
    rating: 4.9,
    image: localImage('chai.jpg'),
    isSpecial: true
  },
  {
    id: 'b8',
    name: 'House Coffee',
    description: 'Rich, aromatic black or white coffee made from premium Kenyan Arabica beans.',
    price: 180,
    category: 'Breakfast',
    rating: 4.7,
    image: localImage('cofee.jpg')
  },
  {
    id: 'b9',
    name: 'Nutritious Millet Porridge',
    description: 'Traditional sour or sweet millet porridge, highly nutritious and comforting.',
    price: 150,
    category: 'Breakfast',
    rating: 4.8,
    image: localImage('porridge.jpg')
  },
  {
    id: 'b10',
    name: 'Classic Ugali Breakfast',
    description: 'Freshly cooked Kenyan ugali served with sautéed sukuma wiki and a light tomato gravy.',
    price: 120,
    category: 'Breakfast',
    rating: 4.8,
    image: localImage('ugali s.jpg')
  },

  // --- TRADITIONAL MEALS ---
  {
    id: 't1',
    name: 'White Cornmeal Ugali',
    description: 'Classic, freshly cooked Kenyan white cornmeal block, smooth and satisfying.',
    price: 120,
    category: 'Traditional Meals',
    rating: 4.9,
    image: localImage('ugali.jpg')
  },
  {
    id: 't2',
    name: 'Sukuma Wiki (Collard Greens)',
    description: 'Fresh collard greens sautéed with onions, tomatoes, and light spices.',
    price: 120,
    category: 'Traditional Meals',
    rating: 4.8,
    image: localImage('skuma wiki.jpg')
  },
  {
    id: 't3',
    name: 'Traditional Managu',
    description: 'African nightshade greens cooked with cream for a rich bitter-sweet taste.',
    price: 180,
    category: 'Traditional Meals',
    rating: 4.9,
    image: localImage('managu.jpg')
  },
  {
    id: 't4',
    name: 'Sautéed Terere (Amaranth)',
    description: 'Delicious traditional amaranth greens sautéed with garlic and onions.',
    price: 160,
    category: 'Traditional Meals',
    rating: 4.7,
    image: localImage('terere.jpg')
  },
  {
    id: 't5',
    name: 'Mrenda (Jute Mallow)',
    description: 'Traditional Western Kenyan slippery jute mallow greens simmered to perfection.',
    price: 180,
    category: 'Traditional Meals',
    rating: 4.6,
    image: localImage('mrenda.jpg')
  },
  {
    id: 't6',
    name: 'Hearty Mukimo',
    description: 'Mashed potatoes blended with peas, corn, and greens for a comforting Kenyan classic.',
    price: 250,
    category: 'Traditional Meals',
    rating: 4.8,
    image: localImage('mukimo.jpg')
  },
  {
    id: 't7',
    name: 'Classic Githeri',
    description: 'A nutritious slow-boiled mix of maize and beans sautéed with onions and tomatoes.',
    price: 200,
    category: 'Traditional Meals',
    rating: 4.5,
    image: localImage('githeri.jpg')
  },
  {
    id: 't8',
    name: 'Savory Irio',
    description: 'Potato mash blended with peas and corn, served with rich herbs and spices.',
    price: 220,
    category: 'Traditional Meals',
    rating: 4.7,
    image: localImage('irio.jpg')
  },
  {
    id: 't9',
    name: 'Authentic Swahili Beef Pilau',
    description: 'Fragrant spiced rice cooked with tender beef, potatoes, cardamom, cloves, and cumin.',
    price: 450,
    category: 'Traditional Meals',
    rating: 4.9,
    image: localImage('pilau.jpg'),
    isSpecial: true
  },
  {
    id: 't10',
    name: 'Coastal Swahili Chicken Biryani',
    description: 'Layered basmati rice cooked with richly spiced chicken curry gravy.',
    price: 550,
    category: 'Traditional Meals',
    rating: 4.9,
    image: localImage('chick.jpg'),
    isSpecial: true
  },
  {
    id: 't11',
    name: 'Green Bananas Matoke Stew',
    description: 'Raw green bananas simmered in rich beef-tomato broth with coriander and spices.',
    price: 320,
    category: 'Traditional Meals',
    rating: 4.6,
    image: localImage('matoke.jpg')
  },
  {
    id: 't12',
    name: 'Wali wa Nazi (Coconut Rice)',
    description: 'Fragrant coconut rice cooked with coconut milk, served with a citrus-fresh garnish.',
    price: 250,
    category: 'Traditional Meals',
    rating: 4.8,
    image: localImage('wali wa nazi.jpg')
  },

  // --- NYAMA CHOMA (GRILLED FOODS) ---
  {
    id: 'g1',
    name: 'Premium Nyama Choma (500g)',
    description: 'Slow-charcoal-grilled premium beef short ribs, sliced and served with salt and kachumbari.',
    price: 850,
    category: 'Nyama Choma',
    rating: 4.9,
    image: localImage('grilled beaf.jpg'),
    isSpecial: true
  },
  {
    id: 'g2',
    name: 'Mbuzi Choma (Goat Ribs 500g)',
    description: 'Juicy marinated goat ribs grilled over hot charcoal and deeply seasoned.',
    price: 950,
    category: 'Nyama Choma',
    rating: 4.9,
    image: localImage('goat ribs.jpg')
  },
  {
    id: 'g3',
    name: 'Kuku Choma (Half Chicken)',
    description: 'Charcoal-grilled free-range half chicken marinated in local herbs and garlic.',
    price: 800,
    category: 'Nyama Choma',
    rating: 4.8,
    image: localImage('kuku  choma.jpg')
  },
  {
    id: 'g4',
    name: 'Pork Choma (500g)',
    description: 'Flame-grilled pork belly cubes tossed in a savory sweet glaze.',
    price: 900,
    category: 'Nyama Choma',
    rating: 4.7,
    image: localImage('pork choma.jpg')
  },
  {
    id: 'g5',
    name: 'Grilled Beef Ribeye Steak',
    description: 'Grass-fed beef ribeye steak grilled to order and served with mushroom gravy.',
    price: 1100,
    category: 'Nyama Choma',
    rating: 4.8,
    image: localImage('grilled beaf.jpg')
  },
  {
    id: 'g6',
    name: 'Honey Glazed Goat Ribs',
    description: 'Charred goat ribs basted with sweet wild honey and local herb infusion.',
    price: 1050,
    category: 'Nyama Choma',
    rating: 4.8,
    image: localImage('wet goat.jpg'),
    isSpecial: true
  },

  // --- FISH ---
  {
    id: 'f1',
    name: 'Whole Fried Tilapia',
    description: 'Whole fresh tilapia fried to crispy perfection, served with lemon and sauce.',
    price: 420,
    category: 'Fish',
    rating: 4.7,
    image: localImage('fried nile perch.jpg')
  },
  {
    id: 'f2',
    name: 'Nile Perch Fillet',
    description: 'Lake Victoria perch fillet grilled lightly and served with garlic butter sauce.',
    price: 1150,
    category: 'Fish',
    rating: 4.7,
    image: localImage('samaki.jpg')
  },
  {
    id: 'f3',
    name: 'Samaki wa Kupaka (Coastal Fish)',
    description: 'Pan-seared fish in coconut milk and spices, finished with coriander and lime.',
    price: 850,
    category: 'Fish',
    rating: 4.8,
    image: localImage('tilapia.jpg')
  },
  {
    id: 'f4',
    name: 'Crispy Fish Fingers',
    description: 'Golden-breaded fish strips served with tartar sauce and fries.',
    price: 650,
    category: 'Fish',
    rating: 4.6,
    image: localImage('cripsy fish.jpg')
  },

  // --- CHICKEN ---
  {
    id: 'c1',
    name: 'Deep Fried Southern Chicken (Quarter)',
    description: 'Crispy southern-style chicken quarter seasoned with rosemary, thyme, and garlic butter.',
    price: 550,
    category: 'Chicken',
    rating: 4.7,
    image: localImage('kuku  choma.jpg')
  },
  {
    id: 'c2',
    name: 'Grilled Herb Chicken',
    description: 'Juicy chicken marinated in fresh herbs and grilled until tender.',
    price: 620,
    category: 'Chicken',
    rating: 4.8,
    image: localImage('stew.jpg')
  },
  {
    id: 'c3',
    name: 'Rich Swahili Chicken Curry',
    description: 'Boneless chicken stewed slowly in a fragrant coconut curry gravy.',
    price: 650,
    category: 'Chicken',
    rating: 4.8,
    image: localImage('swahiil chiken.jpg')
  },
  {
    id: 'c4',
    name: 'Homestyle Chicken Stew',
    description: 'Chicken stew cooked with carrots, potatoes, and fresh coriander in rich broth.',
    price: 600,
    category: 'Chicken',
    rating: 4.6,
    image: localImage('soup.jpg')
  },
  {
    id: 'c5',
    name: 'Wet Fry Kienyeji Chicken (Half)',
    description: 'Free-range wet-fried chicken cooked with onions, local spices, and traditional greens.',
    price: 950,
    category: 'Chicken',
    rating: 4.9,
    image: localImage('wet kienyeji.jpg'),
    isSpecial: true
  },

  // --- BEEF & GOAT ---
  {
    id: 'bg1',
    name: 'Kingstone Beef Stew',
    description: 'Tender beef chunks slow-stewed in rich sauce with capsicum and coriander.',
    price: 450,
    category: 'Beef',
    rating: 4.9,
    image: localImage('pork choma.jpg')
  },
  {
    id: 'bg2',
    name: 'Beef Wet Fry (Karanga)',
    description: 'Spicy beef wet fry served with onions, tomatoes, and fragrant local herbs.',
    price: 520,
    category: 'Beef',
    rating: 4.7,
    image: localImage('m veg.jpg')
  },
  {
    id: 'bg3',
    name: 'Goat Meat Wet Fry (Mbuzi Karanga)',
    description: 'Tender goat meat stir-fried with green onions, garlic, and chili.',
    price: 580,
    category: 'Goat',
    rating: 4.9,
    image: localImage('wet goat.jpg')
  },

  // --- SNACKS ---
  {
    id: 's1',
    name: 'Beef Samosas (Pair)',
    description: 'Two crispy golden triangles stuffed with seasoned minced beef and spices.',
    price: 150,
    category: 'Snacks',
    rating: 4.8,
    image: localImage('beef samosa.jpg')
  },
  {
    id: 's2',
    name: 'Spiced Potato Bhajia',
    description: 'Crispy gram flour-coated potato slices seasoned with turmeric and coriander.',
    price: 250,
    category: 'Snacks',
    rating: 4.7,
    image: localImage('matoke.jpg')
  },
  {
    id: 's3',
    name: 'Viazi Karai',
    description: 'Potatoes dipped in spiced gram flour batter and deep-fried until golden.',
    price: 200,
    category: 'Snacks',
    rating: 4.8,
    image: localImage('viazi karai.jpg')
  },
  {
    id: 's4',
    name: 'Mega Beef Kebab',
    description: 'Minced beef kebab rolled, breaded in egg wash, and deep-fried crisp.',
    price: 220,
    category: 'Snacks',
    rating: 4.7,
    image: localImage('kebab.jpg'),
    isSpecial: true
  },

  // --- FAST FOOD ---
  {
    id: 'ff1',
    name: 'Kingstone Deluxe Burger',
    description: 'Thick beef patty topped with cheddar, caramelized onions, lettuce and special sauce.',
    price: 650,
    category: 'Fast Food',
    rating: 4.8,
    image: localImage('beef roll.jpg')
  },
  {
    id: 'ff2',
    name: 'Nyama Choma Feast Pizza',
    description: 'Wood-fired pizza topped with Nyama Choma strips, kachumbari, mozzarella and hot oil.',
    price: 950,
    category: 'Fast Food',
    rating: 4.9,
    image: localImage('pizza.jpg')
  },
  {
    id: 'ff3',
    name: 'Chunky Masala Fries',
    description: 'Crispy fries tossed in spiced masala and served with garlic aioli.',
    price: 420,
    category: 'Fast Food',
    rating: 4.6,
    image: localImage('chunky masala.jpg')
  },
  {
    id: 'ff4',
    name: 'Beef Shawarma Roll',
    description: 'Grilled beef, salad, and sauce wrapped in warm flatbread.',
    price: 520,
    category: 'Fast Food',
    rating: 4.7,
    image: localImage('kebab.jpg')
  },

  // --- DESSERTS ---
  {
    id: 'd1',
    name: 'Fudge Chocolate Brownies',
    description: 'Warm, gooey double chocolate brownies topped with vanilla ice cream.',
    price: 380,
    category: 'Desserts',
    rating: 4.8,
    image: localImage('double scoop ice cream.jpg')
  },
  {
    id: 'd2',
    name: 'Premium Red Velvet Cake Slice',
    description: 'Moist red velvet cake with rich cream cheese frosting.',
    price: 400,
    category: 'Desserts',
    rating: 4.7,
    image: localImage('velvet cake.jpg')
  },
  {
    id: 'd3',
    name: 'Double Scoop Ice Cream',
    description: 'A choice of vanilla, chocolate, or strawberry ice cream scoops.',
    price: 300,
    category: 'Desserts',
    rating: 4.6,
    image: localImage('double scoop ice cream.jpg')
  },
  {
    id: 'd4',
    name: 'Kenyan Tropical Fruit Salad',
    description: 'Fresh mango, pineapple, papaya, and watermelon with a hint of lime.',
    price: 250,
    category: 'Desserts',
    rating: 4.8,
    image: localImage('fruit salad.jpg')
  },

  // --- DRINKS ---
  {
    id: 'dr1',
    name: 'Fresh Mango Juice',
    description: 'Cold-pressed mango juice with a bright tropical sweetness.',
    price: 250,
    category: 'Drinks',
    rating: 4.7,
    image: localImage('fresh mango juice.jpg')
  },
  {
    id: 'dr2',
    name: 'Passion Fruit Juice',
    description: 'Sweet and tangy passion fruit juice served ice cold.',
    price: 230,
    category: 'Drinks',
    rating: 4.7,
    image: localImage('passion.jpg')
  },
  {
    id: 'dr3',
    name: 'Freshly Squeezed Orange Juice',
    description: 'Pure orange juice squeezed from ripe local oranges.',
    price: 220,
    category: 'Drinks',
    rating: 4.8,
    image: localImage('orangee juice.jpg')
  },
  {
    id: 'dr4',
    name: 'Classic Lemonade',
    description: 'Fresh lemon juice, filtered water, and cane sugar served over ice.',
    price: 220,
    category: 'Drinks',
    rating: 4.6,
    image: localImage('lemonade.jpg')
  },
  {
    id: 'dr5',
    name: 'Thick Chocolate Milkshake',
    description: 'Creamy milkshake blended with Belgian dark cocoa and vanilla.',
    price: 350,
    category: 'Drinks',
    rating: 4.8,
    image: localImage('milk shake.jpg')
  },
  {
    id: 'dr6',
    name: 'Chilled Sodas (300ml)',
    description: 'Coca-Cola, Fanta, Sprite, or Krest served cold with a lemon slice.',
    price: 100,
    category: 'Drinks',
    rating: 4.5,
    image: localImage('chilled.jpg')
  },
  {
    id: 'dr7',
    name: 'Mineral Water (500ml)',
    description: 'Refreshing pure spring water served cold or at room temperature.',
    price: 80,
    category: 'Drinks',
    rating: 4.6,
    image: localImage('mineral water.jpg')
  },
  {
    id: 'dr8',
    name: 'Passion-Mint Mocktail',
    description: 'Fresh passion fruit, mint, lime, and sparkling tonic served chilled.',
    price: 350,
    category: 'Drinks',
    rating: 4.9,
    image: localImage('tail.jpg')
  },
  {
    id: 'dr9',
    name: 'Stoney Tangawizi',
    description: 'Classic Kenyan ginger soda served icy cold.',
    price: 120,
    category: 'Drinks',
    rating: 4.9,
    image: localImage('stoney.jpg'),
    isSpecial: true
  },
  {
    id: 'dr10',
    name: 'Coca-Cola Zero Sugar',
    description: 'Refreshing zero-sugar cola served chilled with ice.',
    price: 110,
    category: 'Drinks',
    rating: 4.7,
    image: localImage('zero sugar.jpg')
  },
  {
    id: 'dr11',
    name: 'Fanta Passion Fruit',
    description: 'Vibrant passion fruit flavored soda served cold.',
    price: 110,
    category: 'Drinks',
    rating: 4.8,
    image: localImage('fanta.jpg')
  },
  {
    id: 'dr12',
    name: 'Novida Pineapple',
    description: 'Crisp pineapple malt beverage served chilled.',
    price: 140,
    category: 'Drinks',
    rating: 4.8,
    image: localImage('novida.jpg')
  },
  {
    id: 'dr13',
    name: 'Krest Bitter Lemon',
    description: 'Zesty, fizzy lemon soda with a pleasant bitter finish.',
    price: 110,
    category: 'Drinks',
    rating: 4.6,
    image: localImage('soda.jpg')
  }
];

export const CHEFS: Chef[] = [
  {
    id: 'ch1',
    name: 'Chef Brian Mwangi',
    position: 'Executive Head Chef',
    experience: 15,
    specialty: 'Contemporary Kenyan Cuisine & Meat Grills',
    bio: 'Chef Brian leads the Kingstone kitchen with refined smoke techniques and locally sourced ingredients.',
    image: localImage('mwangi.jpg')
  },
  {
    id: 'ch2',
    name: 'Chef Grace Atieno',
    position: 'Senior Sous Chef',
    experience: 10,
    specialty: 'Coastal Seafood & Traditional Greens',
    bio: 'Grace brings coastal flavor and expertise in traditional greens such as Managu and Terere.',
    image: localImage('grace atieno.jpg')
  },
  {
    id: 'ch3',
    name: 'Chef Ali Hassan',
    position: 'Master of Swahili Spices',
    experience: 12,
    specialty: 'Authentic Pilau, Biryani, and Samaki wa Kupaka',
    bio: 'Ali crafts fragrant Swahili spice blends and oversees coastal curry and pilau preparation.',
    image: localImage('ali hassan.jpg')
  },
  {
    id: 'ch4',
    name: 'Chef Mary Wanjiru',
    position: 'Pastry & Dessert Lead',
    experience: 8,
    specialty: 'Tropical Fruit Desserts & Confectionery',
    bio: 'Mary creates fresh tropical desserts and signature sweet creations using local fruits.',
    image: localImage('mary wanjiku.jpg')
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'r1',
    name: 'David Kiprop',
    rating: 5,
    review: 'The Nyama Choma here is outstanding. The meat is tender, well-seasoned, and the kachumbari is as fresh as it gets.',
    image: localImage('david kiprop.jpg'),
    role: 'Nairobi Food Blogger'
  },
  {
    id: 'r2',
    name: 'Amina Omondi',
    rating: 5,
    review: 'Their Swahili Pilau transported me straight to Old Town Mombasa! Excellent hospitality and clean atmosphere.',
    image: localImage('amini omondi.jpg'),
    role: 'Local Patron'
  },
  {
    id: 'r3',
    name: 'Sarah Jenkins',
    rating: 5,
    review: 'As a visitor, finding authentic traditional food with premium taste and safety was amazing. The Managu and chapatis are heavenly!',
    image: localImage('kings authenity taste.png'),
    role: 'Traveler from UK'
  },
  {
    id: 'r4',
    name: 'Joseph Ndwiga',
    rating: 5,
    review: 'The Build Your Own Meal feature is intuitive, the portions are generous, and ordering via WhatsApp is seamless.',
    image: localImage('joseph ndwiga.jpg'),
    role: 'Tech Operations Director'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g_item1',
    category: 'food',
    title: 'Sizzling Nyama Choma Platters',
    image: GALLERY_IMAGES.nyamaChoma
  },
  {
    id: 'g_item2',
    category: 'food',
    title: 'Whole Fried Tilapia with Sautéed Greens',
    image: GALLERY_IMAGES.friedTilapia
  },
  {
    id: 'g_item3',
    category: 'drinks',
    title: 'Cold Pressed Tropical Mango & Passion Juices',
    image: GALLERY_IMAGES.mangoJuice
  },
  {
    id: 'g_item4',
    category: 'interior',
    title: 'Luxurious Main Dining Hall with Elegant Gold Trim',
    image: GALLERY_IMAGES.luxuriousInterior
  },
  {
    id: 'g_item5',
    category: 'outdoor',
    title: 'Vibrant Al Fresco Terrace Dining Area',
    image: GALLERY_IMAGES.alfrescoTerrace
  },
  {
    id: 'g_item6',
    category: 'kitchen',
    title: 'Pristine Kitchen with State-of-the-Art Charcoal Grills',
    image: KINGSTONE_DIFFERENCE.image
  },
  {
    id: 'g_item7',
    category: 'events',
    title: 'Elegant Private Cultural Celebrations & Live Band Venue',
    image: GALLERY_IMAGES.privateEvent
  },
  {
    id: 'g_item8',
    category: 'customers',
    title: 'Delighted Families Sharing Memories over Feast Plates',
    image: GALLERY_IMAGES.patrons
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bp1',
    title: 'The Secrets Behind Masterful Swahili Pilau Spicing',
    excerpt: 'Uncover the traditional spice ratios that give authentic Swahili rice its warm, addictive aroma.',
    category: 'Kenyan Recipes',
    date: 'June 24, 2026',
    readTime: '5 min read',
    image: localImage('kings authenity taste.png'),
    author: 'Chef Ali Hassan'
  },
  {
    id: 'bp2',
    title: 'Why Traditional Greens Like Managu & Terere Are the Ultimate Superfoods',
    excerpt: 'Explore the calcium, iron, and antioxidants in indigenous greens that make them nutritional powerhouses.',
    category: 'Healthy Eating',
    date: 'June 18, 2026',
    readTime: '4 min read',
    image: localImage('managu.jpg'),
    author: 'Chef Grace Atieno'
  },
  {
    id: 'bp3',
    title: 'A Glimpse into Kingstone’s Dynamic Organic Local Farm Sourcing',
    excerpt: 'See how we source pesticide-free traditional greens and organic grass-fed beef from Limuru farms.',
    category: 'Restaurant Events',
    date: 'May 30, 2026',
    readTime: '6 min read',
    image: localImage('githeri.jpg'),
    author: 'Chef Brian Mwangi'
  }
];

// Dynamically enrich MENU_ITEMS with typical calories and common allergens if not explicitly defined
MENU_ITEMS.forEach(item => {
  if (item.calories === undefined) {
    let baseCalories = 200;
    const nameLower = item.name.toLowerCase();
    const cat = item.category;

    if (cat === 'Breakfast') {
      if (nameLower.includes('tea') || nameLower.includes('coffee') || nameLower.includes('chai')) {
        baseCalories = nameLower.includes('milk') || nameLower.includes('chai') ? 120 : 35;
      } else if (nameLower.includes('mandazi') || nameLower.includes('chapati')) {
        baseCalories = 260;
      } else if (nameLower.includes('pancake')) {
        baseCalories = 340;
      } else if (nameLower.includes('omelette') || nameLower.includes('egg')) {
        baseCalories = nameLower.includes('two') ? 160 : 240;
      } else if (nameLower.includes('sausage')) {
        baseCalories = 320;
      } else {
        baseCalories = 210;
      }
    } else if (cat === 'Traditional Meals') {
      if (nameLower.includes('ugali')) baseCalories = 310;
      else if (nameLower.includes('rice') || nameLower.includes('pilau') || nameLower.includes('biryani') || nameLower.includes('wali')) baseCalories = 460;
      else if (nameLower.includes('greens') || nameLower.includes('sukuma') || nameLower.includes('managu') || nameLower.includes('terere') || nameLower.includes('mrenda')) baseCalories = 95;
      else if (nameLower.includes('mukimo') || nameLower.includes('irio')) baseCalories = 340;
      else if (nameLower.includes('githeri')) baseCalories = 280;
      else baseCalories = 290;
    } else if (cat === 'Nyama Choma' || cat === 'Beef' || cat === 'Goat') {
      baseCalories = nameLower.includes('500g') ? 850 : 540;
    } else if (cat === 'Chicken') {
      baseCalories = nameLower.includes('half') || nameLower.includes('quarter') ? 620 : 440;
    } else if (cat === 'Fish') {
      baseCalories = nameLower.includes('whole') ? 490 : 350;
    } else if (cat === 'Snacks') {
      if (nameLower.includes('samosa')) baseCalories = 170;
      else if (nameLower.includes('bhajia') || nameLower.includes('viazi')) baseCalories = 220;
      else if (nameLower.includes('kebab')) baseCalories = 260;
      else baseCalories = 190;
    } else if (cat === 'Fast Food') {
      if (nameLower.includes('burger')) baseCalories = 580;
      else if (nameLower.includes('pizza')) baseCalories = 740;
      else if (nameLower.includes('fries')) baseCalories = 380;
      else if (nameLower.includes('shawarma')) baseCalories = 510;
      else baseCalories = 420;
    } else if (cat === 'Desserts') {
      if (nameLower.includes('brownie')) baseCalories = 360;
      else if (nameLower.includes('cake')) baseCalories = 390;
      else if (nameLower.includes('ice cream')) baseCalories = 240;
      else if (nameLower.includes('salad')) baseCalories = 130;
      else baseCalories = 290;
    } else if (['Fresh Juice', 'Tea', 'Coffee', 'Soft Drinks', 'Mocktails', 'Drinks'].includes(cat) || nameLower.includes('juice') || nameLower.includes('soda') || nameLower.includes('water')) {
      if (nameLower.includes('milkshake')) baseCalories = 440;
      else if (nameLower.includes('juice') || nameLower.includes('lemonade')) baseCalories = 120;
      else if (nameLower.includes('soda')) baseCalories = 110;
      else if (nameLower.includes('water')) baseCalories = 0;
      else if (nameLower.includes('mocktail')) baseCalories = 140;
      else baseCalories = 80;
    } else {
      baseCalories = 320;
    }
    const offset = (parseInt(item.id.replace(/\D/g, '') || '3', 10) % 5) * 10 - 20;
    item.calories = Math.max(0, baseCalories + offset);
  }

  if (item.allergens === undefined) {
    const nameLower = item.name.toLowerCase();
    const descLower = item.description.toLowerCase();
    const allergens: string[] = [];

    if (
      nameLower.includes('chapati') ||
      nameLower.includes('mandazi') ||
      nameLower.includes('pancake') ||
      nameLower.includes('samosa') ||
      nameLower.includes('burger') ||
      nameLower.includes('pizza') ||
      nameLower.includes('shawarma') ||
      nameLower.includes('kebab') ||
      descLower.includes('flour') ||
      descLower.includes('batter') ||
      descLower.includes('breaded') ||
      descLower.includes('crumbs') ||
      descLower.includes('doughnuts') ||
      nameLower.includes('brownie') ||
      nameLower.includes('cake')
    ) {
      allergens.push('Gluten');
    }

    if (
      nameLower.includes('milk') ||
      nameLower.includes('butter') ||
      nameLower.includes('cheese') ||
      nameLower.includes('cream') ||
      nameLower.includes('gelato') ||
      nameLower.includes('shake') ||
      nameLower.includes('cheddar') ||
      nameLower.includes('yogurt') ||
      nameLower.includes('chai') ||
      descLower.includes('milk') ||
      descLower.includes('butter') ||
      descLower.includes('cream') ||
      descLower.includes('cheese') ||
      descLower.includes('yogurt')
    ) {
      allergens.push('Dairy');
    }

    if (
      nameLower.includes('nut') ||
      nameLower.includes('peanut') ||
      nameLower.includes('cashew') ||
      nameLower.includes('almond') ||
      descLower.includes('nut') ||
      descLower.includes('peanut') ||
      descLower.includes('cashew')
    ) {
      allergens.push('Nuts');
    }

    if (
      nameLower.includes('egg') ||
      nameLower.includes('omelette') ||
      descLower.includes('egg') ||
      descLower.includes('omelette')
    ) {
      allergens.push('Eggs');
    }

    if (
      nameLower.includes('fish') ||
      nameLower.includes('tilapia') ||
      nameLower.includes('perch') ||
      descLower.includes('fish') ||
      descLower.includes('tilapia') ||
      descLower.includes('perch')
    ) {
      allergens.push('Fish');
    }

    item.allergens = allergens;
  }
});
