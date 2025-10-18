import { Router } from 'express';
import { connectDB } from '../models/index';

const router = Router();

router.get('/', async (req, res) => {
  await connectDB();
  res.json({ message: 'Fetched all users (mock)' });
});

export default router;
