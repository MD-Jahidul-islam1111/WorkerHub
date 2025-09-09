import { validationResult } from 'express-validator';
import slugify from 'slugify';
import Category from '../models/Category.js';

export const listCategories = async (req, res) => {
  const cats = await Category.find().sort({ name: 1 });
  res.json(cats);
};

export const createCategory = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, description } = req.body;
  const slug = slugify(name, { lower: true, strict: true });
  const existing = await Category.findOne({ slug });
  if (existing) return res.status(409).json({ message: 'Category already exists' });
  const cat = await Category.create({ name, description, slug });
  res.status(201).json(cat);
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  const slug = name ? slugify(name, { lower: true, strict: true }) : undefined;
  const cat = await Category.findByIdAndUpdate(id, { name, description, ...(slug ? { slug } : {}) }, { new: true });
  if (!cat) return res.status(404).json({ message: 'Not found' });
  res.json(cat);
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  const cat = await Category.findByIdAndDelete(id);
  if (!cat) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};
