import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, Grid, ListFilter, Flame, ShieldCheck, Wheat, Milk, Egg, Fish, Bean, Check, Leaf, Sprout, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';
import { Language, TRANSLATIONS, translateItem } from '../translations';

// Helper function to dynamically classify dietary preferences for each menu item
export function getDietaryAttributes(item: MenuItem) {
  const nameLower = item.name.toLowerCase();
  const descLower = item.description.toLowerCase();
  const allergens = item.allergens || [];

  // Halal: everything except Pork
  const isHalal = !nameLower.includes('pork') && !descLower.includes('pork');

  // Gluten-Free: does not contain Gluten allergen
  const isGlutenFree = !allergens.includes('Gluten');

  // Vegetarian: No meat, poultry, or seafood
  const isMeatOrFish = 
    ['nyama choma', 'chicken', 'beef', 'goat', 'fish'].includes(item.category.toLowerCase()) ||
    nameLower.includes('beef') || nameLower.includes('goat') || nameLower.includes('mbuzi') ||
    nameLower.includes('chicken') || nameLower.includes('kuku') || nameLower.includes('pork') ||
    nameLower.includes('ribs') || nameLower.includes('steak') || nameLower.includes('tilapia') ||
    nameLower.includes('perch') || nameLower.includes('snapper') || nameLower.includes('fish') ||
    nameLower.includes('sausage') || nameLower.includes('kebab') || nameLower.includes('shawarma') ||
    nameLower.includes('burger') || nameLower.includes('meat') || nameLower.includes('stew') ||
    nameLower.includes('karanga') || descLower.includes('beef') || descLower.includes('chicken') ||
    descLower.includes('goat') || descLower.includes('pork') || descLower.includes('fish');

  const isVegetarian = !isMeatOrFish;

  // Vegan: Vegetarian and no dairy, eggs, or honey
  const isVegan = isVegetarian && 
    !allergens.includes('Dairy') && 
    !allergens.includes('Eggs') &&
    !nameLower.includes('honey') && !descLower.includes('honey') &&
    !nameLower.includes('pancake') && 
    !nameLower.includes('omelette') &&
    !nameLower.includes('egg') &&
    !nameLower.includes('brownie') &&
    !nameLower.includes('cake') &&
    !nameLower.includes('ice cream') &&
    !nameLower.includes('milkshake') &&
    !nameLower.includes('porridge') && 
    !nameLower.includes('managu');

  return { isVegan, isVegetarian, isGlutenFree, isHalal };
}

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  language: Language;
}

export default function MenuSection({ onAddToCart, language }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [selectedDetailItem, setSelectedDetailItem] = useState<MenuItem | null>(null);

  const t = TRANSLATIONS[language];

  const getMenuItemDetails = (item: MenuItem) => {
    const name = item.name.toLowerCase();
    const category = item.category.toLowerCase();

    const details = {
      ingredients: 'Local seasonal ingredients, traditional spices, and premium proteins prepared by our chefs.',
      benefits: 'Provides a balanced meal experience with energy, essential nutrients, and a taste of authentic Kenyan cuisine.'
    };

    const addDetails = (ingredients: string, benefits: string) => ({
      ingredients,
      benefits
    });

    if (name.includes('mandazi')) {
      return addDetails(
        'Wheat flour, sugar, milk, butter, cardamom, yeast, and a touch of salt.',
        'A comforting snack with carbohydrates for energy and warming spices for digestion.'
      );
    }
    if (name.includes('chapati')) {
      return addDetails(
        'Wheat flour, water, oil, and a pinch of salt.',
        'A classic carbohydrate base that provides sustained energy and pairs well with fresh stews or vegetables.'
      );
    }
    if (name.includes('pancake')) {
      return addDetails(
        'Flour, eggs, milk, butter, and natural honey or syrup.',
        'Offers protein and carbohydrates to start the day with gentle energy and satisfying flavor.'
      );
    }
    if (name.includes('omelette') || name.includes('egg')) {
      return addDetails(
        'Free-range eggs, onions, peppers, tomatoes, and fresh herbs.',
        'Rich in protein, B vitamins, and healthy fats that support muscle recovery and brain health.'
      );
    }
    if (name.includes('chai') || name.includes('tea')) {
      return addDetails(
        'Kenyan black tea leaves, milk, fresh ginger, cinnamon, and spices.',
        'A warming beverage that aids digestion, boosts alertness, and supports hydration.'
      );
    }
    if (name.includes('coffee')) {
      return addDetails(
        'Premium Kenyan Arabica coffee beans roasted to perfection.',
        'A rich source of antioxidants that helps support focus and a gentle energy lift.'
      );
    }
    if (name.includes('porridge')) {
      return addDetails(
        'Millet or maize flour, water or milk, and a hint of natural sweetness.',
        'High in fiber and complex carbohydrates for slow-burning energy and digestive comfort.'
      );
    }
    if (name.includes('ugali') || category.includes('ugali')) {
      return addDetails(
        'Maize flour and water served with fresh greens or stew.',
        'A staple source of carbohydrates that keeps you full and sustained throughout the day.'
      );
    }
    if (name.includes('sukuma') || name.includes('greens') || name.includes('mandazi')) {
      return addDetails(
        'Collard greens, onions, tomatoes, and seasoning.',
        'Packed with vitamins A and C, iron, and fiber for healthy digestion and immune support.'
      );
    }
    if (name.includes('pilau') || name.includes('biryani') || name.includes('rice')) {
      return addDetails(
        'Basmati rice, aromatic spices, onions, tomatoes, and choice of protein or vegetables.',
        'Delivers balanced energy, flavorful spices, and essential nutrients from wholesome grains.'
      );
    }
    if (name.includes('nyama choma') || name.includes('beef') || name.includes('goat') || category.includes('nyama choma')) {
      return addDetails(
        'Grilled beef or goat, seasoned with salt, pepper, and local spice blends.',
        'High in protein and iron, supporting muscle strength and red blood cell health.'
      );
    }
    if (name.includes('fish') || name.includes('tilapia') || name.includes('samaki') || name.includes('perch')) {
      return addDetails(
        'Fresh fish fillet, lemon, herbs, and light seasoning.',
        'Lean protein rich in omega-3 fatty acids for heart and brain health.'
      );
    }
    if (name.includes('pizza') || name.includes('burger') || name.includes('kebab') || name.includes('shawarma')) {
      return addDetails(
        'Fresh bread or dough, seasoned proteins, vegetables, and house sauces.',
        'A satisfying combination of carbs, protein, and fresh veggies for a fulfilling meal.'
      );
    }
    if (name.includes('juice') || name.includes('lemonade') || name.includes('soda') || name.includes('mocktail')) {
      return addDetails(
        'Fresh fruit juices, soda, herbs, and natural sweeteners.',
        'Hydrating and refreshing, providing vitamins and a tasty boost of energy.'
      );
    }

    return details;
  };

  const categories = [
    'All',
    'Breakfast',
    'Lunch',
    'Dinner',
    'Traditional Meals',
    'Nyama Choma',
    'Chicken',
    'Beef',
    'Goat',
    'Fish',
    'Rice Dishes',
    'Ugali Meals',
    'Vegetarian',
    'Fast Food',
    'Snacks',
    'Desserts',
    'Fresh Juice',
    'Tea',
    'Coffee',
    'Soft Drinks',
    'Mocktails'
  ];

  const categoryTranslations: Record<string, string> = {
    'All': language === 'en' ? 'All Categories' : 'Kundi Zote',
    'Breakfast': language === 'en' ? 'Breakfast' : 'Kiamsha Kinywa',
    'Lunch': language === 'en' ? 'Lunch' : 'Mchana',
    'Dinner': language === 'en' ? 'Dinner' : 'Jioni',
    'Traditional Meals': language === 'en' ? 'Traditional Meals' : 'Vyakula vya Kiasili',
    'Nyama Choma': language === 'en' ? 'Nyama Choma' : 'Nyama Choma (Grilled)',
    'Chicken': language === 'en' ? 'Chicken' : 'Kuku',
    'Beef': language === 'en' ? 'Beef' : 'Ng\'ombe',
    'Goat': language === 'en' ? 'Goat' : 'Mbuzi',
    'Fish': language === 'en' ? 'Fish' : 'Samaki',
    'Rice Dishes': language === 'en' ? 'Rice Dishes' : 'Vyakula vya Wali',
    'Ugali Meals': language === 'en' ? 'Ugali Meals' : 'Milo ya Ugali',
    'Vegetarian': language === 'en' ? 'Vegetarian' : 'Mboga Pekee',
    'Fast Food': language === 'en' ? 'Fast Food' : 'Vyakula vya Haraka',
    'Snacks': language === 'en' ? 'Snacks' : 'Vitafunio',
    'Desserts': language === 'en' ? 'Desserts' : 'Vitindamlo',
    'Fresh Juice': language === 'en' ? 'Fresh Juice' : 'Juisi Safi',
    'Tea': language === 'en' ? 'Tea' : 'Chai',
    'Coffee': language === 'en' ? 'Coffee' : 'Kahawa',
    'Soft Drinks': language === 'en' ? 'Soft Drinks' : 'Vinywaji Baridi',
    'Mocktails': language === 'en' ? 'Mocktails' : 'Mocktails'
  };

  // Helper matching logic to filter exactly what is requested
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // 1. Search Query Match
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Category Match
      let matchesCategory = false;
      if (selectedCategory === 'All') {
        matchesCategory = true;
      } else {
        const nameLower = item.name.toLowerCase();
        const descLower = item.description.toLowerCase();
        const catLower = item.category.toLowerCase();

        switch (selectedCategory) {
          case 'Breakfast':
            matchesCategory = item.category === 'Breakfast';
            break;
          case 'Lunch':
          case 'Dinner':
            matchesCategory = ['Nyama Choma', 'Fish', 'Chicken', 'Beef', 'Goat', 'Traditional Meals', 'Fast Food'].includes(item.category);
            break;
          case 'Traditional Meals':
            matchesCategory = item.category === 'Traditional Meals';
            break;
          case 'Nyama Choma':
            matchesCategory = item.category === 'Nyama Choma';
            break;
          case 'Chicken':
            matchesCategory = item.category === 'Chicken' || nameLower.includes('chicken') || nameLower.includes('kuku');
            break;
          case 'Beef':
            matchesCategory = item.category === 'Beef' || nameLower.includes('beef') || descLower.includes('beef');
            break;
          case 'Goat':
            matchesCategory = item.category === 'Goat' || nameLower.includes('goat') || nameLower.includes('mbuzi');
            break;
          case 'Fish':
            matchesCategory = item.category === 'Fish' || nameLower.includes('fish') || nameLower.includes('tilapia') || nameLower.includes('perch') || nameLower.includes('samaki');
            break;
          case 'Rice Dishes':
            matchesCategory = nameLower.includes('rice') || nameLower.includes('pilau') || nameLower.includes('biryani') || nameLower.includes('wali');
            break;
          case 'Ugali Meals':
            matchesCategory = nameLower.includes('ugali') || descLower.includes('ugali');
            break;
          case 'Vegetarian':
            matchesCategory = ['vegetable', 'greens', 'sukuma', 'spinach', 'cabbage', 'managu', 'mrenda', 'mukimo', 'githeri', 'irio', 'fruit salad', 'salad'].some(
              (tag) => nameLower.includes(tag) || descLower.includes(tag) || catLower.includes(tag)
            );
            break;
          case 'Fast Food':
            matchesCategory = item.category === 'Fast Food' || ['burger', 'pizza', 'fries', 'shawarma', 'kebab'].some((tag) => nameLower.includes(tag));
            break;
          case 'Snacks':
            matchesCategory = item.category === 'Snacks' || ['samosa', 'bhajia', 'viazi', 'kebab'].some((tag) => nameLower.includes(tag));
            break;
          case 'Desserts':
            matchesCategory = item.category === 'Desserts' || ['brownie', 'cake', 'ice cream', 'fruit salad', 'dessert'].some((tag) => nameLower.includes(tag));
            break;
          case 'Fresh Juice':
            matchesCategory = nameLower.includes('juice') || nameLower.includes('lemonade');
            break;
          case 'Tea':
            matchesCategory = nameLower.includes('tea') || nameLower.includes('chai');
            break;
          case 'Coffee':
            matchesCategory = nameLower.includes('coffee');
            break;
          case 'Soft Drinks':
            matchesCategory = 
              nameLower.includes('soda') || 
              nameLower.includes('water') || 
              nameLower.includes('coke') || 
              nameLower.includes('fanta') || 
              nameLower.includes('sprite') || 
              nameLower.includes('tangawizi') || 
              nameLower.includes('novida') || 
              nameLower.includes('krest') || 
              nameLower.includes('cola');
            break;
          case 'Mocktails':
            matchesCategory = nameLower.includes('mocktail');
            break;
          default:
            matchesCategory = item.category === selectedCategory;
        }
      }

      if (!matchesCategory) return false;

      // 3. Dietary Preferences Match
      if (selectedDietary.length > 0) {
        const attrs = getDietaryAttributes(item);
        const matchesAllSelected = selectedDietary.every(pref => {
          if (pref === 'Vegan') return attrs.isVegan;
          if (pref === 'Vegetarian') return attrs.isVegetarian;
          if (pref === 'Gluten-Free') return attrs.isGlutenFree;
          if (pref === 'Halal') return attrs.isHalal;
          return true;
        });
        if (!matchesAllSelected) return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedDietary]);

  // Dynamic count of items in the CURRENT category (filtered by search and selectedCategory)
  // that satisfy each dietary preference.
  const dietaryCounts = useMemo(() => {
    const baseFiltered = MENU_ITEMS.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (selectedCategory === 'All') return true;

      const nameLower = item.name.toLowerCase();
      const descLower = item.description.toLowerCase();
      const catLower = item.category.toLowerCase();

      switch (selectedCategory) {
        case 'Breakfast':
          return item.category === 'Breakfast';
        case 'Lunch':
        case 'Dinner':
          return ['Nyama Choma', 'Fish', 'Chicken', 'Beef', 'Goat', 'Traditional Meals', 'Fast Food'].includes(item.category);
        case 'Traditional Meals':
          return item.category === 'Traditional Meals';
        case 'Nyama Choma':
          return item.category === 'Nyama Choma';
        case 'Chicken':
          return item.category === 'Chicken' || nameLower.includes('chicken') || nameLower.includes('kuku');
        case 'Beef':
          return item.category === 'Beef' || nameLower.includes('beef') || descLower.includes('beef');
        case 'Goat':
          return item.category === 'Goat' || nameLower.includes('goat') || nameLower.includes('mbuzi');
        case 'Fish':
          return item.category === 'Fish' || nameLower.includes('fish') || nameLower.includes('tilapia') || nameLower.includes('perch') || nameLower.includes('samaki');
        case 'Rice Dishes':
          return nameLower.includes('rice') || nameLower.includes('pilau') || nameLower.includes('biryani') || nameLower.includes('wali');
        case 'Ugali Meals':
          return nameLower.includes('ugali') || descLower.includes('ugali');
        case 'Vegetarian':
          return ['vegetable', 'greens', 'sukuma', 'spinach', 'cabbage', 'managu', 'mrenda', 'mukimo', 'githeri', 'irio', 'fruit salad', 'salad'].some(
            (tag) => nameLower.includes(tag) || descLower.includes(tag) || catLower.includes(tag)
          );
        case 'Fast Food':
          return item.category === 'Fast Food' || ['burger', 'pizza', 'fries', 'shawarma', 'kebab'].some((tag) => nameLower.includes(tag));
        case 'Snacks':
          return item.category === 'Snacks' || ['samosa', 'bhajia', 'viazi', 'kebab'].some((tag) => nameLower.includes(tag));
        case 'Desserts':
          return item.category === 'Desserts' || ['brownie', 'cake', 'ice cream', 'fruit salad', 'dessert'].some((tag) => nameLower.includes(tag));
        case 'Fresh Juice':
          return nameLower.includes('juice') || nameLower.includes('lemonade');
        case 'Tea':
          return nameLower.includes('tea') || nameLower.includes('chai');
        case 'Coffee':
          return nameLower.includes('coffee');
        case 'Soft Drinks':
          return nameLower.includes('soda') || nameLower.includes('water');
        case 'Mocktails':
          return nameLower.includes('mocktail');
        default:
          return item.category === selectedCategory;
      }
    });

    const counts = {
      'Vegan': 0,
      'Vegetarian': 0,
      'Gluten-Free': 0,
      'Halal': 0
    };

    baseFiltered.forEach(item => {
      const attrs = getDietaryAttributes(item);
      if (attrs.isVegan) counts['Vegan']++;
      if (attrs.isVegetarian) counts['Vegetarian']++;
      if (attrs.isGlutenFree) counts['Gluten-Free']++;
      if (attrs.isHalal) counts['Halal']++;
    });

    return counts;
  }, [searchQuery, selectedCategory]);

  const toggleDietary = (pref: string) => {
    setSelectedDietary((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  return (
    <section id="menu" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">{t.menuHeading}</h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.menuTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.menuPara}
          </p>
        </div>

        {/* Search Bar & Instant Filter Inputs */}
        <div className="max-w-xl mx-auto mb-12">
          <div className="relative rounded-2xl shadow-sm border border-gold-500/20 bg-cream-50 focus-within:ring-2 focus-within:ring-gold-500 focus-within:border-gold-500 transition-all">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-4 bg-transparent rounded-2xl text-charcoal-900 placeholder-gray-400 focus:outline-none text-sm font-sans"
              placeholder={t.menuSearchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-gold-600 hover:text-gold-700 font-semibold cursor-pointer bg-transparent border-none focus:outline-none"
              >
                {language === 'en' ? 'Clear' : 'Futa'}
              </button>
            )}
          </div>
        </div>

        {/* Categories Pill Scroller */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4 text-charcoal-900 font-semibold text-sm">
            <ListFilter className="h-4 w-4 text-gold-500" />
            <span>{language === 'en' ? 'Filter by Category:' : 'Chuja kwa Kundi:'}</span>
          </div>
          {/* Custom Horizontal Scroll with hidden scrollbar */}
          <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-none snap-x -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex-shrink-0 snap-center px-4 py-2 text-xs sm:text-sm font-medium rounded-full tracking-wide transition-all border cursor-pointer ${
                    isSelected
                      ? 'bg-gold-500 text-charcoal-900 border-gold-500 shadow-md font-bold'
                      : 'bg-cream-50 text-gray-600 hover:text-charcoal-900 hover:bg-cream-100 border-gold-500/10'
                  }`}
                >
                  {categoryTranslations[cat] || cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dietary Preferences Filter Bar */}
        <div className="mb-16 bg-cream-50/50 rounded-3xl p-6 border border-gold-500/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-charcoal-900 font-bold text-sm sm:text-base flex items-center gap-2">
                <Leaf className="h-5 w-5 text-gold-500" />
                {language === 'en' ? 'Dietary Preferences' : 'Mapendeleo ya Lishe'}
              </h3>
              <p className="text-gray-500 text-xs font-light mt-1">
                {language === 'en' 
                  ? 'Select one or more choices to fine-tune your genuine dining experience' 
                  : 'Chagua moja au zaidi ili kurekebisha uzoefu wako halisi wa mlo'}
              </p>
            </div>
            {selectedDietary.length > 0 && (
              <button
                onClick={() => setSelectedDietary([])}
                className="text-xs text-gold-600 hover:text-gold-700 font-bold underline transition-all self-start sm:self-center cursor-pointer bg-transparent border-none focus:outline-none"
              >
                {language === 'en' ? 'Clear dietary filters' : 'Futa vichungi vya lishe'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { id: 'Vegan', labelEn: 'Vegan', labelSw: 'Vegan (Kiplanti)', icon: Sprout },
              { id: 'Vegetarian', labelEn: 'Vegetarian', labelSw: 'Mlo wa Mboga', icon: Leaf },
              { id: 'Gluten-Free', labelEn: 'Gluten-Free', labelSw: 'Bila Gluten', icon: Wheat },
              { id: 'Halal', labelEn: 'Halal', labelSw: 'Halal', icon: ShieldCheck }
            ].map((opt) => {
              const isActive = selectedDietary.includes(opt.id);
              const count = dietaryCounts[opt.id as keyof typeof dietaryCounts] || 0;
              const IconComponent = opt.icon;

              return (
                <button
                  key={opt.id}
                  onClick={() => toggleDietary(opt.id)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
                    isActive
                      ? 'bg-charcoal-900 text-gold-500 border-charcoal-900 shadow-md transform scale-[1.02]'
                      : 'bg-white hover:bg-cream-50 text-gray-700 border-gold-500/10 hover:border-gold-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`p-2 rounded-xl shrink-0 ${
                      isActive 
                        ? 'bg-gold-500 text-charcoal-900' 
                        : 'bg-gold-500/5 text-gold-600'
                    }`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-xs sm:text-sm truncate">
                        {language === 'en' ? opt.labelEn : opt.labelSw}
                      </p>
                      <p className="text-[10px] text-gray-400 font-light mt-0.5">
                        {language === 'en' ? `${count} items` : `${count} vyakula`}
                      </p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-gold-500 border-gold-500 text-charcoal-900'
                      : 'border-gray-200 bg-gray-50'
                  }`}>
                    {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid with AnimatePresence */}
        <div className="relative min-h-[400px]">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-cream-50 rounded-2xl border border-dashed border-gold-500/20"
            >
              <Grid className="h-12 w-12 text-gold-500 mx-auto mb-4 opacity-50" />
              <p className="text-charcoal-900 font-bold text-lg">
                {language === 'en' ? 'No authentic dishes matched your query' : 'Hakuna vyakula vilivyolingana na utafutaji wako'}
              </p>
              <p className="text-gray-500 text-sm mt-1 font-light max-w-md mx-auto">
                {language === 'en'
                  ? 'Try searching for simple local terms like "Ugali", "Pilau", "Sukuma", "Choma", or reset the category filters.'
                  : 'Jaribu kutafuta maneno rahisi ya kienyeji kama "Ugali", "Pilau", "Sukuma", "Choma", au weka upya vichungi vya makundi.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-6 px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold rounded-lg text-xs tracking-wider transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Reset Search Filters' : 'Weka Upya Vichungi'}
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  return (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-gold-500/5 hover:border-gold-500/20 transition-all flex flex-col h-full group"
                    >
                      {/* Food Image Container */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={item.image}
                          alt={translateItem(language, item, 'name')}
                          loading="lazy"
                          decoding="async"
                          width="800"
                          height="600"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-charcoal-900/80 text-white text-[10px] font-bold px-2 py-1 rounded">
                          {translateItem(language, item, 'category')}
                        </div>

                        <div className="absolute bottom-3 right-3 bg-charcoal-900/90 text-gold-500 text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                          {t.menuPrice} {item.price.toLocaleString()}
                        </div>
                      </div>

                      {/* Information */}
                      <div className="p-5 flex flex-col flex-grow">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-base font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors tracking-tight line-clamp-1">
                            {translateItem(language, item, 'name')}
                          </h4>
                        </div>
                        <p className="text-gray-500 text-xs font-light leading-relaxed line-clamp-2 mb-3 flex-grow">
                          {translateItem(language, item, 'description')}
                        </p>

                        {/* Caloric Information & Allergen Icons */}
                        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-gold-500/10 mb-4 text-[10px] sm:text-xs">
                          {/* Calories */}
                          <div className="flex items-center gap-1 text-gray-500 font-medium shrink-0">
                            <Flame className="h-3.5 w-3.5 text-gold-600" />
                            <span>{item.calories} kcal</span>
                          </div>

                          {/* Allergen Badges */}
                          <div className="flex items-center gap-1 flex-wrap">
                            {item.allergens && item.allergens.length > 0 ? (
                              item.allergens.map((alg) => {
                                let badgeColor = 'bg-gray-100 text-gray-700';
                                let IconComponent = Bean;
                                if (alg === 'Gluten') {
                                  badgeColor = 'bg-amber-100/85 text-amber-800 border border-amber-200/40';
                                  IconComponent = Wheat;
                                }
                                if (alg === 'Dairy') {
                                  badgeColor = 'bg-blue-100/80 text-blue-800 border border-blue-200/40';
                                  IconComponent = Milk;
                                }
                                if (alg === 'Eggs') {
                                  badgeColor = 'bg-yellow-100/80 text-yellow-800 border border-yellow-200/40';
                                  IconComponent = Egg;
                                }
                                if (alg === 'Nuts') {
                                  badgeColor = 'bg-amber-900/10 text-amber-900 border border-amber-950/10';
                                  IconComponent = Bean;
                                }
                                if (alg === 'Fish') {
                                  badgeColor = 'bg-cyan-100/80 text-cyan-800 border border-cyan-200/40';
                                  IconComponent = Fish;
                                }

                                return (
                                  <span
                                    key={alg}
                                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${badgeColor}`}
                                    title={language === 'en' ? `Contains ${alg}` : `Ina ${alg}`}
                                  >
                                    <IconComponent className="h-2.5 w-2.5 shrink-0" />
                                    {alg}
                                  </span>
                                );
                              })
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100/50 uppercase tracking-wider">
                                <ShieldCheck className="h-2.5 w-2.5 shrink-0" />
                                {language === 'en' ? 'Safe' : 'Salama'}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="grid gap-3">
                          <button
                            onClick={() => setSelectedDetailItem(item)}
                            className="w-full py-2.5 bg-charcoal-900 text-white hover:bg-charcoal-800 font-semibold rounded-lg text-xs tracking-wider transition-all duration-200 border border-charcoal-800 hover:border-charcoal-700 flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Info className="h-3.5 w-3.5 text-gold-500" />
                            {language === 'en' ? 'View Details' : 'Tazama Maelezo'}
                          </button>

                          <button
                            onClick={() => onAddToCart(item)}
                            className="w-full py-2.5 bg-cream-50 hover:bg-gold-500 text-charcoal-900 hover:text-charcoal-900 font-semibold rounded-lg text-xs tracking-wider transition-all duration-200 border border-gold-500/15 hover:border-gold-500 flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag className="h-3.5 w-3.5 text-gold-600 group-hover:text-charcoal-900" />
                            {t.menuBtnAddCart}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

      </div>

      <AnimatePresence>
        {selectedDetailItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelectedDetailItem(null)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-10 w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gold-200"
            >
              <div className="relative h-64 bg-gray-100">
                <img
                  src={selectedDetailItem.image}
                  alt={translateItem(language, selectedDetailItem, 'name')}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="600"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedDetailItem(null)}
                  className="absolute top-4 right-4 rounded-full bg-black/70 text-white p-2 hover:bg-black/80 focus:outline-none"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-charcoal-900">
                      {translateItem(language, selectedDetailItem, 'name')}
                    </h3>
                    <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                      {translateItem(language, selectedDetailItem, 'description')}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cream-50 border border-gold-500/20 px-4 py-3 text-sm font-semibold text-charcoal-900">
                    {language === 'en' ? 'Price' : 'Bei'}: {t.menuPrice} {selectedDetailItem.price}
                  </div>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-3xl bg-cream-50 p-5 border border-gold-100">
                    <p className="text-sm font-bold text-charcoal-900 uppercase tracking-wide mb-3">
                      {language === 'en' ? 'Ingredients' : 'Viungo'}
                    </p>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {getMenuItemDetails(selectedDetailItem).ingredients}
                    </p>
                  </div>

                  <div className="rounded-3xl bg-cream-50 p-5 border border-gold-100">
                    <p className="text-sm font-bold text-charcoal-900 uppercase tracking-wide mb-3">
                      {language === 'en' ? 'Body Benefits' : 'Manufaa kwa Mwili'}
                    </p>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {getMenuItemDetails(selectedDetailItem).benefits}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
