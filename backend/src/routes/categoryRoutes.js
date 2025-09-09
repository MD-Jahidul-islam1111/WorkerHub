import { Router } from 'express';
import { body } from 'express-validator';
import { listCategories, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController.js';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';

const router = Router();

router.get('/', listCategories);

router.post('/', auth(true), requireRole('admin'),
  body('name').isLength({ min: 2 }),
  createCategory
);

router.put('/:id', auth(true), requireRole('admin'), updateCategory);
router.delete('/:id', auth(true), requireRole('admin'), deleteCategory);

export default router;
