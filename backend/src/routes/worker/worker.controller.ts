import type { Request, Response } from 'express';
import DTO from '@routes/worker/worker.dtos';
import Repository from '@routes/worker/worker.repository';

const getAllActiveUsers = async (req: Request, res: Response) => {
    try {
        const users = await Repository.getAllActiveUsers();
        return res.status(200).json({ users });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching users' });
    }
};

const getAvailablePhrases = async (req: Request, res: Response) => {
    try {
        const { categoryId, userId } = req.query;

        if (!categoryId || !userId) {
            return res.status(400).json({ message: 'categoryId and userId are required' });
        }

        const phrases = await Repository.getAvailablePhrases(
            categoryId as string,
            userId as string
        );

        return res.status(200).json({ phrases });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching phrases' });
    }
};

const addPhrasePending = async (req: Request, res: Response) => {
    try {
        const data = DTO.AddPhrasePendingDTO.parse(req.body);
        const pending = await Repository.addPhrasePending(data);
        return res.status(201).json({ pending });
    } catch (error) {
        return res.status(400).json({ message: 'Error adding phrase to pending' });
    }
};

const getUserPendingPhrases = async (req: Request, res: Response) => {
    try {
        let { userId } = req.params;
        const { categoryId } = req.query;

        if (Array.isArray(userId)) userId = userId[0];

        if (!categoryId) {
            return res.status(400).json({ message: 'categoryId is required' });
        }

        const phrases = await Repository.getUserPendingPhrases(userId, categoryId as string);
        return res.status(200).json({ phrases });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching pending phrases' });
    }
};

const getUserSentPhrases = async (req: Request, res: Response) => {
    try {
        let { userId } = req.params;
        const { categoryId } = req.query;

        if (Array.isArray(userId)) userId = userId[0];

        if (!categoryId) {
            return res.status(400).json({ message: 'categoryId is required' });
        }

        const phrases = await Repository.getUserSentPhrases(userId, categoryId as string);
        return res.status(200).json({ phrases });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching sent phrases' });
    }
};

const addCurrentPhrase = async (req: Request, res: Response) => {
    try {
        const { userId, phraseId } = req.body;

        if (!userId || !phraseId) {
            return res.status(400).json({ message: 'userId and phraseId are required' });
        }

        await Repository.addCurrentPhrase(userId, phraseId);
        return res.status(200).json({ message: 'Current phrase added' });
    } catch (error) {
        return res.status(400).json({ message: 'Error adding current phrase' });
    }
};

const removeCurrentPhrase = async (req: Request, res: Response) => {
    try {
        const { userId, phraseId } = req.body;

        if (!userId || !phraseId) {
            return res.status(400).json({ message: 'userId and phraseId are required' });
        }

        await Repository.removeCurrentPhrase(userId, phraseId);
        return res.status(200).json({ message: 'Current phrase removed' });
    } catch (error) {
        return res.status(400).json({ message: 'Error removing current phrase' });
    }
};

const moveToSent = async (req: Request, res: Response) => {
    try {
        const data = DTO.MoveToSentDTO.parse(req.body);
        await Repository.moveToSent(data);
        return res.status(200).json({ message: 'Phrase moved to sent' });
    } catch (error) {
        return res.status(400).json({ message: 'Error moving phrase to sent' });
    }
};

const moveToPending = async (req: Request, res: Response) => {
    try {
        const data = DTO.MoveToPendingDTO.parse(req.body);
        await Repository.moveToPending(data);
        return res.status(200).json({ message: 'Phrase moved to pending' });
    } catch (error) {
        return res.status(400).json({ message: 'Error moving phrase to pending' });
    }
};

export default {
    getAllActiveUsers,
    getAvailablePhrases,
    addPhrasePending,
    getUserPendingPhrases,
    getUserSentPhrases,
    addCurrentPhrase,
    removeCurrentPhrase,
    moveToSent,
    moveToPending
};
