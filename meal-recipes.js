// Curated Nutritional Recipes for AI Meal Planner & Meal Swapper

const RECIPE_DATABASE = [
  // =================== BREAKFAST ===================
  {
    id: "bf_1",
    title: "Power Protein Oatmeal Bowl",
    category: "breakfast",
    diets: ["high-protein", "balanced", "vegetarian"],
    calories: 420,
    protein: 34,
    carbs: 52,
    fat: 9,
    fiber: 8,
    prepTime: "5 mins",
    cookTime: "5 mins",
    imageEmoji: "🥣",
    ingredients: [
      { name: "Rolled Oats", amount: "60g", calories: 227 },
      { name: "Whey Protein Powder (Vanilla)", amount: "1 scoop (32g)", calories: 120 },
      { name: "Fresh Blueberries", amount: "1/2 cup (75g)", calories: 43 },
      { name: "Cinnamon & Honey drizzle", amount: "1 tsp (7g)", calories: 21 },
      { name: "Water / Unsweetened Almond Milk", amount: "1 cup (240ml)", calories: 9 }
    ],
    instructions: "Cook oats with water or almond milk until creamy. Remove from heat, stir in whey protein and cinnamon, and top with fresh blueberries."
  },
  {
    id: "bf_2",
    title: "Avocado & Poached Eggs on Sourdough",
    category: "breakfast",
    diets: ["balanced", "mediterranean", "vegetarian"],
    calories: 410,
    protein: 19,
    carbs: 32,
    fat: 23,
    fiber: 7,
    prepTime: "8 mins",
    cookTime: "5 mins",
    imageEmoji: "🥑",
    ingredients: [
      { name: "Whole Grain Sourdough Toast", amount: "1 thick slice (45g)", calories: 115 },
      { name: "Eggs (Poached or Boiled)", amount: "2 large eggs (100g)", calories: 143 },
      { name: "Ripe Avocado", amount: "1/2 medium (80g)", calories: 128 },
      { name: "Chili flakes, lemon juice & sea salt", amount: "pinch", calories: 5 },
      { name: "Cherry Tomatoes", amount: "4 pieces (40g)", calories: 19 }
    ],
    instructions: "Toast bread until golden. Mash avocado with lemon juice, salt, and pepper. Spread on toast, top with poached eggs and chili flakes."
  },
  {
    id: "bf_3",
    title: "Keto Smoked Salmon & Cream Cheese Scramble",
    category: "breakfast",
    diets: ["keto", "high-protein", "low-carb"],
    calories: 440,
    protein: 32,
    carbs: 3,
    fat: 33,
    fiber: 0.5,
    prepTime: "5 mins",
    cookTime: "5 mins",
    imageEmoji: "🍳",
    ingredients: [
      { name: "Whole Eggs", amount: "3 large eggs", calories: 215 },
      { name: "Smoked Atlantic Salmon", amount: "60g", calories: 105 },
      { name: "Cream Cheese / Goat Cheese", amount: "2 tbsp (30g)", calories: 95 },
      { name: "Butter for pan", amount: "1 tsp (5g)", calories: 36 },
      { name: "Fresh Chives & Dill", amount: "1 tbsp", calories: 2 }
    ],
    instructions: "Whisk eggs with herbs. Melt butter over low-medium heat, gently scramble eggs until soft, fold in smoked salmon pieces and cream cheese."
  },
  {
    id: "bf_4",
    title: "Greek Yogurt Berry Crunch Parfait",
    category: "breakfast",
    diets: ["high-protein", "balanced", "mediterranean", "vegetarian"],
    calories: 360,
    protein: 28,
    carbs: 42,
    fat: 8,
    fiber: 6,
    prepTime: "4 mins",
    cookTime: "0 mins",
    imageEmoji: "🫐",
    ingredients: [
      { name: "0% Nonfat Greek Yogurt", amount: "1 cup (220g)", calories: 130 },
      { name: "Mixed Berries (Strawberries/Blueberries)", amount: "1 cup (150g)", calories: 75 },
      { name: "Low-Sugar Granola / Crushed Almonds", amount: "30g", calories: 125 },
      { name: "Pure Honey", amount: "1 tsp (7g)", calories: 21 }
    ],
    instructions: "Layer Greek yogurt, fresh berries, and crispy almonds or granola in a bowl. Drizzle lightly with honey."
  },
  {
    id: "bf_5",
    title: "Vegan Tofu Scramble & Roasted Veggies",
    category: "breakfast",
    diets: ["vegan", "vegetarian", "low-carb", "high-protein"],
    calories: 340,
    protein: 24,
    carbs: 18,
    fat: 19,
    fiber: 6,
    prepTime: "5 mins",
    cookTime: "8 mins",
    imageEmoji: "🌱",
    ingredients: [
      { name: "Firm Tofu (Crumbled)", amount: "180g", calories: 150 },
      { name: "Baby Spinach & Mushrooms", amount: "1 cup (80g)", calories: 28 },
      { name: "Nutritional Yeast & Turmeric", amount: "1 tbsp (10g)", calories: 40 },
      { name: "Olive Oil", amount: "1 tbsp (14g)", calories: 119 }
    ],
    instructions: "Crumble tofu into hot skillet with olive oil, turmeric, and nutritional yeast for savory golden color. Toss in baby spinach and sliced mushrooms."
  },

  // =================== LUNCH ===================
  {
    id: "lu_1",
    title: "Mediterranean Grilled Chicken & Quinoa Bowl",
    category: "lunch",
    diets: ["high-protein", "balanced", "mediterranean"],
    calories: 540,
    protein: 48,
    carbs: 52,
    fat: 14,
    fiber: 7,
    prepTime: "10 mins",
    cookTime: "12 mins",
    imageEmoji: "🥗",
    ingredients: [
      { name: "Grilled Chicken Breast", amount: "180g", calories: 297 },
      { name: "Cooked Quinoa", amount: "3/4 cup (140g)", calories: 168 },
      { name: "Cucumber & Cherry Tomatoes", amount: "1 cup diced (120g)", calories: 25 },
      { name: "Kalamata Olives", amount: "5 olives (20g)", calories: 35 },
      { name: "Extra Virgin Olive Oil & Lemon", amount: "1 tsp (5ml)", calories: 44 }
    ],
    instructions: "Season chicken with oregano and garlic; grill until juicy (165°F). Assemble bowl with fluffy quinoa, sliced cucumbers, tomatoes, olives, and sliced chicken. Squeeze lemon."
  },
  {
    id: "lu_2",
    title: "Salmon, Avocado & Brown Rice Power Bowl",
    category: "lunch",
    diets: ["balanced", "mediterranean", "high-protein"],
    calories: 580,
    protein: 42,
    carbs: 48,
    fat: 23,
    fiber: 8,
    prepTime: "8 mins",
    cookTime: "10 mins",
    imageEmoji: "🍣",
    ingredients: [
      { name: "Pan-Seared Salmon Fillet", amount: "160g", calories: 332 },
      { name: "Cooked Brown Rice", amount: "3/4 cup (145g)", calories: 178 },
      { name: "Fresh Avocado", amount: "1/4 fruit (40g)", calories: 64 },
      { name: "Steamed Edamame", amount: "1/4 cup (40g)", calories: 48 },
      { name: "Low-Sodium Soy Sauce & Sesame Seeds", amount: "1 tbsp", calories: 20 }
    ],
    instructions: "Sear salmon skin-side down for 5 mins, flip for 3 mins. Place over brown rice with avocado slices, edamame, and drizzle light soy sauce."
  },
  {
    id: "lu_3",
    title: "Keto Double Turkey & Bacon Lettuce Wraps",
    category: "lunch",
    diets: ["keto", "low-carb", "high-protein"],
    calories: 490,
    protein: 45,
    carbs: 5,
    fat: 32,
    fiber: 2,
    prepTime: "6 mins",
    cookTime: "5 mins",
    imageEmoji: "🥬",
    ingredients: [
      { name: "Roasted Turkey Breast Slices", amount: "180g", calories: 243 },
      { name: "Crispy Turkey/Pork Bacon", amount: "2 strips (25g)", calories: 95 },
      { name: "Cheddar Cheese Slices", amount: "30g", calories: 120 },
      { name: "Crisp Romaine / Butterhead Lettuce Leaves", amount: "4 large leaves", calories: 10 },
      { name: "Dijon Mustard or Mayo", amount: "1 tbsp (15g)", calories: 50 }
    ],
    instructions: "Lay out wide lettuce leaves. Layer deli turkey, crisp bacon, cheddar slice, and touch of mustard. Roll tightly into crunchy wraps."
  },
  {
    id: "lu_4",
    title: "Fiesta Black Bean & Tofu Burrito Bowl",
    category: "lunch",
    diets: ["vegan", "vegetarian", "balanced"],
    calories: 510,
    protein: 26,
    carbs: 72,
    fat: 14,
    fiber: 15,
    prepTime: "10 mins",
    cookTime: "10 mins",
    imageEmoji: "🌯",
    ingredients: [
      { name: "Black Beans (Rinsed)", amount: "3/4 cup (130g)", calories: 170 },
      { name: "Spiced Sautéed Tofu Cubes", amount: "140g", calories: 125 },
      { name: "Jasmine White Rice", amount: "1/2 cup (80g)", calories: 105 },
      { name: "Corn & Roasted Red Bell Peppers", amount: "1/2 cup (75g)", calories: 60 },
      { name: "Fresh Salsa & Guacamole", amount: "2 tbsp each (50g)", calories: 65 }
    ],
    instructions: "Sauté tofu with cumin and paprika. Build bowl with rice, black beans, warm corn, peppers, tofu, and top with chunky fresh salsa."
  },

  // =================== DINNER ===================
  {
    id: "di_1",
    title: "Lean Sirloin Steak with Roasted Sweet Potato & Asparagus",
    category: "dinner",
    diets: ["high-protein", "balanced"],
    calories: 560,
    protein: 52,
    carbs: 38,
    fat: 19,
    fiber: 6,
    prepTime: "10 mins",
    cookTime: "15 mins",
    imageEmoji: "🥩",
    ingredients: [
      { name: "Lean Beef Sirloin Steak", amount: "200g raw / 160g cooked", calories: 340 },
      { name: "Baked Sweet Potato Wedges", amount: "150g", calories: 135 },
      { name: "Grilled Asparagus Spears", amount: "1 cup (135g)", calories: 27 },
      { name: "Olive oil spray & Garlic herb butter", amount: "1 tsp (5g)", calories: 38 }
    ],
    instructions: "Preheat skillet to high. Sear steak 3-4 mins per side for medium-rare, rest 5 mins. Serve with oven-roasted sweet potato wedges and tender asparagus."
  },
  {
    id: "di_2",
    title: "Crispy Air-Fried Chicken Breast with Broccoli Mash",
    category: "dinner",
    diets: ["high-protein", "low-carb", "keto"],
    calories: 480,
    protein: 56,
    carbs: 12,
    fat: 22,
    fiber: 5,
    prepTime: "8 mins",
    cookTime: "15 mins",
    imageEmoji: "🍗",
    ingredients: [
      { name: "Chicken Breast", amount: "220g", calories: 363 },
      { name: "Steamed Broccoli & Cauliflower florets", amount: "2 cups (200g)", calories: 60 },
      { name: "Parmesan Cheese (Grated)", amount: "2 tbsp (15g)", calories: 65 },
      { name: "Olive Oil for cooking", amount: "1/2 tbsp (7g)", calories: 60 }
    ],
    instructions: "Air fry or bake chicken seasoned with garlic, smoked paprika, and sea salt at 400°F (200°C) for 15 mins. Mash steamed florets with parmesan and black pepper."
  },
  {
    id: "di_3",
    title: "Baked Cod / White Fish in Mediterranean Herb Sauce",
    category: "dinner",
    diets: ["mediterranean", "high-protein", "low-carb"],
    calories: 420,
    protein: 44,
    carbs: 14,
    fat: 18,
    fiber: 4,
    prepTime: "10 mins",
    cookTime: "15 mins",
    imageEmoji: "🐟",
    ingredients: [
      { name: "Fresh Atlantic Cod Fillet", amount: "220g", calories: 185 },
      { name: "Crushed Tomatoes & Garlic sauce", amount: "1/2 cup (120g)", calories: 45 },
      { name: "Extra Virgin Olive Oil", amount: "1 tbsp (14g)", calories: 119 },
      { name: "Zucchini Noodles / Roasted Veggies", amount: "1.5 cups (150g)", calories: 35 },
      { name: "Kalamata Olives & Capers", amount: "1 tbsp", calories: 36 }
    ],
    instructions: "Place cod fillets in baking dish with crushed tomatoes, garlic, capers, olives, and olive oil. Bake at 375°F (190°C) for 15 mins until flaky. Serve over warm zucchini noodles."
  },
  {
    id: "di_4",
    title: "Lentil, Spinach & Chickpea Coconut Curry",
    category: "dinner",
    diets: ["vegan", "vegetarian", "balanced"],
    calories: 490,
    protein: 21,
    carbs: 64,
    fat: 16,
    fiber: 14,
    prepTime: "10 mins",
    cookTime: "20 mins",
    imageEmoji: "🍛",
    ingredients: [
      { name: "Cooked Brown Lentils & Chickpeas", amount: "1 cup (180g)", calories: 230 },
      { name: "Light Coconut Milk", amount: "1/2 cup (120ml)", calories: 75 },
      { name: "Baby Spinach", amount: "2 cups (60g)", calories: 14 },
      { name: "Basmati Rice (Cooked)", amount: "1/2 cup (80g)", calories: 105 },
      { name: "Curry Spices, Ginger, Garlic", amount: "1 tbsp", calories: 20 },
      { name: "Olive oil", amount: "1 tsp (5g)", calories: 45 }
    ],
    instructions: "Sauté ginger, garlic, and curry paste in oil. Stir in lentils, chickpeas, and coconut milk; simmer for 10 minutes. Stir in fresh spinach until wilted. Serve with basmati rice."
  },

  // =================== SNACKS ===================
  {
    id: "sn_1",
    title: "Greek Yogurt & Raw Almonds Power Cup",
    category: "snack",
    diets: ["high-protein", "keto", "balanced", "mediterranean", "vegetarian"],
    calories: 220,
    protein: 19,
    carbs: 9,
    fat: 12,
    fiber: 3,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🥜",
    ingredients: [
      { name: "0% Greek Yogurt", amount: "150g", calories: 88 },
      { name: "Raw Whole Almonds", amount: "15 nuts (18g)", calories: 105 },
      { name: "Dash of Cinnamon", amount: "pinch", calories: 2 }
    ],
    instructions: "Mix Greek yogurt with cinnamon, top with crunchy almonds for sustained satiety and steady energy."
  },
  {
    id: "sn_2",
    title: "Apple Slices with Natural Peanut Butter",
    category: "snack",
    diets: ["balanced", "vegan", "vegetarian"],
    calories: 215,
    protein: 5,
    carbs: 27,
    fat: 11,
    fiber: 5,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🍏",
    ingredients: [
      { name: "Crisp Red or Green Apple", amount: "1 medium (160g)", calories: 83 },
      { name: "Natural Peanut Butter (No added sugar)", amount: "1 tbsp (16g)", calories: 94 },
      { name: "Chia seeds (optional)", amount: "1 tsp (4g)", calories: 20 }
    ],
    instructions: "Slice apple thinly and dip directly into creamy peanut butter. Great balance of slow-digesting carbs and healthy fats."
  },
  {
    id: "sn_3",
    title: "Two Boiled Eggs with Sea Salt & Paprika",
    category: "snack",
    diets: ["high-protein", "keto", "low-carb", "mediterranean", "vegetarian"],
    calories: 145,
    protein: 13,
    carbs: 1,
    fat: 10,
    fiber: 0,
    prepTime: "1 min",
    cookTime: "0 mins",
    imageEmoji: "🥚",
    ingredients: [
      { name: "Hard Boiled Large Eggs", amount: "2 eggs (100g)", calories: 143 },
      { name: "Flaky sea salt & smoked paprika", amount: "pinch", calories: 2 }
    ],
    instructions: "Peel eggs, cut in half, dust with sea salt and smoked paprika. Simple, highly bioavailable protein."
  },
  {
    id: "sn_4",
    title: "Whey Protein & Banana Quick Shake",
    category: "snack",
    diets: ["high-protein", "balanced", "vegetarian"],
    calories: 240,
    protein: 26,
    carbs: 29,
    fat: 2.5,
    fiber: 3,
    prepTime: "2 mins",
    cookTime: "0 mins",
    imageEmoji: "🥤",
    ingredients: [
      { name: "Whey Protein Powder", amount: "1 scoop (30g)", calories: 115 },
      { name: "Ripe Banana", amount: "1 medium (115g)", calories: 102 },
      { name: "Ice & Cold Water / Almond Milk", amount: "1.5 cups", calories: 15 }
    ],
    instructions: "Blend whey protein, sliced banana, and cold ice water for 30 seconds until frothy."
  }
];

if (typeof window !== "undefined") {
  window.RECIPE_DATABASE = RECIPE_DATABASE;
}
