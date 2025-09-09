import { validationResult } from 'express-validator';
import Worker from '../models/Worker.js';
import Category from '../models/Category.js';

export const listWorkers = async (req, res) => {
  const { category, q, min, max, page = 1, limit = 12 } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) filter.$or = [
    { title: { $regex: q, $options: 'i' } },
    { bio: { $regex: q, $options: 'i' } },
    { address: { $regex: q, $options: 'i' } },
  ];
  if (min || max) filter.price = {};
  if (min) filter.price.$gte = Number(min);
  if (max) filter.price.$lte = Number(max);

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Worker.find(filter).populate('user', 'name').populate('category', 'name').skip(skip).limit(Number(limit)).sort({ createdAt: -1 }),
    Worker.countDocuments(filter)
  ]);

  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
};

export const getWorker = async (req, res) => {
  const { id } = req.params;
  const worker = await Worker.findById(id).populate('user', 'name email phone').populate('category', 'name');
  if (!worker) return res.status(404).json({ message: 'Not found' });
  res.json(worker);
};

export const upsertMyProfile = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const userId = req.user.id;
  const { category, title, bio, address, price, priceUnit, experienceYears, isAvailable } = req.body;

  const cat = await Category.findById(category);
  if (!cat) return res.status(400).json({ message: 'Invalid category' });

  const update = { category, title, bio, address, price, priceUnit, experienceYears, isAvailable };
  const worker = await Worker.findOneAndUpdate({ user: userId }, update, { new: true, upsert: true, setDefaultsOnInsert: true });
  res.json(worker);
};

export const myProfile = async (req, res) => {
  const userId = req.user.id;
  const worker = await Worker.findOne({ user: userId }).populate('category', 'name');
  res.json(worker || null);
};

export const deleteWorker = async (req, res) => {
  const { id } = req.params;
  const del = await Worker.findByIdAndDelete(id);
  if (!del) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};
