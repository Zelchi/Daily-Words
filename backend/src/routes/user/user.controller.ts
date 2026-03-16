import type { Request, Response } from 'express';
import DTO from '@routes/user/user.dtos';
import Repository from '@routes/user/user.repository';

const getProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;
        const user = await Repository.getUserById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json(DTO.OutputProfile.parse({ user }));
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching profile' });
    }
};

const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;
        const data = DTO.InputUpdateUser.parse(req.body);

        const user = await Repository.updateUser(userId, data);

        return res.status(200).json(DTO.OutputUser.parse(user));
    } catch (error) {
        return res.status(400).json({ message: 'Error updating profile' });
    }
};

const deleteAccount = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;
        await Repository.deleteUser(userId);

        return res.status(200).json({ message: 'Account deleted successfully' });
    } catch (error) {
        return res.status(500).json({ message: 'Error deleting account' });
    }
};

const updateUserCategories = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const data = DTO.InputUpdateUserCategories.parse(req.body);
        const user = await Repository.updateUserCategories(userId, data);

        return res.status(200).json(DTO.OutputUser.parse(user));
    } catch (error) {
        return res.status(400).json({ message: 'Error updating user categories' });
    }
};

export default {
    getProfile,
    updateProfile,
    deleteAccount,
    updateUserCategories,
};