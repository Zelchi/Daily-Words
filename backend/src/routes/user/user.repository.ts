import type { InputUpdateUser, InputUpdateUserCategories } from '@routes/user/user.dtos';
import Database from '@shared/database';

const getUserById = async (userId: string) => {
    return await Database.user.findUnique({
        where: { id: userId, deletedAt: null },
        include: {
            role: true,
            categories: true,
            currentPhrases: true,
        },
    });
}

const updateUser = async (userId: string, data: InputUpdateUser) => {
    return await Database.user.update({
        where: { id: userId },
        data,
        include: {
            role: true,
            categories: true,
        },
    });
}

const deleteUser = async (userId: string) => {
    return await Database.user.update({
        where: { id: userId },
        data: { deletedAt: new Date() },
    });
}

const getUserStats = async (userId: string) => {
    const [sentCount, favoriteCount] = await Promise.all([
        Database.phraseSent.count({ where: { userId } }),
        Database.phraseFavorite.count({ where: { userId } }),
    ]);

    return { sentCount, favoriteCount };
}

const updateUserCategories = async (userId: string, data: InputUpdateUserCategories) => {
    return await Database.user.update({
        where: { id: userId },
        data: {
            categories: {
                set: data.categoryIds.map(id => ({ id })),
            },
        },
        include: {
            categories: true,
        },
    });
}

export default {
    getUserById,
    updateUser,
    deleteUser,
    getUserStats,
    updateUserCategories,
};