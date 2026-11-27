// Bargain Beacon — deal data.
// Every deal below was found and checked by the agent in this session on
// 27 November 2026, reading the price at the store or in a deals source
// that names the store. "checked" is when this agent read it; "source"
// names where the price was read. "verdict" is the honest signal:
//   new-low  — the source calls it an all-time low / lowest price ever
//   strong   — a deep cut (25% or more) or the lowest yet seen
//   routine  — a modest cut, or a first small cut on a new product
// Links go to the product page the deals source published (Amazon) or to
// the store's own search for the exact product (Best Buy / Walmart /
// Target), so each link opens the matching product at that store.

export const CHECKED_ON = '27 Nov 2026';
export const CHECKED_NOTE = 'Prices read by the agent on 27 Nov 2026 (WIB) from the sources named on each deal. Prices can move — check the store link before you buy.';

export const CATEGORIES = [
  { id: 'audio', label: 'Audio' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'phones', label: 'Phones & wearables' },
  { id: 'tvs', label: 'TVs & streaming' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'accessories', label: 'Accessories' },
];

export const STORES = [
  { id: 'amazon', label: 'Amazon' },
  { id: 'bestbuy', label: 'Best Buy' },
  { id: 'walmart', label: 'Walmart' },
  { id: 'target', label: 'Target' },
];

// id, name, category, store, sale, usual, verdict, group (same product at
// another store), link, source.
export const DEALS = [
  // ---- Audio (Amazon, via 9to5Toys Black Friday main event, 27 Nov 2026)
  { id: 'airpods-pro-3-amz', name: 'Apple AirPods Pro 3', category: 'audio', store: 'amazon', sale: 149, usual: 249, verdict: 'new-low', group: 'airpods-pro-3', link: 'https://www.amazon.com/dp/B0FQFB8FMG', source: '9to5Toys, 27 Nov 2026' },
  { id: 'airpods-max-2', name: 'Apple AirPods Max 2', category: 'audio', store: 'amazon', sale: 419, usual: 549, verdict: 'strong', group: null, link: 'https://link.amazon/B01Hntsu2', source: '9to5Toys, 27 Nov 2026' },
  { id: 'beats-360', name: 'Beats 360 Wireless Over-Ear Headphones', category: 'audio', store: 'amazon', sale: 249, usual: 349, verdict: 'new-low', group: null, link: 'https://link.amazon/B0iYawxcK', source: '9to5Toys, 27 Nov 2026' },
  { id: 'galaxy-buds-4-pro', name: 'Samsung Galaxy Buds 4 Pro', category: 'audio', store: 'amazon', sale: 170, usual: 250, verdict: 'new-low', group: null, link: 'https://link.amazon/B02DWdZuL', source: '9to5Toys, 27 Nov 2026' },
  { id: 'echo-dot', name: 'Amazon Echo Dot', category: 'audio', store: 'amazon', sale: 55, usual: 100, verdict: 'new-low', group: null, link: 'https://link.amazon/B07zN0UQK', source: '9to5Toys, 27 Nov 2026' },
  { id: 'echo-studio', name: 'Amazon Echo Studio', category: 'audio', store: 'amazon', sale: 160, usual: 220, verdict: 'new-low', group: null, link: 'https://link.amazon/B09GKpu8N', source: '9to5Toys, 27 Nov 2026' },
  // ---- Audio (Target, via TradingView / Benzinga, 27 Nov 2026)
  { id: 'airpods-pro-3-tgt', name: 'Apple AirPods Pro 3', category: 'audio', store: 'target', sale: 149.99, usual: 249.99, verdict: 'new-low', group: 'airpods-pro-3', link: 'https://www.target.com/s?searchTerm=AirPods+Pro+3', source: 'TradingView / Benzinga, 27 Nov 2026' },
  { id: 'beats-solo-4', name: 'Beats Solo 4 Headphones', category: 'audio', store: 'target', sale: 79.99, usual: 199.99, verdict: 'new-low', group: null, link: 'https://www.target.com/s?searchTerm=Beats+Solo+4', source: 'TradingView / Benzinga, 27 Nov 2026' },
  { id: 'bose-qc', name: 'Bose QuietComfort Headphones', category: 'audio', store: 'target', sale: 169.99, usual: 359.99, verdict: 'new-low', group: null, link: 'https://www.target.com/s?searchTerm=Bose+QuietComfort+Headphones', source: 'TradingView / Benzinga, 27 Nov 2026' },
  // ---- Audio (Best Buy, via Best Buy release 17 Nov 2026)
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise Cancelling Headphones', category: 'audio', store: 'bestbuy', sale: 169, usual: 398, verdict: 'new-low', group: null, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', source: 'Best Buy release, 17 Nov 2026' },
  // ---- Laptops (Amazon, via 9to5Toys, 27 Nov 2026)
  { id: 'macbook-air-m5-512', name: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', category: 'laptops', store: 'amazon', sale: 999, usual: 1299, verdict: 'strong', group: 'macbook-air-m5', link: 'https://link.amazon/B05iL1ATJ', source: '9to5Toys, 27 Nov 2026' },
  { id: 'macbook-air-m5-1tb', name: 'Apple MacBook Air 13-inch (M5, 16GB/1TB)', category: 'laptops', store: 'amazon', sale: 1199, usual: 1599, verdict: 'strong', group: null, link: 'https://link.amazon/B08xrzdrV', source: '9to5Toys, 27 Nov 2026' },
  { id: 'macbook-neo-256', name: 'Apple MacBook Neo 256GB', category: 'laptops', store: 'amazon', sale: 599, usual: 699, verdict: 'strong', group: null, link: 'https://link.amazon/B00DubRkn', source: '9to5Toys, 27 Nov 2026' },
  { id: 'macbook-neo-512', name: 'Apple MacBook Neo 512GB', category: 'laptops', store: 'amazon', sale: 699, usual: 799, verdict: 'strong', group: null, link: 'https://link.amazon/B06827jMy', source: '9to5Toys, 27 Nov 2026' },
  // ---- Laptops (Best Buy, via Best Buy release 17 Nov 2026)
  { id: 'macbook-air-m5-bb', name: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', category: 'laptops', store: 'bestbuy', sale: 1049, usual: 1299, verdict: 'strong', group: 'macbook-air-m5', link: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5', source: 'Best Buy release, 17 Nov 2026' },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch 2K OLED Touch Laptop', category: 'laptops', store: 'bestbuy', sale: 449.99, usual: 799.99, verdict: 'strong', group: null, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED', source: 'Best Buy release, 17 Nov 2026' },
  // ---- Phones & wearables (Amazon, via 9to5Toys, 27 Nov 2026)
  { id: 'pixel-11', name: 'Google Pixel 11 (unlocked)', category: 'phones', store: 'amazon', sale: 692, usual: 899, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0H836MLYT', source: '9to5Toys, 27 Nov 2026' },
  { id: 'pixel-11-pro', name: 'Google Pixel 11 Pro (unlocked)', category: 'phones', store: 'amazon', sale: 749, usual: 1099, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0H832JH4Z', source: '9to5Toys, 27 Nov 2026' },
  { id: 'galaxy-s26-ultra', name: 'Samsung Galaxy S26 Ultra 256GB', category: 'phones', store: 'amazon', sale: 950, usual: 1400, verdict: 'strong', group: null, link: 'https://link.amazon/B0ij7pyeg', source: '9to5Toys, 27 Nov 2026' },
  { id: 'watch-series-12', name: 'Apple Watch Series 12 (GPS, 42mm)', category: 'phones', store: 'amazon', sale: 299, usual: 399, verdict: 'new-low', group: null, link: 'https://link.amazon/B0ioXXb6M', source: '9to5Toys, 27 Nov 2026' },
  { id: 'watch-ultra-4', name: 'Apple Watch Ultra 4', category: 'phones', store: 'amazon', sale: 649, usual: 799, verdict: 'new-low', group: null, link: 'https://link.amazon/B0i4t6rSc', source: '9to5Toys, 27 Nov 2026' },
  { id: 'airtag-2', name: 'Apple AirTag 2 (1-pack)', category: 'phones', store: 'amazon', sale: 18, usual: 29, verdict: 'new-low', group: null, link: 'https://link.amazon/B0c19EjwW', source: '9to5Toys, 27 Nov 2026' },
  { id: 'pixel-watch-5', name: 'Google Pixel Watch 5 (41mm)', category: 'phones', store: 'amazon', sale: 285, usual: 400, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0H7X25DRT', source: '9to5Toys, 27 Nov 2026' },
  { id: 'apple-pencil-usbc', name: 'Apple Pencil (USB-C)', category: 'phones', store: 'amazon', sale: 49, usual: 79, verdict: 'strong', group: null, link: 'https://link.amazon/B09ueeUH2', source: '9to5Toys, 27 Nov 2026' },
  // ---- Phones & wearables (Best Buy, via Best Buy release 17 Nov 2026)
  { id: 'galaxy-s26-fe', name: 'Samsung Galaxy S26 FE', category: 'phones', store: 'bestbuy', sale: 499.99, usual: 699.99, verdict: 'strong', group: null, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE', source: 'Best Buy release, 17 Nov 2026' },
  // ---- TVs & streaming (Amazon, via 9to5Toys, 27 Nov 2026)
  { id: 'fire-stick-4k', name: 'Amazon Fire TV Stick 4K', category: 'tvs', store: 'amazon', sale: 20, usual: 60, verdict: 'new-low', group: null, link: 'https://www.amazon.com/dp/B0G4XRP464', source: '9to5Toys, 27 Nov 2026' },
  { id: 'fire-cube', name: 'Amazon Fire TV Cube (4K, Wi-Fi 6E)', category: 'tvs', store: 'amazon', sale: 90, usual: 200, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B09BZZ3MM7', source: '9to5Toys, 27 Nov 2026' },
  { id: 'fire-stick-4k-select', name: 'Amazon Fire TV Stick 4K Select', category: 'tvs', store: 'amazon', sale: 18, usual: 50, verdict: 'new-low', group: null, link: 'https://www.amazon.com/dp/B0C6W3D4RM', source: '9to5Toys, 27 Nov 2026' },
  { id: 'fire-stick-hd', name: 'Amazon Fire TV Stick HD', category: 'tvs', store: 'amazon', sale: 16, usual: 40, verdict: 'new-low', group: null, link: 'https://www.amazon.com/dp/B0DJGDC3BD', source: '9to5Toys, 27 Nov 2026' },
  // ---- TVs & streaming (Best Buy, via Best Buy release 17 Nov 2026)
  { id: 'tcl-65-fire', name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)', category: 'tvs', store: 'bestbuy', sale: 229.99, usual: 469.99, verdict: 'new-low', group: null, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV', source: 'Best Buy release, 17 Nov 2026' },
  { id: 'insignia-40-fire', name: 'Insignia 40-inch F40 Series Full HD Smart Fire TV', category: 'tvs', store: 'bestbuy', sale: 89.99, usual: 149.99, verdict: 'strong', group: null, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40-inch+Fire+TV', source: 'Best Buy release, 17 Nov 2026' },
  // ---- TVs & streaming (Walmart, via TradingView / Benzinga, 27 Nov 2026)
  { id: 'hisense-65-roku', name: 'Hisense 65-inch H5R1 4K Roku TV', category: 'tvs', store: 'walmart', sale: 228, usual: 398, verdict: 'strong', group: null, link: 'https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV', source: 'TradingView / Benzinga, 27 Nov 2026' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Headphones', category: 'audio', store: 'walmart', sale: 99, usual: 299, verdict: 'new-low', group: null, link: 'https://www.walmart.com/search?q=Beats+Studio+Pro', source: 'TradingView / Benzinga, 27 Nov 2026' },
  // ---- Gaming (Amazon, via 9to5Toys, 27 Nov 2026)
  { id: 'switch-2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', category: 'gaming', store: 'amazon', sale: 500, usual: 550, verdict: 'routine', group: null, link: 'https://link.amazon/B0aaFkG0H', source: '9to5Toys, 27 Nov 2026' },
  { id: 'donkey-kong-bananza', name: 'Donkey Kong Bananza (Switch 2)', category: 'gaming', store: 'amazon', sale: 49, usual: 70, verdict: 'strong', group: null, link: 'https://link.amazon/B01IOGVgQ', source: '9to5Toys, 27 Nov 2026' },
  { id: 'dualsense', name: 'PlayStation DualSense Wireless Controller', category: 'gaming', store: 'amazon', sale: 55, usual: 75, verdict: 'strong', group: null, link: 'https://link.amazon/B0cz7enJE', source: '9to5Toys, 27 Nov 2026' },
  { id: 'dualsense-edge', name: 'PlayStation DualSense Edge Wireless Controller', category: 'gaming', store: 'amazon', sale: 170, usual: 200, verdict: 'routine', group: null, link: 'https://link.amazon/B06fBEL0E', source: '9to5Toys, 27 Nov 2026' },
  { id: 'pulse-elite', name: 'PlayStation PULSE Elite Wireless Headset', category: 'gaming', store: 'amazon', sale: 110, usual: 150, verdict: 'strong', group: null, link: 'https://link.amazon/B0bkT1xS2', source: '9to5Toys, 27 Nov 2026' },
  // ---- Accessories (Amazon, via 9to5Toys, 27 Nov 2026)
  { id: 'anker-prime-3in1', name: 'Anker Prime 25W Qi2 3-in-1 Foldable MagSafe Charger', category: 'accessories', store: 'amazon', sale: 95, usual: 150, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0FHWK3W1S', source: '9to5Toys, 27 Nov 2026' },
  { id: 'anker-maggo-10k', name: 'Anker MagGo 2 Pro 10K Qi2 25W Power Bank', category: 'accessories', store: 'amazon', sale: 86, usual: 110, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0GVYMQ3GT', source: '9to5Toys, 27 Nov 2026' },
  { id: 'logitech-mx-mechanical', name: 'Logitech MX Mechanical Wireless Keyboard (Graphite)', category: 'accessories', store: 'amazon', sale: 142, usual: 180, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B09LK1P1RD', source: '9to5Toys, 27 Nov 2026' },
  { id: 'logitech-mx-anywhere-3s', name: 'Logitech MX Anywhere 3S Wireless Mouse (Space Grey)', category: 'accessories', store: 'amazon', sale: 66, usual: 90, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0CVFJ1YSX', source: '9to5Toys, 27 Nov 2026' },
  { id: 'galaxy-tab-s11', name: 'Samsung Galaxy Tab S11 (128GB)', category: 'accessories', store: 'amazon', sale: 700, usual: 1000, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0FGKCL9C2', source: '9to5Toys, 27 Nov 2026' },
  { id: 'ipad-pro-m5-1tb', name: 'Apple iPad Pro 11-inch (M5, 1TB)', category: 'accessories', store: 'amazon', sale: 1499, usual: 1799, verdict: 'strong', group: null, link: 'https://www.amazon.com/dp/B0FWD1LX4C', source: '9to5Toys, 27 Nov 2026' },
];
