import Database from '@shared/database';
import type { InputCreatePhrase, InputUpdatePhrase } from '@routes/phrase/phrase.dtos';

const getTodayPhrase = async (userId: string, categoryId?: string) => {
    const user = await Database.user.findUnique({
        where: { id: userId },
        include: {
            currentPhrases: {
                where: categoryId ? { categoryId } : undefined,
            },
        },
    });

    if (user?.currentPhrases && user.currentPhrases.length > 0) {
        return user.currentPhrases;
    }

    const pendingPhrases = await Database.phrasePending.findMany({
        where: {
            userId,
            phrase: categoryId ? { categoryId } : undefined,
        },
        include: { phrase: true },
        orderBy: { createdAt: 'asc' },
    });

    if (pendingPhrases.length === 0) {
        return [];
    }

    const results = [];
    for (const pending of pendingPhrases) {
        await Database.user.update({
            where: { id: userId },
            data: {
                currentPhrases: {
                    connect: { id: pending.phraseId }
                }
            },
        });

        await Database.phrasePending.delete({
            where: { id: pending.id },
        });

        await Database.phraseSent.create({
            data: {
                userId,
                phraseId: pending.phraseId,
            },
        });

        results.push(pending.phrase);
    }

    return results;
}

const getUserFavorites = async (userId: string) => {
    return await Database.phraseFavorite.findMany({
        where: { userId },
        include: { phrase: true },
        orderBy: { createdAt: 'desc' },
    });
}

const addFavorite = async (userId: string, phraseId: string) => {
    return await Database.phraseFavorite.create({
        data: { userId, phraseId },
    });
}

const removeFavorite = async (userId: string, phraseId: string) => {
    return await Database.phraseFavorite.deleteMany({
        where: { userId, phraseId },
    });
}

const getUserHistory = async (userId: string) => {
    return await Database.phraseSent.findMany({
        where: { userId },
        include: { phrase: true },
        orderBy: { sentAt: 'desc' },
        take: 30,
    });
}

const createPhrase = async (data: InputCreatePhrase) => {
    return await Database.phrase.create({ data });
}

const updatePhrase = async (phraseId: string, data: InputUpdatePhrase) => {
    return await Database.phrase.update({
        where: { id: phraseId },
        data,
    });
}

const deletePhrase = async (phraseId: string) => {
    return await Database.phrase.delete({
        where: { id: phraseId },
    });
}

const getAllPhrases = async () => {
    return await Database.phrase.findMany({
        include: { category: true },
        orderBy: { createdAt: 'desc' },
    });
}

export default {
    getTodayPhrase,
    getUserFavorites,
    addFavorite,
    removeFavorite,
    getUserHistory,
    createPhrase,
    updatePhrase,
    deletePhrase,
    getAllPhrases,
};