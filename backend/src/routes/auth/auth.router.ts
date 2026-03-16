import { Router } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/auth/auth.controller';

const router = Router();

router.post('/google', Credential.Guest, Controller.googleAuth);
router.get('/check', Credential.Guest, Controller.verifyToken);

export default router;