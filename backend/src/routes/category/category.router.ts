import { Router } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/category/category.controller';

const router = Router();

router.get('/', Credential.Safe, Controller.getCategories);

export default router;