/*
  Muh's Assets configuration file
  ==================================
  EDIT YOUR OWN DETAILS HERE.
  Keep this file private if it contains personal info.

  IMPORTANT:
  - Do NOT share your real personal email, payment links, API keys, or passwords publicly.
  - This starter is a front-end site only.
  - For a live store, move secrets to a backend server.

  WHAT TO EDIT FIRST:
  1) WEBSITE NAME ................ line 15
  2) CONTACT / DELIVERY EMAIL .... line 16
  3) ADMIN PASSWORD .............. line 17
  4) PAYMENT LINK ................ line 18
  5) GAME LISTINGS ............... line 20 onward
*/

const STORE_CONFIG = {
  websiteName: "Muh's Assets",
  contactEmail: "PUT-YOUR-DELIVERY-EMAIL-HERE@example.com",
  adminPassword: "PUT-A-STRONG-ADMIN-PASSWORD-HERE",
  paymentLink: "PUT-YOUR-STRIPE-PAYMENT-LINK-OR-CHECKOUT-URL-HERE",
  games: [
    {
      id: 1,
      title: "Zombie Rush Kit",
      genre: "Survival",
      price: 79,
      copiesAvailable: 12,
      copiesSold: 38,
      rating: 4.8,
      lastUpdate: "2026-04-02",
      demoUrl: "https://www.roblox.com/games/PUT-YOUR-DEMO-LINK-HERE",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
      description: "Wave-defense Roblox game with UI, enemies, weapons, and progression.",
      fileLink: "PUT-YOUR-FULL-FILE-DOWNLOAD-LINK-HERE"
    },
    {
      id: 2,
      title: "Obby Legends Pack",
      genre: "Obby",
      price: 49,
      copiesAvailable: 30,
      copiesSold: 104,
      rating: 4.6,
      lastUpdate: "2026-03-19",
      demoUrl: "https://www.roblox.com/games/PUT-YOUR-DEMO-LINK-HERE",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
      description: "Multi-stage obby template with checkpoints, lobby flow, and shop hooks.",
      fileLink: "PUT-YOUR-FULL-FILE-DOWNLOAD-LINK-HERE"
    },
    {
      id: 3,
      title: "Tycoon Core System",
      genre: "Tycoon",
      price: 99,
      copiesAvailable: 7,
      copiesSold: 22,
      rating: 4.9,
      lastUpdate: "2026-04-10",
      demoUrl: "https://www.roblox.com/games/PUT-YOUR-DEMO-LINK-HERE",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop",
      description: "Dropper, upgrades, save system, and admin-ready tycoon structure.",
      fileLink: "PUT-YOUR-FULL-FILE-DOWNLOAD-LINK-HERE"
    }
  ]
};
