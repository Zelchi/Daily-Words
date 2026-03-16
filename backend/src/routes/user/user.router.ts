import { Router } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/user/user.controller';

const router = Router();

router.get('/profile', Credential.Safe, Controller.getProfile);
router.put('/profile', Credential.Safe, Controller.updateProfile);
router.delete('/account', Credential.Safe, Controller.deleteAccount);
router.put('/categories', Credential.Safe, Controller.updateUserCategories);

export default router;