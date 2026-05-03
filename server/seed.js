// Seed script - populates DB with sample data for testing
// Run with: npm run seed

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Apple iPhone 15 Pro',
    price: 79999,
    description: 'The most powerful iPhone ever. Features the A17 Pro chip, titanium design, and a 48MP main camera system with 5x optical zoom.',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80',
    category: 'Electronics',
    stock: 50,
    rating: 4.8,
    numReviews: 1240,
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    price: 89999,
    description: 'Galaxy AI is here. The ultimate Galaxy experience with built-in S Pen, 200MP camera, and all-day intelligent battery.',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80',
    category: 'Electronics',
    stock: 40,
    rating: 4.7,
    numReviews: 890,
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    price: 24999,
    description: 'Industry-leading noise cancellation with 30-hour battery life. Crystal clear hands-free calling and Alexa built-in.',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80',
    category: 'Electronics',
    stock: 75,
    rating: 4.9,
    numReviews: 2100,
  },
  {
    name: 'MacBook Air M3',
    price: 114900,
    description: '15-inch MacBook Air with M3 chip. Supercharged by Apple M3 for blazing-fast performance and up to 18 hours battery life.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80',
    category: 'Electronics',
    stock: 30,
    rating: 4.9,
    numReviews: 765,
  },
  {
    name: 'Nike Air Max 270',
    price: 8995,
    description: 'Inspired by two icons of Air: the Air Max 180 and Air Max 93. Features the largest heel Air unit yet for exceptional comfort.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    category: 'Fashion',
    stock: 120,
    rating: 4.5,
    numReviews: 3200,
  },
  {
    name: 'Levi\'s 501 Original Jeans',
    price: 3499,
    description: 'The original blue jean since 1873. A straight leg cut with a button fly—the icon that started it all.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80',
    category: 'Fashion',
    stock: 200,
    rating: 4.4,
    numReviews: 5600,
  },
  {
    name: 'Atomic Habits by James Clear',
    price: 499,
    description: 'The #1 New York Times bestseller. A revolutionary system to get 1% better every day with tiny changes that deliver remarkable results.',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80',
    category: 'Books',
    stock: 300,
    rating: 4.8,
    numReviews: 12000,
  },
  {
    name: 'Instant Pot Duo 7-in-1',
    price: 7999,
    description: 'Pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker and warmer all in one. Perfect for busy families.',
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&q=80',
    category: 'Home & Kitchen',
    stock: 60,
    rating: 4.6,
    numReviews: 4800,
  },
  {
    name: 'Yoga Mat Premium Extra Thick',
    price: 1299,
    description: 'Extra thick 6mm non-slip yoga mat with carry strap. Eco-friendly TPE material, perfect for yoga, pilates, and floor exercises.',
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500&q=80',
    category: 'Sports',
    stock: 150,
    rating: 4.3,
    numReviews: 2340,
  },
  {
    name: 'Maybelline Fit Me Foundation',
    price: 549,
    description: 'Matte + Poreless foundation that controls shine and minimizes the look of pores. Natural finish suitable for normal to oily skin.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80',
    category: 'Beauty',
    stock: 250,
    rating: 4.2,
    numReviews: 6700,
  },
  {
    name: 'Nintendo Switch OLED',
    price: 34999,
    description: 'Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen with the Nintendo Switch system.',
    image: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=500&q=80',
    category: 'Electronics',
    stock: 80,
    rating: 4.8,
    numReviews: 4500,
  },
  {
    name: 'Dell XPS 15 Laptop',
    price: 189999,
    description: '15.6 inch OLED touch laptop packed with power thanks to 13th Gen Intel Core processors and NVIDIA 40-series graphics.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80',
    category: 'Electronics',
    stock: 45,
    rating: 4.6,
    numReviews: 850,
  },
  {
    name: 'Adidas Ultraboost 22',
    price: 15999,
    description: 'Running shoes that return energy with every step. Made in part with recycled materials.',
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500&q=80',
    category: 'Fashion',
    stock: 150,
    rating: 4.7,
    numReviews: 2400,
  },
  {
    name: 'Ray-Ban Classic Aviator',
    price: 12500,
    description: 'The iconic pilot style sunglasses that go with almost any style.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80',
    category: 'Fashion',
    stock: 200,
    rating: 4.8,
    numReviews: 3200,
  },
  {
    name: 'The Psychology of Money',
    price: 399,
    description: 'Timeless lessons on wealth, greed, and happiness. Doing well with money isn’t necessarily about what you know. It’s about how you behave.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&q=80',
    category: 'Books',
    stock: 400,
    rating: 4.9,
    numReviews: 18000,
  },
  {
    name: 'Dune by Frank Herbert',
    price: 599,
    description: 'A masterpiece of science fiction and the basis for the epic film. Set on the desert planet Arrakis.',
    image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=500&q=80',
    category: 'Books',
    stock: 120,
    rating: 4.8,
    numReviews: 8900,
  },
  {
    name: 'Ninja Professional Blender',
    price: 8999,
    description: 'Features a sleek design and outstanding performance with 1000 watts of professional power.',
    image: 'https://images.unsplash.com/photo-1585237731720-61b4bd7ee2b0?w=500&q=80',
    category: 'Home & Kitchen',
    stock: 85,
    rating: 4.6,
    numReviews: 3200,
  },
  {
    name: 'Nespresso Vertuo Coffee Machine',
    price: 14500,
    description: 'Brews 4 different cup sizes at the touch of a button. Creates coffee with rich crema.',
    image: 'https://images.unsplash.com/photo-1581442183210-91cd2dc1404c?w=500&q=80',
    category: 'Home & Kitchen',
    stock: 60,
    rating: 4.7,
    numReviews: 1540,
  },
  {
    name: 'Dumbbell Set with Rack',
    price: 3500,
    description: 'Set of 3 pairs of dumbbells (2, 3, 5 lbs) with a convenient storage rack. Ideal for strength training.',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500&q=80',
    category: 'Sports',
    stock: 90,
    rating: 4.5,
    numReviews: 1200,
  },
  {
    name: 'Spalding Indoor/Outdoor Basketball',
    price: 2499,
    description: 'Official size and weight. Composite leather cover provides a great grip and feel.',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500&q=80',
    category: 'Sports',
    stock: 110,
    rating: 4.7,
    numReviews: 3600,
  },
  {
    name: 'CeraVe Hydrating Facial Cleanser',
    price: 950,
    description: 'Formulated with hyaluronic acid and 3 essential ceramides. Cleanses and hydrates without disrupting the skin barrier.',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&q=80',
    category: 'Beauty',
    stock: 300,
    rating: 4.7,
    numReviews: 21000,
  },
  {
    name: 'Revlon One-Step Hair Dryer',
    price: 3899,
    description: 'Delivers gorgeous volume and brilliant shine in a single step.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&q=80',
    category: 'Beauty',
    stock: 150,
    rating: 4.6,
    numReviews: 12500,
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected for seeding');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing products and users');

    // Insert products
    await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${sampleProducts.length} products`);

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@miniamazon.com',
      password: 'admin123',
      isAdmin: true,
    });
    console.log(`✅ Admin created: ${admin.email} / password: admin123`);

    // Create sample regular user
    const user = await User.create({
      name: 'Test User',
      email: 'user@miniamazon.com',
      password: 'user123',
      isAdmin: false,
    });
    console.log(`✅ User created: ${user.email} / password: user123`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Login: admin@miniamazon.com / admin123');
    console.log('User Login:  user@miniamazon.com  / user123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDB();
