import { Router, raw } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/payment/payment.controller';

const router = Router();

router.get('/check-status', Credential.Safe, Controller.checkStatus);

router.post('/webhook', raw({ type: 'application/json' }), Credential.Guest, Controller.webhook);
router.post('/checkout-session', Credential.Safe, Controller.createCheckoutSession);
router.post('/portal-session', Credential.Safe, Controller.createPortalSession);

export default router;