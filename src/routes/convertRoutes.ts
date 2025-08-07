import { Router } from 'express';
import { convertMp4ToMp3 } from '../controllers/convertController';

const router = Router();

router.post('/', convertMp4ToMp3);

export default router;