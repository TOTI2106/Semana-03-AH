import express from 'express';
import { newUser, listUsers } from '../controllers/UserController.js';
const router = express.Router();

router.get('/', listUsers);
router.post('/', newUser);

export default router;