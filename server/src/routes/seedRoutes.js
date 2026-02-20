const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.post('/products', async (req, res) => {
  await Product.deleteMany({});
  const products = await Product.insertMany([
    {
      name: 'Premium Wireless Headphones',
      description: 'Noise-cancelling over-ear headphones with 30-hour battery life.',
      category: 'Electronics',
      brand: 'SoundMax',
      price: 199.99,
      stock: 20,
      rating: 4.6,
      featured: true,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    },
    {
      name: 'Minimalist Smart Watch',
      description: 'Fitness tracking, heart-rate sensor, and AMOLED display.',
      category: 'Wearables',
      brand: 'Pulse',
      price: 149.99,
      stock: 15,
      rating: 4.4,
      featured: true,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    },
    {
      name: 'Urban Daypack',
      description: 'Water-resistant backpack with laptop sleeve and USB pass-through.',
      category: 'Accessories',
      brand: 'Nomad',
      price: 79.99,
      stock: 35,
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800',
    },
  ]);

  return res.status(201).json(products);
});

module.exports = router;
