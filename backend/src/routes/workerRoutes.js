// src/routes/workerRoutes.js
import express from 'express';
import Worker from '../models/Worker.js';

const router = express.Router();

// GET /api/workers
// Supports ?category=xxx&q=keyword&page=1&limit=12
router.get('/', async (req, res) => {
  try {
    const { category, q, page = 1, limit = 12 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { bio: { $regex: q, $options: 'i' } },
        { address: { $regex: q, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Worker.find(filter)
        .populate('user', 'name email phone')
        .populate('category', 'name')
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Worker.countDocuments(filter)
    ]);

    res.json({ items, total, page: Number(page) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/workers/:id
router.get('/:id', async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('category', 'name')
      .lean();

    if (!worker) return res.status(404).json({ message: 'Worker not found' });

    res.json(worker);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
