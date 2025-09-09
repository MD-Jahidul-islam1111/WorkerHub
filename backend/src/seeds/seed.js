import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Worker from '../models/Worker.js';

dotenv.config();

async function seed() {
  await connectDB();

  // Clear old data
  await Promise.all([User.deleteMany({}), Category.deleteMany({}), Worker.deleteMany({})]);

  // Create admin + customer
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@workerhub.test',
    password: 'admin123',
    role: 'admin'
  });

  const customer = await User.create({
    name: 'Alice Customer',
    email: 'alice@test.com',
    password: 'alice123',
    role: 'customer',
    address: 'Dhaka'
  });

  // Create 15 categories
  const categories = await Category.insertMany([
    // First 5
    { name: 'Plumber', slug: 'plumber', description: 'Pipes, leaks, fittings' },
    { name: 'Teacher', slug: 'teacher', description: 'Private tutor, coaching' },
    { name: 'Electrician', slug: 'electrician', description: 'Wiring, appliances' },
    { name: 'Maid', slug: 'maid', description: 'Housekeeping, cleaning' },
    { name: 'Paperboy', slug: 'paperboy', description: 'Newspaper delivery' },

    // Next 5
    { name: 'Driver', slug: 'driver', description: 'Personal driver, rides' },
    { name: 'Cook', slug: 'cook', description: 'Home cooking, catering' },
    { name: 'Painter', slug: 'painter', description: 'House, furniture painting' },
    { name: 'Carpenter', slug: 'carpenter', description: 'Woodwork, furniture' },
    { name: 'Mechanic', slug: 'mechanic', description: 'Car, bike repair' },

    // Last 5
    { name: 'Photographer', slug: 'photographer', description: 'Photoshoots, events' },
    { name: 'Gardener', slug: 'gardener', description: 'Lawn, plants, garden care' },
    { name: 'Babysitter', slug: 'babysitter', description: 'Childcare, nanny' },
    { name: 'Security Guard', slug: 'security-guard', description: 'Home/office security' },
    { name: 'Tailor', slug: 'tailor', description: 'Dressmaking, alterations' }
  ]);

  // Add 10 workers per category
  for (const category of categories) {
    for (let i = 1; i <= 10; i++) {
      const workerUser = await User.create({
        name: `${category.name} Worker ${i}`,
        email: `${category.slug}${i}@test.com`,
        password: 'password123',
        role: 'worker',
        phone: `017${Math.floor(10000000 + Math.random() * 89999999)}`
      });

      await Worker.create({
        user: workerUser._id,
        category: category._id,
        title: `Skilled ${category.name}`,
        bio: `I am a professional ${category.name.toLowerCase()} with ${i} years of experience.`,
        address: `Area ${i}, Dhaka`,
        price: 500 + i * 50,
        priceUnit: i % 2 === 0 ? 'day' : 'hour',
        experienceYears: i
      });
    }
  }

  console.log('✅ Seed complete: Admin, Customer, 15 Categories, 150 Workers created.');
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
