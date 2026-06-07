export const instructions = `
- Ingredients and materials MUST be bulletItems.
- Step-by-step instructions MUST be numberedItems.
- Metadata (prep time, servings) should be formatted as a Markdown table or bulletItems using **bold** tags.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Classic Spaghetti Carbonara",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "| Detail | Duration/Amount |\n| --- | --- |\n| **Prep Time** | 15 mins |\n| **Cook Time** | 15 mins |\n| **Total Time** | 30 mins |\n| **Servings** | 4 |\n| **Difficulty** | Easy |"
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
    "content": "---\n",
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
    "content": "---\n",
    "numberedItems": [
      "1. **Boil Pasta:** Bring a large pot of heavily salted water to a rolling boil. Add pasta and cook until al dente.",
      "2. **Fry Meat:** While pasta cooks, heat a large skillet over medium heat. Fry the guanciale until crispy and the fat has rendered out (about 5-7 minutes). Remove from heat.",
      "3. **Prep Sauce:** In a medium bowl, whisk together the eggs, grated cheeses, and a generous amount of black pepper until it forms a thick paste.",
      "4. **Drain:** Drain the pasta, reserving at least 1 cup of the starchy pasta water.",
      "5. **Combine:** Immediately toss the hot pasta into the skillet with the guanciale. Stir well to coat the pasta in the fat.",
      "6. **Emulsify:** Pour the egg and cheese mixture over the pasta. Toss vigorously and continuously, adding small splashes of the reserved pasta water until a creamy, silky sauce forms. *> Note: Do NOT do this over direct heat, or the eggs will scramble.*"
    ]
  },
  {
    "heading": "Chef's Tips",
    "level": 2,
    "bulletItems": [
      "**Cream:** Never add cream. Traditional Carbonara gets its creaminess entirely from the emulsion of starchy water, egg, and cheese.",
      "**Substitutes:** If you cannot find guanciale, thick-cut bacon is an acceptable substitute, though less traditional."
    ]
  }
];

