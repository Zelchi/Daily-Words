import { Router } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/phrase/phrase.controller';

const router = Router();

router.get('/today', Credential.Safe, Controller.getToday);
router.get('/favorites', Credential.Safe, Controller.getFavorites);
router.post('/favorites', Credential.Safe, Controller.addToFavorites);
router.delete('/favorites', Credential.Safe, Controller.removeFromFavorites);
router.get('/history', Credential.Safe, Controller.getHistory);

export default router;