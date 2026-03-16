import type { Request, Response } from 'express';
import DTO from '@routes/phrase/phrase.dtos';
import Repository from '@routes/phrase/phrase.repository';

const getToday = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        const phrase = await Repository.getTodayPhrase(userId);

        return res.status(200).json({ phrase });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching today phrase' });
    }
};

const getFavorites = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        const favorites = await Repository.getUserFavorites(userId);

        return res.status(200).json({ favorites });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching favorites' });
    }
};

const addToFavorites = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        const { phraseId } = DTO.InputFavoritePhrase.parse(req.body);
        const favorite = await Repository.addFavorite(userId, phraseId);

        return res.status(201).json({ favorite });
    } catch (error) {
        return res.status(400).json({ message: 'Error adding to favorites' });
    }
};

const removeFromFavorites = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        const { phraseId } = DTO.InputFavoritePhrase.parse(req.body);
        await Repository.removeFavorite(userId, phraseId);

        return res.status(200).json({ message: 'Removed from favorites' });
    } catch (error) {
        return res.status(400).json({ message: 'Error removing from favorites' });
    }
};

const getHistory = async (req: Request, res: Response) => {
    try {
        const userId = req.body.ownerId;

        const history = await Repository.getUserHistory(userId);
        return res.status(200).json({ history });

    } catch (error) {
        return res.status(500).json({ message: 'Error fetching history' });
    }
};

export default {
    getToday,
    getFavorites,
    addToFavorites,
    removeFromFavorites,
    getHistory,
};