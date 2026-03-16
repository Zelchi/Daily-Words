import Database from "@shared/database";
import { InternalUpsertSubscriptionData, InternalUpdateSubscriptionData } from "@routes/payment/payment.dtos";

const getByUserId = async (userId: string) => {
    return Database.payment.findUnique({ where: { userId } });
};

const upsertByUserId = async (userId: string, data: InternalUpsertSubscriptionData) => {
    return Database.payment.upsert({
        where: { userId },
        create: {
            userId,
            stripeCustomerId: data.stripeCustomerId,
            stripeSubscriptionId: data.stripeSubscriptionId,
            status: data.status,
        },
        update: {
            stripeCustomerId: data.stripeCustomerId,
            stripeSubscriptionId: data.stripeSubscriptionId,
            status: data.status,
        },
    });
};

const updateByStripeSubscriptionId = async (data: InternalUpdateSubscriptionData) => {
    const result = await Database.payment.updateMany({
        where: { stripeSubscriptionId: data.stripeSubscriptionId },
        data: {
            status: data.status,
        },
    });

    return result.count > 0;
};

const listAllWithSubscription = async () => {
    return Database.payment.findMany({
        select: {
            userId: true,
            stripeSubscriptionId: true,
            status: true,
        },
        where: {
            stripeSubscriptionId: {
                not: '',
            },
        },
    });
};

export default {
    getByUserId,
    upsertByUserId,
    updateByStripeSubscriptionId,
    listAllWithSubscription,
};