import { Router } from 'express';
import { generateReport } from '../controllers/reportController';
import { authMiddleware } from '../controllers/authController';

const router = Router();

router.post('/', authMiddleware, generateReport);
router.get('/', authMiddleware, generateReport);

export default router;
