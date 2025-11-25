import express from 'express';
import Product from '../models/product.model.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// GET /api/products?category=&q=&limit=
router.get('/', async (req, res) => {
  try {
    const { category, q, limit, inStock } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (q) filter.name = { $regex: q, $options: 'i' };
    if (inStock !== undefined) filter.inStock = inStock === 'true';

    let query = Product.find(filter).sort({ createdAt: -1 });
    if (limit) query = query.limit(parseInt(limit, 10));

    const products = await query.exec();
    return res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error fetching products' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    return res.json({ success: true, data: product });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error fetching product' });
  }
});

// POST /api/products (protected)
router.post('/', protect, async (req, res) => {
  try {
    const { name, price, imageUrl, category, description, inStock, stock } = req.body;
    if (!name || price === undefined || !category) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    const product = await Product.create({ name, price, imageUrl, category, description, inStock, stock });
    return res.status(201).json({ success: true, data: product });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error creating product' });
  }
});

// PUT /api/products/:id (protected)
router.put('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    return res.json({ success: true, data: product });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error updating product' });
  }
});

// DELETE /api/products/:id (protected)
router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    return res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Error deleting product' });
  }
});

export default router;
