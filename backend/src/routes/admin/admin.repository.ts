import type { CreateCategoryInput, CreatePhraseInput, UpdatePhraseInput } from '@routes/admin/admin.dtos';
import Database from '@shared/database';

const createPhrase = async (data: CreatePhraseInput) => {
    return await Database.phrase.create({
        data,
        include: { category: true },
    });
}

const updatePhrase = async (phraseId: string, data: UpdatePhraseInput) => {
    return await Database.phrase.update({
        where: { id: phraseId },
        data,
        include: { category: true },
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

const getCategories = async () => {
    return await Database.category.findMany({
        include: { _count: { select: { phrases: true } } },
    });
}

const createCategory = async (data: CreateCategoryInput) => {
    return await Database.category.create({ data });
}

const getAllUsers = async () => {
    return await Database.user.findMany({
        where: { deletedAt: null },
        include: {
            role: true,
            categories: true,
            currentPhrases: true,
        },
        orderBy: { createdAt: 'desc' },
    });
}

export default {
    createPhrase,
    updatePhrase,
    deletePhrase,
    getAllPhrases,
    getCategories,
    createCategory,
    getAllUsers
};