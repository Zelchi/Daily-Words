import type { AddPhrasePendingInput, MoveToSentInput, MoveToPendingInput } from '@routes/worker/worker.dtos';
import Database from '@shared/database';

const getAllActiveUsers = async () => {
    return await Database.user.findMany({
        where: { deletedAt: null },
        include: {
            categories: true,
            currentPhrases: true,
            sentPhrases: true,
            pendingPhrases: true,
        },
    });
}

const getAvailablePhrases = async (categoryId: string, userId: string) => {
    return await Database.phrase.findMany({
        where: {
            categoryId,
            AND: [
                { NOT: { sentTo: { some: { userId } } } },
                { NOT: { pendingFor: { some: { userId } } } },
            ]
        },
    });
}

const addPhrasePending = async (data: AddPhrasePendingInput) => {
    return await Database.phrasePending.create({
        data,
    });
}

const removePendingPhrase = async (userId: string, phraseId: string) => {
    return await Database.phrasePending.deleteMany({
        where: { userId, phraseId },
    });
}

const getUserPendingPhrases = async (userId: string, categoryId: string) => {
    return await Database.phrasePending.findMany({
        where: {
            userId,
            phrase: { categoryId }
        },
        include: { phrase: true },
    });
}

const getUserSentPhrases = async (userId: string, categoryId: string) => {
    return await Database.phraseSent.findMany({
        where: {
            userId,
            phrase: { categoryId }
        },
        include: { phrase: true },
    });
}

const addCurrentPhrase = async (userId: string, phraseId: string) => {
    return await Database.user.update({
        where: { id: userId },
        data: {
            currentPhrases: {
                connect: { id: phraseId }
            }
        },
    });
}


const removeCurrentPhrase = async (userId: string, phraseId: string) => {
    return await Database.user.update({
        where: { id: userId },
        data: {
            currentPhrases: {
                disconnect: { id: phraseId }
            }
        },
    });
}

const moveToSent = async (data: MoveToSentInput) => {
    await Database.$transaction(async (tx) => {
        await tx.phraseSent.create({
            data,
        });

        await tx.phrasePending.deleteMany({
            where: {
                userId: data.userId,
                phraseId: data.phraseId,
            },
        });
    });
}

const moveToPending = async (data: MoveToPendingInput) => {
    await Database.$transaction(async (tx) => {
        await tx.phrasePending.create({
            data,
        });

        await tx.phraseSent.deleteMany({
            where: {
                userId: data.userId,
                phraseId: data.phraseId,
            },
        });
    });
}


export default {
    getAllActiveUsers,
    getAvailablePhrases,
    addPhrasePending,
    getUserPendingPhrases,
    getUserSentPhrases,
    addCurrentPhrase,
    removeCurrentPhrase,
    moveToSent,
    moveToPending,
    removePendingPhrase,
};
