/* Shop hours by weekday (0 = Sunday): [opens, closes] in 24-hour time */
const shopHours = { 0: [7, 17], 1: [6, 19], 2: [6, 19], 3: [6, 19], 4: [6, 19], 5: [6, 19], 6: [6, 19] };

const formatPrice = (n) => `₱${Number(n).toFixed(0)}`;
const getByCategory = (list, cat) => (cat === "All" ? list : list.filter((o) => o.category === cat));
const isOpenNow = (hours, now = new Date()) => {
  const h = hours[now.getDay()];
  const t = now.getHours() + now.getMinutes() / 60;
  return Boolean(h) && t >= h[0] && t < h[1];
};
const search = (list, term) => {
  const t = term.trim().toLowerCase();
  return t ? list.filter((o) => [o.name, o.category, o.detail, ...o.tags].join(" ").toLowerCase().includes(t)) : list;
};
const sortBy = (list, key) => [...list].sort((a, b) => (key === "price" ? a.price - b.price : a.name.localeCompare(b.name)));
const countByCategory = (list) => list.reduce((acc, o) => ({ ...acc, [o.category]: (acc[o.category] || 0) + 1 }), {});
const findByName = (list, name) => list.find((o) => o.name.toLowerCase() === name.toLowerCase());

/* Offerings (Activity 13). The page loads the same data from data/offerings.json (Activity 17). */
const offerings = [
  {
    "name": "Classic Pandesal",
    "category": "Bread",
    "price": 25,
    "detail": "Six soft rolls, baked every morning at 6 am.",
    "image": "images/item-pastry.jpg",
    "alt": "Pandesal rolls in a basket",
    "tags": [
      "pandesal",
      "breakfast"
    ]
  },
  {
    "name": "Cheese Pandesal",
    "category": "Bread",
    "price": 45,
    "detail": "Soft rolls with a golden, cheesy top.",
    "image": "images/gallery-1.jpg",
    "alt": "Plate of golden pandesal rolls",
    "tags": [
      "cheese",
      "pandesal"
    ]
  },
  {
    "name": "Banana Loaf",
    "category": "Bread",
    "price": 120,
    "detail": "Moist loaf made with local bananas.",
    "image": "images/item-bread.jpg",
    "alt": "Sliced banana loaf on a plate",
    "tags": [
      "banana",
      "loaf"
    ]
  },
  {
    "name": "Fresh White Loaf",
    "category": "Bread",
    "price": 110,
    "detail": "Soft sandwich loaf, best with butter.",
    "image": "images/gallery-2.jpg",
    "alt": "Sliced white loaf with a bowl of butter",
    "tags": [
      "loaf",
      "butter"
    ]
  },
  {
    "name": "Baguette",
    "category": "Bread",
    "price": 80,
    "detail": "Crusty outside, soft inside. Baked in the afternoon.",
    "image": "images/gallery-7.jpg",
    "alt": "Two baguettes on a wooden board",
    "tags": [
      "baguette",
      "crusty"
    ]
  },
  {
    "name": "Chocolate Chip Cookies",
    "category": "Pastry",
    "price": 90,
    "detail": "Chewy cookies with dark chocolate chips. Pack of four.",
    "image": "images/gallery-6.jpg",
    "alt": "Chocolate chip cookies",
    "tags": [
      "cookie",
      "chocolate"
    ]
  },
  {
    "name": "Strawberry Cupcake",
    "category": "Pastry",
    "price": 75,
    "detail": "Vanilla cupcake with a strawberry jam center.",
    "image": "images/gallery-8.jpg",
    "alt": "Strawberry cupcake with a bite taken out",
    "tags": [
      "cupcake",
      "strawberry"
    ]
  },
  {
    "name": "Chocolate Fudge Cake",
    "category": "Pastry",
    "price": 130,
    "detail": "Rich two-layer cake, sold by the slice.",
    "image": "images/gallery-5.jpg",
    "alt": "Chocolate layer cake with a slice cut out",
    "tags": [
      "cake",
      "chocolate"
    ]
  },
  {
    "name": "Brewed Coffee",
    "category": "Coffee",
    "price": 70,
    "detail": "Locally roasted beans, served hot.",
    "image": "images/item-coffee.jpg",
    "alt": "Cup of steaming black coffee with coffee beans",
    "tags": [
      "coffee",
      "hot"
    ]
  },
  {
    "name": "Espresso",
    "category": "Coffee",
    "price": 80,
    "detail": "A strong, smooth shot pulled to order.",
    "image": "images/gallery-3.jpg",
    "alt": "Glass cup of espresso with coffee beans",
    "tags": [
      "espresso",
      "strong"
    ]
  },
  {
    "name": "Classic Milk Tea",
    "category": "Milk tea",
    "price": 85,
    "detail": "Black tea with milk and tapioca pearls. Choose your sugar level.",
    "image": "images/item-tea.jpg",
    "alt": "Milk tea with tapioca pearls in a clear cup",
    "tags": [
      "milk tea",
      "pearls"
    ]
  },
  {
    "name": "Brown Sugar Pearl Milk Tea",
    "category": "Milk tea",
    "price": 115,
    "detail": "Fresh milk over brown sugar syrup and warm pearls.",
    "image": "images/gallery-4.jpg",
    "alt": "Two milk tea drinks with tapioca pearls",
    "tags": [
      "pearls",
      "brown sugar"
    ]
  }
];
