/**
 * Default product catalogue (sample data — fully editable in /admin).
 *
 * colour objects use { name, hex } so the product page can render swatches.
 * bestSeller / isNew drive the homepage and collections filters.
 * visible: false hides a product from the storefront without deleting it.
 * No prices anywhere — by business rule.
 */
export const defaultProducts = [
  // ——— Home Fragrance ———
  {
    id: "scented-wax-sachet",
    name: "Scented Wax Sachet",
    category: "home-fragrance",
    shortDescription:
      "Elegant handcrafted scented wax sachets for beautifully fragranced spaces.",
    description:
      "Our handcrafted wax sachets are designed to bring a gentle fragrance to wardrobes, cupboards, drawers and personal spaces. Beautifully finished with decorative details and elegant colours, they are perfect for everyday home fragrance, return gifts and luxury gift hampers. Simply hang or place them in your favourite space without lighting. These wax sachets are flame-free fragrance products and are not intended to be burned.",
    images: ["/images/waxschet2.jpg", "/images/waxschet1.jpg"],
    fragrances: ["Rose", "Lavender", "Jasmine", "Vanilla", "Sandalwood"],
    sizes: ["Single", "Set of 2"],
    sizePrices: {
      Single: 149,
      "Set of 2": 279,
    },
    bestSeller: true,
    isNew: false,
    personalizable: false,
    price: 149,
    visible: true,
  },

  {
    id: "coconut-shell-candle",
    name: "Coconut Shell Candle",
    category: "home-fragrance",
    shortDescription:
      "A beautifully handcrafted candle presented in a natural coconut shell.",
    description:
      "Inspired by nature, our Coconut Shell Candle combines rustic charm with elegant craftsmanship. Its natural appearance and delightful fragrance create a warm and inviting atmosphere. Perfect for home decor, relaxing evenings, housewarming gifts and thoughtful gifting.",
    images: ["/images/coconut1.jpg", "/images/coconut.jpg"],
    fragrances: ["Coconut", "Vanilla", "Jasmine",],
    sizes: ["Single", "Set of 2"],
    sizePrices: {
      Single: 119,
      "Set of 2": 199,
    },
    bestSeller: false,
    // isNew: true,
    personalizable: false,
    price: 119,
    visible: true,
  },
  {
    id: "classic-scented-candle",
    name: "Scented Candle",
    category: "home-fragrance",
    shortDescription:
      "A beautifully handcrafted scented candle for everyday warmth, comfort and elegance.",
    description:
      "Enjoy the simple beauty of our Classic Scented Candle, handcrafted with carefully selected wax and delightful fragrance oils. Its minimal design and gentle aroma create a warm and inviting atmosphere. Perfect for relaxing evenings, bedroom decor, living spaces, meditation and thoughtful gifting.",
    images: ["/images/hone.jpg"],
    fragrances: [
      "Vanilla",
      "Rose",
      "Jasmine",
      "Lavender",
    ],
    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 99,
    visible: true,
  },
  // ——— Flower Candles ———

  {
    id: "tea-light-candle",
    name: "Tea Light Candle",
    category: "flower",
    shortDescription: "Hand-poured floral tealight candles that bring a warm, gentle glow.",
    description:
      "Hand-crafted tealight candles that add a soft, inviting glow to any space. Ideal for festive trays, dinner tables, puja corners and thoughtful gift hampers.",
    images: ["/images/tealight.jpg", "/images/teallight1.jpg"],
    fragrances: ["Rose", "Jasmine", "Vanilla", "Lavender"],
    sizes: ["Set of 4", "Set of 6", "Set of 12"],
    sizePrices: {
      "Set of 4": 99,
      "Set of 6": 129,
      "Set of 12": 24,
    },
    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 99,
    visible: true,
  },

  {
    id: "rose-tealight-candle",
    name: "Rose Flower Candle",
    category: "flower",
    shortDescription: "Delicate rose-shaped tealights that glow softly for every occasion.",
    description:
      "Hand-crafted rose tealights that bring a romantic warmth to any table. Perfect for weddings, festive trays, birthday tables and gift hampers. Each petal is finished by hand.",
    images: ["/images/rose.jpg"],
    fragrances: ["Rose", "Jasmine"],
    sizes: ["Set of 4", "Set of 6"],
    sizePrices: {
      "Set of 4": 249,
      "Set of 6": 329,
    },
    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 249,
    visible: true,
  },
  {
    id: "peony-tealight-candle",
    name: "Peony Flower Candle",
    category: "flower",
    shortDescription: "Lush peony-shaped tealights — full, soft petals in gorgeous shades.",
    description:
      "Our peony tealights are a favourite for bridal showers, baby showers and celebration tables. The full, layered petals capture the light beautifully and make stunning table centrepieces.",
    images: ["/images/peony.jpg", "/images/peony1.jpg"],
    fragrances: ["Rose", "Lavendor"],
    sizes: ["Set of 2", "Set of 4", "Set of 6"],
    sizePrices: {
      "Set of 2": 199,
      "Set of 4": 349,
      "Set of 6": 499,
    },
    bestSeller: true,
    isNew: false,
    personalizable: false,
    price: 199,
    visible: true,
  },
  {
    id: "lotus-tealight-candle",
    name: "Lotus Candle",
    category: "flower",
    shortDescription: "Serene lotus tealights for puja trays, festive decor and mindful gifting.",
    description:
      "The lotus holds a special place in celebration — our hand-crafted lotus tealights are made for puja thals, festive setups, housewarming gifts and peaceful corners. Each one burns slowly and beautifully.",
    images: ["/images/lotus.jpg", "/images/lotus2.jpg"],
    fragrances: ["Jasmine", "Lavendor"],
    sizes: ["Set of 4", "Set of 6"],
    sizePrices: {
      "Set of 4": 199,
      "Set of 6": 279,
    },
    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 199,
    visible: true,
  },
  {
    id: "daisy-tealight-candle",
    name: "Daisy Flower Candle",
    category: "flower",
    shortDescription: "Cheerful daisy tealights — bright, playful and perfect for every table.",
    description:
      "Our daisy tealights bring a fresh, sunny energy to birthday tables, return gift bags, festive setups and spring celebrations. Light and joyful — a crowd favourite for all ages.",
    images: ["/images/daisy.jpg", "/images/daisy1.jpg"],
    fragrances: ["Vanilla", "Lemon"],
    sizes: ["Set of 6", "Set of 12"],
    sizePrices: {
      "Set of 6": 199,
      "Set of 12": 349,
    },
    bestSeller: true,
    isNew: false,
    personalizable: false,
    price: 199,
    visible: true,
  },

  // ——— Jar Candles ———

  // ——— Luxury Jar Candles ———

  {
    id: "coffee-latte-candle",
    name: "Coffee Latte Candle",
    category: "jar",
    shortDescription:
      "A delightful coffee-inspired candle with beautiful creamy latte detailing.",
    description:
      "Inspired by your favourite cup of coffee, our handcrafted Coffee Latte Candle combines beautiful coffee-inspired layers with comforting aromas. Perfect for coffee lovers, cosy evenings, home decor and thoughtful gifting. A decorative wax candle that looks delicious but is not edible.",
    images: ["/images/coffe.jpg"],
    fragrances: ["Coffee", "Mocha"],
    sizes: ["Single", "Set of 2"],
    sizePrices: {
      "Single": 299,
      "Set of 2": 449,
    },

    bestSeller: false,
    isNew: true,
    personalizable: false,
    price: 299,
    visible: true,
  },
  {
    id: "sand-wax-jar-candle",
    name: "Sand Wax Jar Candle",
    category: "jar",
    shortDescription:
      "An elegant jar candle featuring fine sand-like wax granules and beautiful colour combinations.",
    description:
      "Discover a modern approach to candle artistry with our Sand Wax Jar Candle. Featuring delicate wax granules arranged in beautiful shades, this handcrafted creation adds warmth, texture and elegance to your favourite spaces. Perfect for home decor, festive celebrations, housewarming gifts and luxury gift hampers.",
    images: ["/images/sandwax.jpg", "/images/sandwax1.jpg"],
    fragrances: ["Vanilla", "Rose", "Jasmine", "Lavender", "Unscented"],
    bestSeller: false,
    isNew: true,
    personalizable: false,
    price: 249,
    visible: true,
  },

  {
    id: "heart-jar-candle",
    name: "Heart Jar Candle",
    category: "jar",
    shortDescription:
      "A romantic jar candle adorned with delicate handcrafted wax hearts.",
    description:
      "Celebrate love and togetherness with our beautifully handcrafted Heart Jar Candle. Featuring charming heart-shaped wax details, this elegant candle is perfect for anniversaries, birthdays, weddings, Valentine's gifts and meaningful surprises for your loved ones.",
    images: ["/images/heartjar1.jpg", "/images/heartjar2.jpg"],
    fragrances: ["Rose", "Vanilla", "Jasmine", "Lavender"],
    sizes: ["Single", "Set of 2"],
    sizePrices: {
      "single": 199,
      "Set of 2": 349,
    },

    bestSeller: false,
    // isNew: true,
    personalizable: false,
    price: 199,
    visible: true,
  },

  {
    id: "classic-scented-jar-candle",
    name: "Classic Scented Jar Candle",
    category: "jar",
    shortDescription:
      "A timeless handcrafted scented jar candle for everyday warmth and elegance.",
    description:
      "Simple, elegant and beautifully handcrafted, our Classic Scented Jar Candle complements every interior. Its delightful fragrance and warm glow make it ideal for relaxing evenings, bedroom decor, living spaces, housewarming gifts and everyday moments of comfort.",
    images: ["/images/colorjar.jpg", "/images/jar.jpg"],
    fragrances: ["Vanilla", "Rose", "Jasmine", "Lavender", "Sandalwood"],
    // sizes: ["Small", "Medium", "Large"],
    sizes: ["Set of 2", "Set of 4"],
    sizePrices: {
      "Set of 2": 249,
      "Set of 4": 399,
    },

    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 249,
    visible: true,
  },



  {
    id: "mini-rose-jar-candle",
    name: "Mini Rose Jar Candle",
    category: "jar",
    shortDescription:
      "An elegant miniature jar candle topped with a delicate handcrafted wax rose.",
    description:
      "Small in size but full of charm, our Mini Rose Jar Candle features a beautifully crafted wax rose that adds a romantic and elegant touch. Perfect for wedding favours, return gifts, bridal showers, anniversaries and luxury gift hampers.",
    images: ["/images/jarrose.jpg"],
    sizes: ["Set of 2", "Set of 4"],
    sizePrices: {
      "Set of 2": 249,
      "Set of 4": 399,
    },
    bestSeller: false,
    // isNew: true,
    personalizable: false,
    price: 249,
    visible: true,
  },

  {
    id: "daisy-jar-candle",
    name: "Daisy Jar Candle",
    category: "jar",
    shortDescription:
      "A charming handcrafted jar candle decorated with delicate wax daisy flowers.",
    description:
      "Inspired by the cheerful beauty of daisies, our Daisy Jar Candle combines floral artistry with elegant craftsmanship. Its delicate flower details bring a fresh and joyful touch to home decor, birthday celebrations, baby showers, return gifts and special occasions.",
    images: ["/images/daisyjar.jpg"],
    fragrances: ["Jasmine", "Vanilla", "Lavender", "Rose"],
    bestSeller: false,
    sizes: ["Single", "Set of 2"],
    sizePrices: {
      "single": 179,
      "Set of 2": 329,
    },

    // isNew: true,
    personalizable: false,
    price: 179,
    visible: true,
  },

  // ——— Celebration Candles (Birthdays, Weddings, Custom & Hampers) ———


  // ——— Wedding Candles ———
  {
    id: "ivory-wedding-pillar-set",
    name: "Ivory Wedding Pillar Set",
    category: "celebration",
    shortDescription: "Elegant pillar candles for dinner tables, mandaps, welcome desks and intimate celebrations.",
    description:
      "A classic pair for wedding ceremonies — clean ivory pillars that style perfectly with flowers, drapes and glass hurricanes.",
    images: ["/images/wedding.jpg", "/images/wedding2.jpg"],
    fragrances: ["Vanilla", "Lavender", "Jasmine"],

    bestSeller: false,
    isNew: false,
    // personalizable: true,
    price: 399,
    visible: true,
  },
  {
    id: "bird-candle",
    name: "Swan Candle",
    category: "celebration",
    shortDescription: "A delicate hand-sculpted bird candle — elegant gifting for special moments.",
    description:
      "Crafted by hand, our bird candle is a beautiful keepsake for weddings, engagements and anniversaries. Its graceful form looks stunning on mantels, gift tables and celebration shelves.",
    images: ["/images/bird.jpg"],
    fragrances: ["Jasmine", "Rose", "Vanilla"],
    sizes: ["Set of 2"],
    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 249,
    visible: true,
  },
  {
    id: "blindforse-lady-candle",
    name: "Blindfold Lady Candle",
    category: "celebration",
    shortDescription: "A charming lady-shaped candle for bridal showers and bachelorette gifts.",
    description:
      "The perfect gift for a bride-to-be — a hand-finished candle celebrating the countdown to the big day. Lovely for bridal showers, trousseau trays and wedding favour boxes.",
    images: ["/images/birdetobe.jpg"],
    fragrances: ["Rose", "Jasmine", "Vanilla"],
    bestSeller: false,
    isNew: false,
    personalizable: true,
    price: 349,
    visible: true,
  },
  {
    id: "tulip-candle",
    name: "Tulip Candle",
    category: "celebration",
    shortDescription: "Hand-sculpted tulip blooms — fresh, floral and gift-ready.",
    description:
      "Our tulip candles bring fresh spring energy to any celebration — birthdays, baby showers, return gifts and wedding favour tables. Each bloom is crafted and finished by hand.",
    images: ["/images/tulip.jpg"],
    fragrances: ["Rose", "Jasmine"],
    sizes: ["Single", "Set of 3"],
    sizePrices: {
      Single: 249,
      "Set of 2": 399,
    },
    bestSeller: false,
    isNew: false,
    personalizable: false,
    price: 249,
    visible: true,
  },
  {
    id: "teddy-bear-candle",
    name: "Teddy Bear Candle",
    category: "celebration",
    shortDescription: "An adorable teddy bear candle — the sweetest gift for birthdays and baby showers.",
    description:
      "Our teddy bear candle is an instant favourite for baby showers, kids' birthdays and return gifts. Soft, sweet and completely hand-finished — it looks as good on the shelf as it does on the gift table.",
    images: ["/images/teddy.jpg", "/images/teddy1.jpg"],
    fragrances: ["Vanilla"],

    bestSeller: false,
    // isNew: true,
    personalizable: false,
    price: 149,
    visible: true,
  },
  {
    id: "hand-in-hand-candle",
    name: "Hand in Hand Candle",
    category: "celebration",
    shortDescription:
      "A romantic handcrafted candle symbolising love, warmth and togetherness.",
    description:
      "Handcrafted in a delicate heart-inspired form, our Hand in Hand Candle celebrates love and connection. It is a meaningful choice for anniversaries, engagements, weddings, Valentine's gifting and special moments shared with someone close to your heart.",
    images: ["/images/hand.jpg", "/images/hand1.jpg"],
    fragrances: ["Vanilla", "Rose", "Jasmine"],
    // bestSeller: true,
    isNew: true,
    personalizable: false,
    price: 149,
    visible: true,
  },




  // ——— Gift Candles & Hampers ———
  {
    id: "bubble-candle",
    name: "Bubble Candle",
    category: "celebration",
    shortDescription: "Playful sphere-cluster bubble candles — a modern gift for every celebration.",
    description:
      "Our bubble candles are a contemporary favourite — clusters of smooth spheres that glow beautifully and photograph stunningly. Perfect for birthdays, anniversary tables, bridal showers and modern gift hampers.",
    images: ["/images/buuble.jpg"],
    fragrances: ["Vanilla", "Rose", "Lavendor"],
    sizes: ["Set of 2", "Set of 4"],
    sizePrices: {
      "Set of 2": 119,
      "Set of 4": 199,
    },
    bestSeller: false,
    // isNew: true,
    personalizable: false,
    price: 199,
    visible: true,
  },

  // ——— Gift Candles & Hampers ———



  // ——— Gift Candles & Hampers ———

  {
    id: "floral-candle-bouquet",
    name: "Floral Candle Bouquet",
    category: "gift",
    shortDescription:
      "Beautifully handcrafted floral candles wrapped in elegant bouquet-style packaging.",
    description:
      "Make every occasion memorable with our Floral Candle Bouquet. Featuring beautifully sculpted flower candles, delicate dried floral accents and elegant wrapping, this charming creation is perfect for birthdays, anniversaries, Valentine's Day, wedding favours and thoughtful surprises. Choose your favourite fragrance and colour to make your gift truly personal.",
    images: ["/images/giftflower.jpeg"],
    fragrances: ["Rose", "Jasmine", "Vanilla", "Lavender"],

    bestSeller: false,
    personalizable: true,
    price: 249,
    visible: true,
  },

  {
    id: "rose-jar-candle-hamper",
    name: "Rose & Jar Candle Hamper",
    category: "gift",
    shortDescription:
      "An elegant gift box featuring handcrafted rose candles and beautifully scented jar candles.",
    description:
      "Celebrate special moments with our Rose & Jar Candle Hamper. This thoughtfully arranged gift box features two delicate rose-shaped candles and two charming jar candles, presented with soft pink packaging. Perfect for birthdays, anniversaries, bridal showers, wedding gifts and meaningful surprises for your loved ones.",
    images: ["/images/hamper.jpeg"],
    fragrances: ["Rose", "Jasmine", "Vanilla", "Lavender"],

    sizes: ["Gift Box of 4"],
    bestSeller: false,
    personalizable: true,
    price: 399,
    visible: true,
  },

  // {
  //   id: "luxury-candle-gift-hamper",
  //   name: "Luxury Candle Gift Hamper",
  //   category: "gift",
  //   shortDescription:
  //     "A premium collection of beautifully crafted candles presented in an elegant ribbon-tied gift box.",
  //   description:
  //     "Surprise someone special with our Luxury Candle Gift Hamper. Featuring floral jar candles, charming heart-shaped wax creations and artistic candle designs, this thoughtfully curated hamper is beautifully arranged in a premium gift box with satin ribbon detailing. Perfect for anniversaries, birthdays, festive celebrations, corporate gifting and unforgettable special occasions.",
  //   images: ["/images/gift.jpeg"],
  //   fragrances: ["Rose", "Vanilla", "Jasmine", "Lavender"],

  //   bestSeller: false,
  //   // isNew: true,
  //   personalizable: true,
  //   price: 549,
  //   visible: true,
  // },

  {
    id: "daisy-candle-bouquet",
    name: "Daisy Candle Bouquet",
    category: "gift",
    shortDescription:
      "Charming handcrafted daisy candles beautifully wrapped for thoughtful gifting.",
    description:
      "Inspired by the cheerful beauty of daisies, our Daisy Candle Bouquet features delicately sculpted floral candles wrapped in rustic kraft paper with beautiful dried floral accents. A delightful choice for birthdays, baby showers, wedding favours, return gifts and everyday expressions of love and appreciation.",
    images: ["/images/flowergift.jpeg"],
    fragrances: ["Rose", "Jasmine", "Vanilla", "Lavender"],
    bestSeller: false,
    personalizable: true,
    price: 199,
    visible: true,
  },

  {
    id: "christmas-tree-candle",
    name: "Christmas Special Candle",
    category: "festival",
    shortDescription:
      "A charming Christmas tree-shaped candle for magical festive moments.",
    description:
      "Celebrate the joy of Christmas with our handcrafted Christmas tree candle. Its festive design adds a charming touch to Christmas decorations, dinner tables, gift boxes and cosy winter evenings. A thoughtful seasonal gift for friends and family.",
    images: ["/images/chritmas.jpg"],
    fragrances: ["Vanilla", "Lavender", "Jasmine"],
    bestSeller: false,
    isNew: true,
    personalizable: false,
    price: 299,
    visible: true,
  },

  {
    id: "laddu-candle",
    name: "Laddu Candle",
    category: "festival",
    shortDescription:
      "A charming handcrafted laddu-shaped candle inspired by traditional Indian sweets.",
    description:
      "Inspired by the beloved Indian motichoor laddu, this handcrafted decorative candle adds a playful and traditional touch to festive celebrations. Perfect for Diwali decorations, festive gift hampers, housewarming gifts and special occasions. Designed to celebrate Indian traditions with a creative and elegant twist. This is a decorative wax candle and is not edible.",
    images: ["/images/laddu.jpg", "/images/laddu1.jpg"],
    fragrances: ["Vanilla", "Saffron", "Cardamom", "Unscented"],
    sizes: ["Set of 4", "Set of 6"],
    sizePrices: {
      "Set of 4": 99,
      "Set of 6": 149,
    },

    bestSeller: false,
    // isNew: true,
    personalizable: false,
    price: 149,
    visible: true,
  },


  // ——— Festive Collection ———

  {
    id: "traditional-urli-candle",
    name: "Traditional Urli Candle",
    category: "festival",
    shortDescription:
      "An elegant traditional urli candle for festive decorations and special occasions.",
    description:
      "Inspired by traditional Indian decor, our handcrafted urli candle brings warmth and elegance to festive celebrations. Perfect for Diwali, Navratri, housewarming gifts, puja decorations and beautiful table centrepieces.",
    images: ["/images/urlidiya.jpg", "/images/urlidiya1.jpg"],
    fragrances: ["Rose", "Jasmine", "Sandalwood"],

    bestSeller: false,
    isNew: true,
    personalizable: false,
    price: 299,
    visible: true,
  },

  {
    id: "floral-urli-candle",
    name: "Floral Urli Candle",
    category: "festival",
    shortDescription:
      "A beautifully handcrafted urli candle featuring elegant floral wax designs.",
    description:
      "A graceful combination of traditional charm and floral artistry. Our floral urli candle is designed to complement festive decorations, wedding celebrations, rangoli arrangements and thoughtful gifting. Each piece is finished by hand with attention to detail.",
    images: ["/images/urli.jpg", "/images/urli1.jpg"],
    fragrances: ["Rose", "Jasmine", "Lavender"],
    bestSeller: false,
    // isNew: true,
    sizes: ["Single", "Set of 2"],
    sizePrices: {
      "Single": 149,
      "Set of 2": 249,

    },
    personalizable: false,
    price: 149,
    visible: true,
  },


  {
    id: "diwali-special-diya-set",
    name: "Diwali Special Diya Set",
    category: "festival",
    shortDescription:
      "A festive collection of handcrafted diyas to brighten your Festival of Lights.",
    description:
      "Celebrate Diwali with our beautifully crafted diya candle collection. Designed to bring warmth, colour and a welcoming glow to your home, these candles are perfect for festive decor, rangoli arrangements, return gifts and Diwali gift hampers.",
    images: ["/images/diya1.jpg", "/images/diya2.jpg", "/images/diya3.jpg"],
    fragrances: ["Unscented", "Jasmine", "Sandalwood"],
    sizes: ["Set of 4", "Set of 6", "Set of 12"],
    sizePrices: {
      "Set of 4": 99,
      "Set of 6": 149,
      "Set of 12": 249,
    },
    bestSeller: true,
    personalizable: false,
    price: 99,
    visible: true,
  },





];
