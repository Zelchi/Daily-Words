import Stripe from 'stripe';
import Repository from '@routes/payment/payment.repository';
import DTO from '@routes/payment/payment.dtos';
import { InputCreateCheckoutSession, InputCreatePortalSession } from '@routes/payment/payment.dtos';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const createCheckoutSession = async (userId: string, { priceId, successUrl, cancelUrl }: InputCreateCheckoutSession) => {
    if (!priceId) throw new Error('priceId is required');

    const payment = await Repository.getByUserId(userId);

    const session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        line_items: [{ price: priceId, quantity: 1 }],
        success_url: successUrl,
        cancel_url: cancelUrl,
        client_reference_id: userId,
        metadata: { userId },
        customer: payment?.stripeCustomerId || undefined,
    });

    return { sessionId: session.id, url: session.url };
};

const createPortalSession = async (customerId: string, { returnUrl }: InputCreatePortalSession) => {
    const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
    });

    return { url: session.url };
};

const constructWebhookEvent = (payload: Buffer, signature: string) => {
    return stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!);
};

const handleWebhookEvent = async (event: Stripe.Event) => {
    switch (event.type) {
        case 'checkout.session.completed': {
            const session = event.data.object as Stripe.Checkout.Session;
            const userId = session.client_reference_id;
            const subscriptionId = session.subscription as string | null;
            const customerId = session.customer as string | null;

            if (!userId || !subscriptionId || !customerId) return;

            const subscription = await stripe.subscriptions.retrieve(subscriptionId);

            await Repository.upsertByUserId(userId, DTO.InternalUpsertSubscriptionData.parse({
                stripeCustomerId: customerId,
                stripeSubscriptionId: subscription.id,
                status: subscription.status,
            }));

            return;
        }

        case 'customer.subscription.updated':
        case 'customer.subscription.deleted': {
            const subscription = event.data.object as Stripe.Subscription;

            await Repository.updateByStripeSubscriptionId(DTO.InternalUpdateSubscriptionData.parse({
                stripeSubscriptionId: subscription.id,
                status: subscription.status,
            }));

            return;
        }

        default: return;
    }
};

const syncSubscriptionsFromStripe = async () => {
    const payments = await Repository.listAllWithSubscription();

    let updated = 0;
    let unchanged = 0;
    let missing = 0;
    let failed = 0;

    for (const payment of payments) {
        try {
            const subscription = await stripe.subscriptions.retrieve(payment.stripeSubscriptionId);

            if (subscription.status !== payment.status) {
                await Repository.updateByStripeSubscriptionId({
                    stripeSubscriptionId: payment.stripeSubscriptionId,
                    status: subscription.status,
                });
                updated++;
            } else {
                unchanged++;
            }
        } catch (error: any) {
            if (error?.code === 'resource_missing') {
                await Repository.updateByStripeSubscriptionId({
                    stripeSubscriptionId: payment.stripeSubscriptionId,
                    status: 'canceled',
                });
                missing++;
                continue;
            }

            failed++;
        }
    }

    return {
        total: payments.length,
        updated,
        unchanged,
        missing,
        failed,
    };
};

export default {
    createCheckoutSession,
    createPortalSession,
    constructWebhookEvent,
    handleWebhookEvent,
    syncSubscriptionsFromStripe,
};