import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, RotateCcw, Plus, Minus, Check, ShoppingBag, ListPlus, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';
import { BUILDER_IMAGES } from '../data';

interface MealBuilderProps {
  language: Language;
  onAddCustomMealToCart: (customMeal: {
    main: { name: string; price: number };
    protein: { name: string; price: number };
    vegetable: { name: string; price: number };
    extras: { name: string; price: number }[];
    drink: { name: string; price: number };
    totalPrice: number;
    quantity: number;
  }) => void;
}

export default function MealBuilder({ language, onAddCustomMealToCart }: MealBuilderProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [detailOption, setDetailOption] = useState<{ name: string; price: number; img: string; desc: string } | null>(null);

  const t = TRANSLATIONS[language];

  const localImage = (file: string) => new URL(`../assets/images/${file}`, import.meta.url).href;

  // States for selected options
  const [selectedMain, setSelectedMain] = useState<{ name: string; price: number } | null>(null);
  const [selectedProtein, setSelectedProtein] = useState<{ name: string; price: number } | null>(null);
  const [selectedVegetable, setSelectedVegetable] = useState<{ name: string; price: number } | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<{ name: string; price: number }[]>([]);
  const [selectedDrink, setSelectedDrink] = useState<{ name: string; price: number } | null>(null);

  const steps = [
    { num: 1, label: language === 'en' ? 'Main Base' : 'Msingi wa Chakula' },
    { num: 2, label: language === 'en' ? 'Protein' : 'Protini' },
    { num: 3, label: language === 'en' ? 'Greens' : 'Mboga za Kienyeji' },
    { num: 4, label: language === 'en' ? 'Extras' : 'Nyongeza' },
    { num: 5, label: language === 'en' ? 'Drinks' : 'Vinywaji' },
  ];

  // Options Definitions
  const mains = [
    { name: 'Traditional Ugali', price: 120, img: BUILDER_IMAGES.ugali, desc: 'Dense white cornmeal cake.' },
    { name: 'Coconut Wali Rice', price: 150, img: BUILDER_IMAGES.waliWaNazi, desc: 'Coastal-style coconut infused rice.' },
    { name: 'Spiced Pilau', price: 250, img: BUILDER_IMAGES.pilau, desc: 'Fragrant beef spiced rice.' },
    { name: 'Layered Chapati', price: 120, img: BUILDER_IMAGES.chapati, desc: 'Soft and flaky flatbread.' },
    { name: 'Traditional Mukimo', price: 180, img: BUILDER_IMAGES.mukimo, desc: 'Potato mash with peas & sweet corn.' },
    { name: 'Crispy Fries', price: 150, img: BUILDER_IMAGES.viaziKarai, desc: 'Golden-fried fresh potato chips.' },
  ];

  const proteins = [
    { name: 'Savory Beef Stew', price: 300, img: BUILDER_IMAGES.stew, desc: 'Tender cubes in rich beef broth.' },
    { name: 'Acacia Grilled Chicken', price: 350, img: BUILDER_IMAGES.swahiliChicken, desc: 'Flame-grilled seasoned chicken breast.' },
    { name: 'Mbuzi Wet Fry (Goat)', price: 400, img: BUILDER_IMAGES.wetGoat, desc: 'Tender goat sautéed with fresh scallions.' },
    { name: 'Victoria Nile Perch Fillet', price: 450, img: BUILDER_IMAGES.friedNilePerch, desc: 'Pan-seared white fish with garlic herb coat.' },
    { name: 'Glazed Roasted Pork', price: 380, img: BUILDER_IMAGES.porkChoma, desc: 'Crispy charcoal roasted sweet belly.' },
  ];

  const vegetables = [
    { name: 'Sautéed Sukuma Wiki', price: 100, img: BUILDER_IMAGES.sukumaWiki, desc: 'Shredded collard greens with tomato.' },
    { name: 'Creamy Managu', price: 120, img: BUILDER_IMAGES.managu, desc: 'Nightshade simmered in heavy cream.' },
    { name: 'Traditional Mrenda', price: 120, img: BUILDER_IMAGES.mrenda, desc: 'Slippery jute mallow simmered Western style.' },
    { name: 'Sautéed Spinach', price: 100, img: BUILDER_IMAGES.sukumaWiki, desc: 'Garden spinach sautéed lightly in butter.' },
    { name: 'Cabbage Stir Fry', price: 90, img: BUILDER_IMAGES.matoke, desc: 'Sweet sliced cabbage stir-fried with carrots.' },
  ];

  const extras = [
    { name: 'Ripe Avocado Slice', price: 60, img: BUILDER_IMAGES.fruitSalad, desc: 'Creamy sliced avocado.' },
    { name: 'Fresh Kachumbari', price: 50, img: BUILDER_IMAGES.fruitSalad, desc: 'Tomato and onion salsa with coriander.' },
    { name: 'Boiled Organic Egg', price: 40, img: BUILDER_IMAGES.boiledEggs, desc: 'Sliced boiled organic egg.' },
    { name: 'Gourmet Melted Cheese', price: 80, img: BUILDER_IMAGES.classicMandazi, desc: 'Warm Cheddar cheese blanket.' },
    { name: 'Muddled Fresh Chili', price: 20, img: BUILDER_IMAGES.chunkyMasala, desc: 'Super hot fresh local habanero mince.' },
  ];

  const drinks = [
    { name: 'Cold Press Mango Juice', price: 250, img: BUILDER_IMAGES.freshMangoJuice, desc: 'Thick, sweet local mango squeeze.' },
    { name: 'Kericho Spiced Tea', price: 100, img: BUILDER_IMAGES.chai, desc: 'Milk tea brewed with Kericho cardamoms.' },
    { name: 'Aromatic Arabica Coffee', price: 150, img: BUILDER_IMAGES.coffee, desc: 'Aromatic filtered hot coffee.' },
    { name: 'Spring Mineral Water', price: 80, img: BUILDER_IMAGES.mineralWater, desc: 'Pure spring water bottle.' },
    { name: 'Chilled Sodas (300ml)', price: 100, img: BUILDER_IMAGES.soda, desc: 'Coca-Cola, Sprite, or Fanta.' },
  ];

  const itemTranslations: Record<string, { name: string; desc: string }> = {
    // Mains
    'Traditional Ugali': { name: 'Ugali wa Kiasili', desc: 'Sima ngumu ya unga wa mahindi mweupe.' },
    'Coconut Wali Rice': { name: 'Wali wa Nazi', desc: 'Wali mtamu wa Pwani uliopikwa kwa tui la nazi.' },
    'Spiced Pilau': { name: 'Pilau ya Nyama', desc: 'Wali wa viungo wenye harufu nzuri na nyama ya ng’ombe.' },
    'Layered Chapati': { name: 'Chapati za Kusukuma', desc: 'Mkate laini wa ngano wenye tabaka zilizolainishwa.' },
    'Traditional Mukimo': { name: 'Mukimo wa Kienyeji', desc: 'Viazi vilivyopondwa kwa mbaazi na mahindi matamu.' },
    'Crispy Fries': { name: 'Viazi vya Karanga (Chips)', desc: 'Chipsi safi zilizokaangwa vizuri hadi zikawa za dhahabu.' },
    // Proteins
    'Savory Beef Stew': { name: 'Mchuzi mtamu wa Nyama', desc: 'Vipande laini vya nyama ya ng’ombe kwenye mchuzi mzito.' },
    'Acacia Grilled Chicken': { name: 'Kuku wa Kuchoma', desc: 'Kuku wa kienyeji aliyekolezwa viungo na kuchomwa kwa mkaa.' },
    'Mbuzi Wet Fry (Goat)': { name: 'Mbuzi Wet Fry', desc: 'Nyama laini ya mbuzi iliyokaangwa kwa vitunguu na nyanya.' },
    'Victoria Nile Perch Fillet': { name: 'Fillet ya Mbuta (Samaki)', desc: 'Samaki mweupe aliyekaangwa kwa kitunguu saumu na mitishamba.' },
    'Glazed Roasted Pork': { name: 'Nguruwe wa Kuchoma', desc: 'Nyama ya nguruwe tamu na nyororo iliyochomwa kwenye mkaa.' },
    // Vegetables
    'Sautéed Sukuma Wiki': { name: 'Sukuma Wiki ya Kukaanga', desc: 'Sukuma wiki iliyokatwa vizuri na kukaangwa kwa nyanya.' },
    'Creamy Managu': { name: 'Managu ya Nazi / Maziwa', desc: 'Mboga za kienyeji za managu zilizopikwa kwa maziwa mazito.' },
    'Traditional Mrenda': { name: 'Mrenda wa Kiasili', desc: 'Mboga laini ya kuteleza iliyopikwa mtindo wa Magharibi.' },
    'Sautéed Spinach': { name: 'Spinach ya Siagi', desc: 'Spinach ya bustani iliyokaangwa kidogo kwa siagi.' },
    'Cabbage Stir Fry': { name: 'Kabichi ya Kukaanga', desc: 'Kabichi tamu iliyokatwa na kukaangwa kwa karoti.' },
    // Extras
    'Ripe Avocado Slice': { name: 'Parachichi Lililoiva', desc: 'Laini na tamu lililokatwa vizuri.' },
    'Fresh Kachumbari': { name: 'Kachumbari Safi', desc: 'Saladi ya nyanya, vitunguu, na dhania.' },
    'Boiled Organic Egg': { name: 'Yai la Kienyeji', desc: 'Yai la kuku lililochemshwa vizuri.' },
    'Gourmet Melted Cheese': { name: 'Jibini iliyoyeyushwa', desc: 'Jibini tamu ya Cheddar iliyoyeyushwa kama blanketi.' },
    'Muddled Fresh Chili': { name: 'Pilipili Mbichi ya Kusaga', desc: 'Pilipili kali sana ya kienyeji iliyosagwa.' },
    // Drinks
    'Cold Press Mango Juice': { name: 'Juisi ya Maembe Baridi', desc: 'Juisi nzito na tamu ya maembe ya kienyeji.' },
    'Kericho Spiced Tea': { name: 'Chai ya Kericho yenye Viungo', desc: 'Chai ya maziwa iliyopikwa kwa iliki ya Kericho.' },
    'Aromatic Arabica Coffee': { name: 'Kahawa Safi ya Arabica', desc: 'Kahawa moto yenye harufu nzuri ya kipekee.' },
    'Spring Mineral Water': { name: 'Maji ya Kisima ya Chupa', desc: 'Maji safi ya kunywa ya chupa ya kioo.' },
    'Chilled Sodas (300ml)': { name: 'Soda Baridi (Soda)', desc: 'Coca-Cola, Sprite, au Fanta baridi.' },
  };

  const getTranslatedNameAndDesc = (item: { name: string; desc?: string }) => {
    if (language === 'en') return item;
    return itemTranslations[item.name] || item;
  };

  const getBuilderItemDetails = (item: { name: string; desc?: string }) => {
    const name = item.name.toLowerCase();
    const defaultDetails = {
      ingredients: 'Fresh locally sourced ingredients prepared with authentic Kenyan spices.',
      benefits: 'Packed with balanced nutrients to support energy, digestion, and wellbeing.'
    };

    const detail = (ingredients: string, benefits: string) => ({ ingredients, benefits });

    if (name.includes('ugali')) {
      return detail(
        'White maize flour and water, cooked to a smooth, satisfying texture.',
        'Provides slow-burning carbohydrates and a comforting staple base for any meal.'
      );
    }
    if (name.includes('wali') || name.includes('pilau') || name.includes('rice')) {
      return detail(
        'Long-grain rice, aromatic herbs, and gentle spices.',
        'Offers sustained energy and gentle hydration from cooked grains.'
      );
    }
    if (name.includes('chapati') || name.includes('fries')) {
      return detail(
        'Wheat flour, oil, and fresh seasonings.',
        'Delivers hearty carbohydrates and a tasty complement to protein-rich mains.'
      );
    }
    if (name.includes('huh') || name.includes('chicken') || name.includes('beef') || name.includes('goat') || name.includes('pork') || name.includes('steak')) {
      return detail(
        'High-quality protein seasoned with Kenyan spice blends.',
        'Supports muscle health, stamina, and provides essential amino acids.'
      );
    }
    if (name.includes('fish') || name.includes('perch')) {
      return detail(
        'Fresh fish fillet with herbs and citrus.',
        'Rich in lean protein and omega-3 fatty acids for heart and brain health.'
      );
    }
    if (name.includes('sukuma') || name.includes('managu') || name.includes('mrenda') || name.includes('spinach') || name.includes('cabbage')) {
      return detail(
        'Fresh leafy greens cooked with onions, tomatoes, and spices.',
        'High in vitamins, minerals, and fiber for digestion and immunity.'
      );
    }
    if (name.includes('avocado') || name.includes('kachumbari') || name.includes('egg') || name.includes('cheese')) {
      return detail(
        'Premium produce and dairy with natural seasoning.',
        'Adds healthy fats, protein, and vitamins to round out your meal.'
      );
    }
    if (name.includes('juice') || name.includes('tea') || name.includes('coffee') || name.includes('water') || name.includes('soda')) {
      return detail(
        'Refreshing beverage crafted from premium ingredients.',
        'Hydrates the body while boosting energy and enjoyment.'
      );
    }

    return defaultDetails;
  };

  const renderBuilderCard = (
    item: { name: string; price: number; img: string; desc: string },
    isSelected: boolean,
    onSelect: (item: { name: string; price: number; img: string; desc: string }) => void
  ) => {
    const translated = getTranslatedNameAndDesc(item);

    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(item)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(item);
          }
        }}
        className={`relative text-left rounded-2xl overflow-hidden border p-3 flex flex-col h-full transition-all cursor-pointer group ${
          isSelected
            ? 'border-gold-500 bg-gold-50/25 ring-2 ring-gold-500/25'
            : 'border-gray-100 hover:border-gold-500/40 bg-white hover:bg-cream-50/20'
        }`}
      >
        <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-3 relative">
          <img src={item.img} alt={translated.name} loading="lazy" decoding="async" width="800" height="600" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          {isSelected && (
            <div className="absolute top-2 right-2 bg-gold-500 text-charcoal-900 rounded-full p-1 shadow-md">
              <Check className="h-3.5 w-3.5" />
            </div>
          )}
        </div>

        <span className="font-bold text-xs sm:text-sm text-charcoal-900 block group-hover:text-gold-600 transition-colors">
          {translated.name}
        </span>
        <span className="text-[10px] text-gray-400 mt-1 flex-grow font-light leading-relaxed">
          {translated.desc}
        </span>

        <div className="mt-3 space-y-2">
          <span className="text-xs font-bold text-gold-600 tracking-wider block">
            {t.menuPrice} {item.price}
          </span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setDetailOption(item);
            }}
            className="w-full py-2 bg-cream-50 hover:bg-cream-100 border border-gold-500/20 text-charcoal-900 text-[11px] font-semibold rounded-xl transition-all"
          >
            {language === 'en' ? 'View Details' : 'Tazama Maelezo'}
          </button>
        </div>
      </div>
    );
  };

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = localImage('about page.jpg');
  };

  // Toggle Extras (multi-select)
  const handleToggleExtra = (ext: { name: string; price: number }) => {
    const exists = selectedExtras.find((item) => item.name === ext.name);
    if (exists) {
      setSelectedExtras(selectedExtras.filter((item) => item.name !== ext.name));
    } else {
      setSelectedExtras([...selectedExtras, ext]);
    }
  };

  // Live order calculations
  const calculateSinglePlatePrice = () => {
    let price = 0;
    if (selectedMain) price += selectedMain.price;
    if (selectedProtein) price += selectedProtein.price;
    if (selectedVegetable) price += selectedVegetable.price;
    if (selectedDrink) price += selectedDrink.price;
    selectedExtras.forEach((item) => {
      price += item.price;
    });
    return price;
  };

  const singlePlatePrice = calculateSinglePlatePrice();
  const totalPrice = singlePlatePrice * quantity;

  const handleClearAll = () => {
    setSelectedMain(null);
    setSelectedProtein(null);
    setSelectedVegetable(null);
    setSelectedExtras([]);
    setSelectedDrink(null);
    setQuantity(1);
    setActiveStep(1);
  };

  const handleAddToOrder = () => {
    if (!selectedMain || !selectedProtein || !selectedVegetable || !selectedDrink) {
      const msg = language === 'en'
        ? 'Please complete all 5 steps of your custom meal before adding to order!'
        : 'Tafadhali kamilisha hatua zote 5 za mlo wako maalum kabla ya kuongeza kwenye agizo!';
      alert(msg);
      return;
    }

    onAddCustomMealToCart({
      main: selectedMain,
      protein: selectedProtein,
      vegetable: selectedVegetable,
      extras: selectedExtras,
      drink: selectedDrink,
      totalPrice: singlePlatePrice,
      quantity,
    });

    // Reset Builder
    handleClearAll();
  };

  return (
    <section id="build-meal" className="py-24 bg-cream-50 scroll-mt-16 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Interactive Plate Builder' : 'Kijenzi cha Sahani Maalum'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.builderTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.builderPara}
          </p>
        </div>

        {/* Wizard Layout: Left Active Grid, Right Live Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* LEFT PANEL: STEPS WIZARD AND CHOICES (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-500/10 flex flex-col min-h-[580px]">
            {/* Steps Progress Header */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-8 overflow-x-auto gap-2">
              {steps.map((st) => {
                const isCompleted = activeStep > st.num;
                const isActive = activeStep === st.num;
                return (
                  <button
                    key={st.num}
                    onClick={() => setActiveStep(st.num)}
                    className="flex flex-col items-center flex-1 min-w-[70px] focus:outline-none cursor-pointer group"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isActive
                          ? 'bg-gold-500 text-charcoal-900 ring-4 ring-gold-100'
                          : isCompleted
                          ? 'bg-forest-700 text-white'
                          : 'bg-cream-100 text-gray-400 group-hover:bg-cream-200'
                      }`}
                    >
                      {isCompleted ? <Check className="h-4 w-4" /> : st.num}
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-semibold tracking-wide uppercase mt-2 text-center transition-colors ${
                        isActive ? 'text-gold-600 font-bold' : isCompleted ? 'text-forest-700' : 'text-gray-400'
                      }`}
                    >
                      {st.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selection Grid for current step */}
            <div className="flex-grow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                >
                  {/* Step 1: Mains */}
                  {activeStep === 1 &&
                    mains.map((item) => {
                      const isSelected = selectedMain?.name === item.name;
                      return renderBuilderCard(item, isSelected, setSelectedMain);
                    })}

                  {/* Step 2: Proteins */}
                  {activeStep === 2 &&
                    proteins.map((item) => {
                      const isSelected = selectedProtein?.name === item.name;
                      return renderBuilderCard(item, isSelected, setSelectedProtein);
                    })}

                  {/* Step 3: Vegetables */}
                  {activeStep === 3 &&
                    vegetables.map((item) => {
                      const isSelected = selectedVegetable?.name === item.name;
                      return renderBuilderCard(item, isSelected, setSelectedVegetable);
                    })}

                  {/* Step 4: Extras (Multi Select!) */}
                  {activeStep === 4 &&
                    extras.map((item) => {
                      const isSelected = selectedExtras.some((ex) => ex.name === item.name);
                      return renderBuilderCard(item, isSelected, handleToggleExtra);
                    })}

                  {/* Step 5: Drinks */}
                  {activeStep === 5 &&
                    drinks.map((item) => {
                      const isSelected = selectedDrink?.name === item.name;
                      return renderBuilderCard(item, isSelected, setSelectedDrink);
                    })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stepper Buttons Footer */}
            <div className="flex justify-between items-center mt-12 border-t border-gray-100 pt-6">
              <button
                onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
                disabled={activeStep === 1}
                className="px-5 py-2.5 rounded-lg border border-gray-200 hover:border-gold-500/40 text-gray-500 hover:text-charcoal-900 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-1.5 text-xs sm:text-sm font-semibold cursor-pointer bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
                {language === 'en' ? 'Back' : 'Nyuma'}
              </button>

              <button
                onClick={() => setActiveStep(Math.min(5, activeStep + 1))}
                disabled={activeStep === 5}
                className="px-5 py-2.5 rounded-lg bg-charcoal-900 hover:bg-gold-500 hover:text-charcoal-900 text-white disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-1.5 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                {language === 'en' ? 'Next Step' : 'Mbele'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* RIGHT PANEL: LIVE ORDER SUMMARY (Spans 1 column) */}
          <div className="bg-charcoal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gold-500/20 flex flex-col justify-between sticky top-28 min-h-[500px]">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="font-sans font-bold text-lg text-white flex items-center gap-2">
                  <ListPlus className="h-5 w-5 text-gold-500" />
                  {language === 'en' ? 'Live Custom Plate' : 'Sahani ya Sasa'}
                </span>
                <button
                  onClick={handleClearAll}
                  className="p-1.5 rounded-md hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
                  title="Reset Plate"
                >
                  <RotateCcw className="h-4 w-4 text-gold-500" />
                </button>
              </div>

              {/* Selections List */}
              <div className="space-y-4 text-sm font-light">
                {/* Main */}
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span className="text-gray-400">{language === 'en' ? '1. Main Base:' : '1. Msingi:'}</span>
                  <span className="font-semibold text-gold-500 text-right max-w-[150px] truncate">
                    {selectedMain ? `${getTranslatedNameAndDesc(selectedMain).name} (${t.menuPrice} ${selectedMain.price})` : (language === 'en' ? '— Choose Main —' : '— Chagua Msingi —')}
                  </span>
                </div>

                {/* Protein */}
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span className="text-gray-400">{language === 'en' ? '2. Protein:' : '2. Protini:'}</span>
                  <span className="font-semibold text-gold-500 text-right max-w-[150px] truncate">
                    {selectedProtein ? `${getTranslatedNameAndDesc(selectedProtein).name} (${t.menuPrice} ${selectedProtein.price})` : (language === 'en' ? '— Choose Protein —' : '— Chagua Protini —')}
                  </span>
                </div>

                {/* Vegetable */}
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span className="text-gray-400">{language === 'en' ? '3. Greens:' : '3. Mboga:'}</span>
                  <span className="font-semibold text-gold-500 text-right max-w-[150px] truncate">
                    {selectedVegetable ? `${getTranslatedNameAndDesc(selectedVegetable).name} (${t.menuPrice} ${selectedVegetable.price})` : (language === 'en' ? '— Choose Greens —' : '— Chagua Mboga —')}
                  </span>
                </div>

                {/* Extras */}
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span className="text-gray-400">{language === 'en' ? '4. Selected Extras:' : '4. Nyongeza:'}</span>
                  <div className="text-right flex flex-col items-end shrink-0">
                    {selectedExtras.length === 0 ? (
                      <span className="font-semibold text-gray-500">{language === 'en' ? 'None' : 'Hakuna'}</span>
                    ) : (
                      selectedExtras.map((ex) => (
                        <span key={ex.name} className="font-semibold text-gold-500 block text-xs">
                          {getTranslatedNameAndDesc(ex).name} (+{t.menuPrice} {ex.price})
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Drink */}
                <div className="flex justify-between border-b border-white/5 pb-2.5">
                  <span className="text-gray-400">{language === 'en' ? '5. Drink Option:' : '5. Kinywaji:'}</span>
                  <span className="font-semibold text-gold-500 text-right max-w-[150px] truncate">
                    {selectedDrink ? `${getTranslatedNameAndDesc(selectedDrink).name} (${t.menuPrice} ${selectedDrink.price})` : (language === 'en' ? '— Choose Drink —' : '— Chagua Kinywaji —')}
                  </span>
                </div>
              </div>
            </div>

            {/* Total and Add to Cart Section */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400 text-sm">{language === 'en' ? 'Plate Quantity:' : 'Kiasi cha Sahani:'}</span>
                <div className="flex items-center gap-3 bg-white/10 p-1.5 rounded-lg border border-white/5">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors cursor-pointer text-white border-none"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="font-bold text-sm text-white px-1.5">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors cursor-pointer text-white border-none"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="text-gray-400 text-sm">{language === 'en' ? 'Custom Meal Total:' : 'Jumla ya Sahani:'}</span>
                <span className="text-2xl sm:text-3xl font-sans font-bold text-gold-500">
                  {t.menuPrice} {totalPrice.toLocaleString()}
                </span>
              </div>

              <button
                onClick={handleAddToOrder}
                disabled={!selectedMain || !selectedProtein || !selectedVegetable || !selectedDrink}
                className="w-full py-4 bg-gold-500 hover:bg-gold-600 text-charcoal-900 disabled:opacity-30 disabled:pointer-events-none font-bold rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm tracking-wider"
              >
                <ShoppingBag className="h-4 w-4" />
                {t.builderBtnAddCart}
              </button>
            </div>

          </div>

        </div>

      </div>

      <AnimatePresence>
        {detailOption && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setDetailOption(null)}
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
                  src={detailOption.img}
                  alt={getTranslatedNameAndDesc(detailOption).name}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="600"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setDetailOption(null)}
                  className="absolute top-4 right-4 rounded-full bg-black/70 text-white p-2 hover:bg-black/80 focus:outline-none"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-charcoal-900">
                      {getTranslatedNameAndDesc(detailOption).name}
                    </h3>
                    <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                      {getTranslatedNameAndDesc(detailOption).desc}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cream-50 border border-gold-500/20 px-4 py-3 text-sm font-semibold text-charcoal-900">
                    {language === 'en' ? 'Price' : 'Bei'}: {t.menuPrice} {detailOption.price}
                  </div>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-3xl bg-cream-50 p-5 border border-gold-100">
                    <p className="text-sm font-bold text-charcoal-900 uppercase tracking-wide mb-3">
                      {language === 'en' ? 'Ingredients' : 'Viungo'}
                    </p>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {getBuilderItemDetails(detailOption).ingredients}
                    </p>
                  </div>

                  <div className="rounded-3xl bg-cream-50 p-5 border border-gold-100">
                    <p className="text-sm font-bold text-charcoal-900 uppercase tracking-wide mb-3">
                      {language === 'en' ? 'Body Benefits' : 'Manufaa kwa Mwili'}
                    </p>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {getBuilderItemDetails(detailOption).benefits}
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
