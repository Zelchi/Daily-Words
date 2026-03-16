import { Request, Response } from 'express';
import DTO from '@routes/payment/payment.dtos';
import Repository from '@routes/payment/payment.repository';
import Service from '@routes/payment/payment.services';

const createCheckoutSession = async (req: Request, res: Response) => {
    try {
        const priceId = process.env.STRIPE_PRICE_ID;
        const userId = req.body.ownerId;
        const { cancelUrl, successUrl } = DTO.InputCreateCheckoutSession.parse(req.body);

        if (!successUrl || !cancelUrl) {
            return res.status(400).json({ message: 'Missing successUrl or cancelUrl' });
        }

        if (!priceId) {
            return res.status(400).json({ message: 'Missing Stripe priceId (body.priceId or STRIPE_PRICE_ID env)' });
        }

        const session = await Service.createCheckoutSession(userId, {
            priceId,
            successUrl,
            cancelUrl,
        });

        return res.status(200).json(DTO.OutputCreateCheckoutSession.parse(session));
    } catch (error) {
        return res.status(400).json({ message: 'Could not create checkout session', error });
    }
};

const createPortalSession = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;
        const input = DTO.InputCreatePortalSession.parse(req.body);

        const payment = await Repository.getByUserId(userId);
        if (!payment?.stripeCustomerId) {
            return res.status(400).json({ message: 'Customer not found for this user' });
        }

        const returnUrl = input.returnUrl || `${process.env.FRONTEND_URL}/settings/billing`;
        const session = await Service.createPortalSession(payment.stripeCustomerId, {
            returnUrl,
        });

        return res.status(200).json(DTO.OutputCreatePortalSession.parse(session));
    } catch (error) {
        return res.status(400).json({ message: 'Could not create portal session', error });
    }
};

const webhook = async (req: Request, res: Response) => {
    try {
        const signature = req.headers['stripe-signature'];
        if (!signature || Array.isArray(signature)) {
            return res.status(400).json({ message: 'Missing stripe-signature header' });
        }

        if (!Buffer.isBuffer(req.body)) {
            return res.status(400).json({ message: 'Invalid webhook payload' });
        }

        const event = Service.constructWebhookEvent(req.body, signature);
        await Service.handleWebhookEvent(event);

        return res.status(200).json({ received: true });
    } catch (error) {
        return res.status(400).json({ message: 'Webhook error', error });
    }
};
const checkStatus = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        const payment = await Repository.getByUserId(userId);
        if (!payment) {
            return res.status(404).json({ message: 'Payment record not found' });
        }

        return res.status(200).json({ status: payment.status });
    } catch (error) {
        return res.status(400).json({ message: 'Could not check status', error });
    }
};

export default {
    createCheckoutSession,
    createPortalSession,
    webhook,
    checkStatus,
};