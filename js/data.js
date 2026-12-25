/**
 * Bean Corner — Editable Café Data
 * ---------------------------------------------------------------------------
 * Update this single file to customize every piece of text, contact info,
 * menu item, price, link, and photo path on the website.
 *
 * Replace bracketed placeholders like [PHONE_NUMBER] with real business data
 * before launching for a live client.
 */

window.CAFE_DATA = {
  brand: {
    name: "Bean Corner",
    tagline: "Fresh coffee, slow mornings",
    heroHeadline: "Fresh Coffee, Slow Mornings.",
    description:
      "A cosy corner for freshly brewed coffee, delicious bites and beautiful little moments.",
    heroImage: "assets/images/hero-cafe.webp",
    heroImageAlt:
      "Warm morning café table with latte art cappuccino, flaky butter croissant, and roasted coffee beans",
    year: 2026
  },

  contact: {
    timings: "9 AM – 10 PM, all days.",
    address: "[Area, City, State]",
    phone: "[PHONE_NUMBER]",
    whatsapp: "[WHATSAPP_NUMBER]",
    whatsappMessage:
      "Hi Bean Corner! I would like to know more about your menu and table availability.",
    instagram: "[INSTAGRAM_URL]",
    googleReviews: "[GOOGLE_REVIEW_URL]",
    googleMapsEmbed: "[GOOGLE_MAPS_EMBED_URL]",
    directionsUrl: "[GOOGLE_MAPS_DIRECTIONS_URL]"
  },

  highlights: [
    {
      icon: "coffee",
      title: "Freshly Brewed",
      subtitle: "Small-batch espresso pulled to order"
    },
    {
      icon: "leaf",
      title: "Quality Ingredients",
      subtitle: "Handpicked beans & fresh daily bakes"
    },
    {
      icon: "home",
      title: "Cosy Atmosphere",
      subtitle: "Warm corners for work & unhurried chats"
    },
    {
      icon: "heart",
      title: "Made With Love",
      subtitle: "Crafted carefully for every guest"
    }
  ],

  about: {
    eyebrow: "About Bean Corner",
    heading: "More Than Just Coffee",
    lines: [
      "Tucked away from the rush, Bean Corner is where the aroma of freshly ground beans meets calm morning light.",
      "Every cup is brewed with patience, paired with flaky bakes and comforting plates made fresh through the day.",
      "Whether you stop in for a quiet solo read or lingering conversation with friends, your seat is always waiting."
    ],
    image: "assets/images/about-interior.webp",
    imageAlt:
      "Warm and sunlit interior of Bean Corner café with wooden tables, pendant lights, and ceramic accents",
    stats: [
      { value: "100%", label: "Freshly Ground Beans" },
      { value: "16+", label: "Handcrafted Menu Items" },
      { value: "9 AM – 10 PM", label: "Open Every Day" }
    ]
  },

  menuCategories: [
    { id: "Coffee", label: "Coffee" },
    { id: "Cold Drinks", label: "Cold Drinks" },
    { id: "Snacks", label: "Snacks" },
    { id: "Desserts", label: "Desserts" }
  ],

  menuItems: [
    // Coffee
    {
      id: "cappuccino",
      category: "Coffee",
      name: "Cappuccino",
      price: 120,
      description:
        "Rich espresso topped with velvety steamed milk and silky microfoam.",
      image: "assets/images/cappuccino.webp",
      alt: "Freshly poured cappuccino with rosetta latte art in a cream ceramic cup"
    },
    {
      id: "latte",
      category: "Coffee",
      name: "Latte",
      price: 140,
      description:
        "Smooth double espresso gently blended with creamy steamed milk.",
      image: "assets/images/latte.webp",
      alt: "Creamy caffe latte with tulip art in a stoneware mug on a linen napkin"
    },
    {
      id: "americano",
      category: "Coffee",
      name: "Americano",
      price: 100,
      description:
        "Bold house-blend espresso lengthened with hot water for a clean finish.",
      image: "assets/images/americano.webp",
      alt: "Hot black americano coffee with golden crema in a minimalist ceramic cup"
    },
    {
      id: "mocha",
      category: "Coffee",
      name: "Mocha",
      price: 160,
      description:
        "Espresso swirled with dark chocolate ganache and frothed warm milk.",
      image: "assets/images/mocha.webp",
      alt: "Hot café mocha with chocolate drizzle over latte art foam"
    },

    // Cold Drinks
    {
      id: "iced-latte",
      category: "Cold Drinks",
      name: "Iced Latte",
      price: 150,
      description:
        "Chilled milk poured over ice and crowned with freshly pulled espresso.",
      image: "assets/images/iced-latte.webp",
      alt: "Layered iced latte in a tall clear glass with swirling espresso and milk"
    },
    {
      id: "cold-coffee",
      category: "Cold Drinks",
      name: "Cold Coffee",
      price: 130,
      description:
        "Classic café-style blended coffee, lightly sweetened and frosty smooth.",
      image: "assets/images/cold-coffee.webp",
      alt: "Creamy blended cold coffee topped with light froth in a tall glass"
    },
    {
      id: "iced-mocha",
      category: "Cold Drinks",
      name: "Iced Mocha",
      price: 170,
      description:
        "Velvety cocoa and chilled espresso layered over crystal ice.",
      image: "assets/images/iced-mocha.webp",
      alt: "Iced mocha drizzled with dark chocolate sauce inside a tall café glass"
    },
    {
      id: "chocolate-shake",
      category: "Cold Drinks",
      name: "Chocolate Shake",
      price: 160,
      description:
        "Thick, indulgent dark chocolate milkshake finished with cocoa shavings.",
      image: "assets/images/chocolate-shake.webp",
      alt: "Thick creamy chocolate milkshake topped with delicate chocolate shavings"
    },

    // Snacks
    {
      id: "veg-sandwich",
      category: "Snacks",
      name: "Veg Sandwich",
      price: 120,
      description:
        "Crisp garden veggies, herbed spread and cheese layered on toasted bread.",
      image: "assets/images/veg-sandwich.webp",
      alt: "Fresh toasted vegetable sandwich with crisp greens served on a wooden board"
    },
    {
      id: "grilled-cheese",
      category: "Snacks",
      name: "Grilled Cheese",
      price: 150,
      description:
        "Golden butter-toasted sourdough packed with melted cheddar and mozzarella.",
      image: "assets/images/grilled-cheese.webp",
      alt: "Golden grilled cheese sandwich sliced in half with melted cheese pull"
    },
    {
      id: "garlic-bread",
      category: "Snacks",
      name: "Garlic Bread",
      price: 110,
      description:
        "Warm oven-baked baguette slices brushed with roasted garlic herb butter.",
      image: "assets/images/garlic-bread.webp",
      alt: "Toasted garlic herb bread slices served warm on a ceramic plate"
    },
    {
      id: "croissant",
      category: "Snacks",
      name: "Croissant",
      price: 130,
      description:
        "Flaky, laminated all-butter pastry baked golden every single morning.",
      image: "assets/images/croissant.webp",
      alt: "Golden flaky butter croissant resting on a matte cream ceramic plate"
    },

    // Desserts
    {
      id: "brownie",
      category: "Desserts",
      name: "Brownie",
      price: 100,
      description:
        "Fudgy dark chocolate square with a delicate crackled top and rich centre.",
      image: "assets/images/brownie.webp",
      alt: "Rich fudgy dark chocolate brownie square on a warm cream plate"
    },
    {
      id: "chocolate-cake",
      category: "Desserts",
      name: "Chocolate Cake",
      price: 160,
      description:
        "Moist layered sponge dressed in silky dark chocolate ganache frosting.",
      image: "assets/images/chocolate-cake.webp",
      alt: "Decadent layered dark chocolate cake slice with glossy ganache"
    },
    {
      id: "cheesecake",
      category: "Desserts",
      name: "Cheesecake",
      price: 180,
      description:
        "Creamy baked cheesecake on a crisp biscuit base with berry compote.",
      image: "assets/images/cheesecake.webp",
      alt: "Creamy baked cheesecake slice topped with fresh berries on a ceramic plate"
    },
    {
      id: "muffin",
      category: "Desserts",
      name: "Muffin",
      price: 90,
      description:
        "Soft, tender bakery muffin studded with rich dark chocolate chunks.",
      image: "assets/images/muffin.webp",
      alt: "Freshly baked golden chocolate chip muffin on linen napkin"
    }
  ],

  gallery: [
    {
      image: "assets/images/gallery-pour.webp",
      alt: "Barista pouring steamed milk into freshly pulled espresso to create latte art",
      caption: "Morning latte pour"
    },
    {
      image: "assets/images/about-interior.webp",
      alt: "Sunlit wooden tables and cosy seating inside Bean Corner café",
      caption: "Our sunlit corner"
    },
    {
      image: "assets/images/croissant.webp",
      alt: "Fresh golden butter croissant ready to serve",
      caption: "Baked fresh each morning"
    },
    {
      image: "assets/images/iced-latte.webp",
      alt: "Chilled espresso cascading through cold milk and ice",
      caption: "Slow afternoon sips"
    },
    {
      image: "assets/images/cheesecake.webp",
      alt: "Slice of creamy baked cheesecake with berry topping",
      caption: "Sweet little pairings"
    },
    {
      image: "assets/images/gallery-corner.webp",
      alt: "Warm sunlit window seat with coffee cup, open book, and pastry",
      caption: "Quiet morning rituals"
    }
  ]
};
