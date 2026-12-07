import { Router } from 'express';
import favoriteControl from '../controllers/favoriteControl.js';
import isTokenValid from '../middleware/isTokenValid.js';

const router = Router();

router.get('/', isTokenValid, favoriteControl.getFavorites);
router.post('/', isTokenValid, favoriteControl.add);
router.delete('/:siteId', isTokenValid, favoriteControl.remove);

export default router;
