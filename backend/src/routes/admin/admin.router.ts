import { Router } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/admin/admin.controller';

const router = Router();

router.post('/phrases', Credential.Admin, Controller.createPhrase);
router.put('/phrases/:id', Credential.Admin, Controller.updatePhrase);
router.delete('/phrases/:id', Credential.Admin, Controller.deletePhrase);
router.get('/phrases', Credential.Admin, Controller.getAllPhrases);

router.get('/categories', Credential.Admin, Controller.getCategories);
router.post('/categories', Credential.Admin, Controller.createCategory);

router.get('/users', Credential.Admin, Controller.getAllUsers);

export default router;