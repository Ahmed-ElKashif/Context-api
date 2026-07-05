export const instructions = `
- Ingredients and materials MUST be bulletItems.
- Step-by-step instructions MUST be numberedItems.
- Metadata (prep time, servings) should be formatted as a Markdown table or bulletItems using **bold** tags.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Classic Spaghetti Carbonara"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "table",
    "headers": [
      "Detail",
      "Duration/Amount"
    ],
    "rows": [
      [
        "**Prep Time**",
        "15 mins"
      ],
      [
        "**Cook Time**",
        "15 mins"
      ],
      [
        "**Total Time**",
        "30 mins"
      ],
      [
        "**Servings**",
        "4"
      ],
      [
        "**Difficulty**",
        "Easy"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Equipment Needed"
  },
  {
    "type": "bullet_list_item",
    "text": "Large pasta pot"
  },
  {
    "type": "bullet_list_item",
    "text": "Large skillet or frying pan"
  },
  {
    "type": "bullet_list_item",
    "text": "Mixing bowl"
  },
  {
    "type": "bullet_list_item",
    "text": "Whisk"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Ingredients"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "bullet_list_item",
    "text": "400g spaghetti"
  },
  {
    "type": "bullet_list_item",
    "text": "200g guanciale or thick-cut pancetta, diced"
  },
  {
    "type": "bullet_list_item",
    "text": "4 large fresh eggs"
  },
  {
    "type": "bullet_list_item",
    "text": "100g Pecorino Romano, freshly grated"
  },
  {
    "type": "bullet_list_item",
    "text": "50g Parmigiano-Reggiano, freshly grated"
  },
  {
    "type": "bullet_list_item",
    "text": "Freshly ground black pepper, to taste"
  },
  {
    "type": "bullet_list_item",
    "text": "Salt for pasta water"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Instructions"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "numbered_list_item",
    "text": "**Boil Pasta:** Bring a large pot of heavily salted water to a rolling boil. Add pasta and cook until al dente."
  },
  {
    "type": "numbered_list_item",
    "text": "**Fry Meat:** While pasta cooks, heat a large skillet over medium heat. Fry the guanciale until crispy and the fat has rendered out (about 5-7 minutes). Remove from heat."
  },
  {
    "type": "numbered_list_item",
    "text": "**Prep Sauce:** In a medium bowl, whisk together the eggs, grated cheeses, and a generous amount of black pepper until it forms a thick paste."
  },
  {
    "type": "numbered_list_item",
    "text": "**Drain:** Drain the pasta, reserving at least 1 cup of the starchy pasta water."
  },
  {
    "type": "numbered_list_item",
    "text": "**Combine:** Immediately toss the hot pasta into the skillet with the guanciale. Stir well to coat the pasta in the fat."
  },
  {
    "type": "numbered_list_item",
    "text": "**Emulsify:** Pour the egg and cheese mixture over the pasta. Toss vigorously and continuously, adding small splashes of the reserved pasta water until a creamy, silky sauce forms. *> Note: Do NOT do this over direct heat, or the eggs will scramble.*"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Chef's Tips"
  },
  {
    "type": "bullet_list_item",
    "text": "Cream:** Never add cream. Traditional Carbonara gets its creaminess entirely from the emulsion of starchy water, egg, and cheese."
  },
  {
    "type": "bullet_list_item",
    "text": "**Substitutes:** If you cannot find guanciale, thick-cut bacon is an acceptable substitute, though less traditional."
  }
];

