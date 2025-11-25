import express from 'express';
import Category from '../models/category.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    return res.json({ success: true, count: categories.length, data: categories });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error fetching categories' });
  }
});

// POST /api/categories (protected)
router.post('/', protect, async (req, res) => {
  try {
    const { name, icon, color } = req.body;
    if (!name) return res.status(400).json({ success: false, message: 'Name required' });
    const category = await Category.create({ name, icon, color });
    return res.status(201).json({ success: true, data: category });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error creating category' });
  }
});

export default router;
