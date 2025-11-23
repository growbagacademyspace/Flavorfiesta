const CATEGORIES = [
  { name: 'Burger', type: 'Main Course' },
  { name: 'Pizza', type: 'Main Course' },
  { name: 'Sushi', type: 'Main Course' },
  { name: 'Pasta', type: 'Main Course' },
  { name: 'Salad', type: 'Appetizer' },
  { name: 'Dessert', type: 'Dessert' },
  { name: 'Drink', type: 'Beverage' },
  { name: 'Steak', type: 'Main Course' },
  { name: 'Seafood', type: 'Main Course' },
  { name: 'Taco', type: 'Main Course' }
];

const ADJECTIVES = ['Spicy', 'Cheesy', 'Crispy', 'Fresh', 'Savory', 'Sweet', 'Grilled', 'Roasted', 'Supreme', 'Ultimate', 'Classic', 'Double', 'Triple', 'Golden', 'Loaded'];
const NOUNS = ['Delight', 'Feast', 'Combo', 'Special', 'Supreme', 'Bite', 'Crunch', 'Platter', 'Bowl', 'Stack', 'Meltdown', 'Surprise'];

// Helper to generate a random number between min and max
const random = (min, max, decimals = 0) => {
  const val = Math.random() * (max - min) + min;
  return Number(val.toFixed(decimals));
};

const generateFoods = (count) => {
  const foods = [];
  
  for (let i = 1; i <= count; i++) {
    const categoryObj = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    
    // Unique name generation
    const name = `${adj} ${categoryObj.name} ${noun}`;
    
    // Generate a consistent random image based on ID
    const image = `https://picsum.photos/seed/food${i}/400/300`;

    // Generate random dietary tags
    const dietary = [];
    if (Math.random() > 0.7) dietary.push('Vegetarian');
    if (dietary.includes('Vegetarian') && Math.random() > 0.5) dietary.push('Vegan');
    if (Math.random() > 0.8) dietary.push('Gluten-Free');

    foods.push({
      id: i.toString(),
      name: name,
      category: categoryObj.name,
      courseType: categoryObj.type,
      dietary: dietary,
      image: image,
      price: random(5, 50, 2),
      rating: random(3.5, 5.0, 1),
      description: `A delicious ${adj.toLowerCase()} ${categoryObj.name.toLowerCase()} prepared with fresh ingredients. This ${noun.toLowerCase()} is a customer favorite, featuring a perfect blend of flavors that will satisfy your cravings.`,
    });
  }
  return foods;
};

// Generate 120 items
export const foodData = generateFoods(120);