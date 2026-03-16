import { Router } from 'express';
import Auth from '@routes/auth/auth.router';
import Category from '@routes/category/category.router';
import User from '@routes/user/user.router';
import Phrase from '@routes/phrase/phrase.router';
import Payment from '@routes/payment/payment.router';
import Admin from '@routes/admin/admin.router';
import Worker from '@routes/worker/worker.router';

const router = Router();

router.use('/admin', Admin);
router.use('/auth', Auth);
router.use('/category', Category);
router.use('/user', User);
router.use('/phrase', Phrase);
router.use('/payment', Payment);
router.use('/worker', Worker);

export default router;