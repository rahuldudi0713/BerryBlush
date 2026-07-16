// Run: node seed.js to populate the database with product data
import db from "./db.js";

const products = [
  { id: 101, category: "jewelry", name: "Antique Silver Oxidized Earrings", price: 89, original_price: 149, image: "https://i.pinimg.com/1200x/b8/a3/9c/b8a39c5bb8f0ee0810a503631ef85db5.jpg", hover_image: "https://i.pinimg.com/736x/cb/e6/76/cbe676534fa00a7b85a55322b8d50ecd.jpg", rating: 4.3, reviews: 128, description: "Oxidized earrings with vintage-style jewelry featuring a darkened antique silver finish.", is_best_seller: 1, in_stock: 1, tags: "earrings,silver,oxidized" },
  { id: 102, category: "jewelry", name: "Pearl Drop Earrings", price: 129, original_price: 199, image: "https://i.pinimg.com/736x/9e/f3/1f/9ef31f3f50714fbb75e7febe9a44ff9b.jpg", hover_image: "https://i.pinimg.com/736x/8b/6f/54/8b6f547a28a7e0b73ff5b11cb75c94df.jpg", rating: 4.6, reviews: 89, description: "Elegant pearl drop earrings perfect for any occasion.", is_best_seller: 0, in_stock: 1, tags: "earrings,pearl" },
  { id: 103, category: "jewelry", name: "Kundan Necklace Set", price: 499, original_price: 799, image: "https://i.pinimg.com/736x/4b/c2/97/4bc297036b779d1ed1e298a9feb4b931.jpg", hover_image: "https://i.pinimg.com/736x/01/3a/e1/013ae1e624689144ac4c3edbbc2f22aa.jpg", rating: 4.7, reviews: 215, description: "Traditional Kundan necklace set with matching earrings.", is_best_seller: 1, in_stock: 1, tags: "necklace,kundan,set" },
  { id: 201, category: "bangles", name: "Glass Bangles Set (12pcs)", price: 399, original_price: 599, image: "https://i.pinimg.com/736x/e6/d0/56/e6d05610d6a2935b7063ff3995858fb7.jpg", hover_image: "https://i.pinimg.com/1200x/7a/ee/48/7aee48fa0974a9187c4b935a820a31ed.jpg", rating: 4.5, reviews: 342, description: "Mauve-toned glass bangles with traditional craftsmanship.", is_best_seller: 1, in_stock: 1, tags: "bangles,glass,set" },
  { id: 301, category: "fashion", name: "Necklace & Pendant", price: 199, original_price: 349, image: "https://i.pinimg.com/736x/4b/c2/97/4bc297036b779d1ed1e298a9feb4b931.jpg", hover_image: "https://i.pinimg.com/736x/01/3a/e1/013ae1e624689144ac4c3edbbc2f22aa.jpg", rating: 3.9, reviews: 54, description: "A versatile necklace and pendant combo.", is_best_seller: 0, in_stock: 1, tags: "necklace,pendant" },
  { id: 302, category: "fashion", name: "Bracelet & Anklets", price: 79, original_price: 149, image: "https://i.pinimg.com/1200x/1f/0e/c0/1f0ec08055b37427c01d515e6f3fe23c.jpg", hover_image: "https://i.pinimg.com/1200x/9f/e4/fc/9fe4fcf3c8ed0c2ead8d3d49185dfff3.jpg", rating: 4.5, reviews: 203, description: "Elegant bracelets and anklets for everyday wear.", is_best_seller: 1, in_stock: 1, tags: "bracelet,anklet" },
  { id: 401, category: "hair", name: "Scrunchie Set (5pcs)", price: 149, original_price: 249, image: "https://i.pinimg.com/736x/b0/09/05/b009051e3121e9335c4c04873f65f8c8.jpg", hover_image: "https://i.pinimg.com/736x/47/4f/2e/474f2eb6486aeb4ae0bd9f18f90fa3e8.jpg", rating: 4.6, reviews: 445, description: "Soft and colorful scrunchie set.", is_best_seller: 1, in_stock: 1, tags: "hair,scrunchie" },
  { id: 501, category: "bags", name: "Boho Jute Tote Bag", price: 599, original_price: 899, image: "https://i.pinimg.com/1200x/13/8b/04/138b04a3ff7041797bb201dc2b6059cf.jpg", hover_image: "https://i.pinimg.com/1200x/db/b2/ef/dbb2efb445da103b5fe020bcd6f5cc14.jpg", rating: 4.5, reviews: 276, description: "Stylish jute tote bag for everyday use.", is_best_seller: 1, in_stock: 1, tags: "bag,tote,jute" },
  { id: 601, category: "new-arrivals", name: "Geometric Hoop Earrings", price: 149, original_price: 249, image: "https://i.pinimg.com/736x/fa/17/1e/fa171ed9e8e41eab8e104027c28332bb.jpg", hover_image: "https://i.pinimg.com/736x/9a/b9/92/9ab9922f915387c4133893cf48f3188c.jpg", rating: 4.4, reviews: 43, description: "Modern geometric hoop earrings.", is_best_seller: 1, in_stock: 1, tags: "earrings,hoop,new" },
];

const stmt = db.prepare(`
  INSERT OR REPLACE INTO products (id, category, name, price, original_price, image, hover_image, rating, reviews, description, is_best_seller, in_stock, tags)
  VALUES (@id, @category, @name, @price, @original_price, @image, @hover_image, @rating, @reviews, @description, @is_best_seller, @in_stock, @tags)
`);

const insertAll = db.transaction((prods) => {
  for (const p of prods) stmt.run(p);
});

insertAll(products);
console.log(`✅ Seeded ${products.length} products`);
