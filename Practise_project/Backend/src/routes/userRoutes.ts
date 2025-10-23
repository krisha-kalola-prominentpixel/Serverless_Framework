import { Router } from 'express';
import { connectDB } from '../models';
import User  from '../models/user';

const router = Router();

router.get('/', async (req, res) => {
  try {
    await connectDB()
    const users = await User.findAll()
    res.json(users)
  } catch (err) {
    console.error(err)
    res.json({ error: 'Failed' })
  }
});

export default router;
