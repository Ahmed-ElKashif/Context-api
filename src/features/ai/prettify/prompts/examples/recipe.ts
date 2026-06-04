export const instructions = `
- Ingredients and materials MUST be bulletItems.
- Step-by-step instructions MUST be numberedItems.
- Metadata (prep time, servings) should be bulletItems in an Overview section.
`;

export const example = [
  {
    "heading": "Classic Spaghetti Carbonara",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "bulletItems": [
      "<b>Prep Time:</b> 15 mins",
      "<b>Cook Time:</b> 15 mins",
      "<b>Total Time:</b> 30 mins",
      "<b>Servings:</b> 4",
      "<b>Difficulty:</b> Easy"
    ]
  },
  {
    "heading": "Equipment Needed",
    "level": 2,
    "bulletItems": [
      "Large pasta pot",
      "Large skillet or frying pan",
      "Mixing bowl",
      "Whisk"
    ]
  },
  {
    "heading": "Ingredients",
    "level": 2,
    "bulletItems": [
      "400g spaghetti",
      "200g guanciale or thick-cut pancetta, diced",
      "4 large fresh eggs",
      "100g Pecorino Romano, freshly grated",
      "50g Parmigiano-Reggiano, freshly grated",
      "Freshly ground black pepper, to taste",
      "Salt for pasta water"
    ]
  },
  {
    "heading": "Instructions",
    "level": 2,
    "numberedItems": [
      "<b>Boil Pasta:</b> Bring a large pot of heavily salted water to a rolling boil. Add pasta and cook until al dente.",
      "<b>Fry Meat:</b> While pasta cooks, heat a large skillet over medium heat. Fry the guanciale until crispy and the fat has rendered out (about 5-7 minutes). Remove from heat.",
      "<b>Prep Sauce:</b> In a medium bowl, whisk together the eggs, grated cheeses, and a generous amount of black pepper until it forms a thick paste.",
      "<b>Drain:</b> Drain the pasta, reserving at least 1 cup of the starchy pasta water.",
      "<b>Combine:</b> Immediately toss the hot pasta into the skillet with the guanciale. Stir well to coat the pasta in the fat.",
      "<b>Emulsify:</b> Pour the egg and cheese mixture over the pasta. Toss vigorously and continuously, adding small splashes of the reserved pasta water until a creamy, silky sauce forms. <i>Do NOT do this over direct heat, or the eggs will scramble.</i>"
    ]
  },
  {
    "heading": "Chef's Tips",
    "level": 2,
    "bulletItems": [
      "<b>Cream:</b> Never add cream. Traditional Carbonara gets its creaminess entirely from the emulsion of starchy water, egg, and cheese.",
      "<b>Substitutes:</b> If you cannot find guanciale, thick-cut bacon is an acceptable substitute, though less traditional."
    ]
  }
];
