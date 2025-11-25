import dotenv from 'dotenv';
import connectDB from './config/dbConfig.js';
import Category from './models/category.model.js';
import Product from './models/product.model.js';

dotenv.config();

const categories = [
  { name: 'Fruits', icon: '🍎', color: 'bg-red-100' },
  { name: 'Vegetables', icon: '🥬', color: 'bg-green-100' },
  { name: 'Dairy', icon: '🥛', color: 'bg-blue-100' },
  { name: 'Snacks', icon: '🍿', color: 'bg-yellow-100' },
  { name: 'Clothes', icon: '👕', color: 'bg-pink-100' },
  { name: 'Electronics', icon: '📱', color: 'bg-purple-100' },
];

const products = [
  { name: 'Tomatoes', price: 49, imageUrl: '', category: 'Vegetables', stock: 120, inStock: true },
  { name: 'Bananas', price: 39, imageUrl: '', category: 'Fruits', stock: 200, inStock: true },
  { name: 'Milk 1L', price: 65, imageUrl: '', category: 'Dairy', stock: 150, inStock: true },
  { name: 'Cheese 200g', price: 180, imageUrl: '', category: 'Dairy', stock: 40, inStock: true },
  { name: 'Potato Chips', price: 40, imageUrl: '', category: 'Snacks', stock: 300, inStock: true },
  { name: 'T-Shirt', price: 499, imageUrl: '', category: 'Clothes', stock: 80, inStock: true },
];

const seed = async () => {
  try {
    await connectDB();
    console.log('Clearing existing data...');
    await Category.deleteMany({});
    await Product.deleteMany({});

    console.log('Seeding categories...');
    const insertedCategories = await Category.insertMany(categories);
    console.log(`Inserted ${insertedCategories.length} categories`);

    console.log('Seeding products...');
    const insertedProducts = await Product.insertMany(products);
    console.log(`Inserted ${insertedProducts.length} products`);

    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error', err);
    process.exit(1);
  }
};

seed();
