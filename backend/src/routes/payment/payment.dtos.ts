import { z } from 'zod';

const InternalUpsertSubscriptionData = z.object({
    stripeCustomerId: z.string(),
    stripeSubscriptionId: z.string(),
    status: z.string()
})

const InternalUpdateSubscriptionData = z.object({
    stripeSubscriptionId: z.string(),
    status: z.string(),
})

const InputCreateCheckoutSession = z.object({
    priceId: z.string(),
    successUrl: z.url(),
    cancelUrl: z.url(),
});

const InputCreatePortalSession = z.object({
    returnUrl: z.url(),
});

const OutputCreateCheckoutSession = z.object({
    sessionId: z.string(),
    url: z.string(),
})

const OutputCreatePortalSession = z.object({
    url: z.string()
})

export default {
    InternalUpsertSubscriptionData,
    InternalUpdateSubscriptionData,
    InputCreateCheckoutSession,
    InputCreatePortalSession,
    OutputCreateCheckoutSession,
    OutputCreatePortalSession
};

type InputCreateCheckoutSession = z.infer<typeof InputCreateCheckoutSession>;
type InputCreatePortalSession = z.infer<typeof InputCreatePortalSession>;
type InternalUpsertSubscriptionData = z.infer<typeof InternalUpsertSubscriptionData>;
type InternalUpdateSubscriptionData = z.infer<typeof InternalUpdateSubscriptionData>;

export type {
    InputCreateCheckoutSession,
    InputCreatePortalSession,
    InternalUpsertSubscriptionData,
    InternalUpdateSubscriptionData
};