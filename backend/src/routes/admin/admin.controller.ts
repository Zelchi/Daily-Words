import type { Request, Response } from 'express';
import DTO from '@routes/admin/admin.dtos';
import Repository from '@routes/admin/admin.repository';

const createPhrase = async (req: Request, res: Response) => {
    try {
        const data = DTO.CreatePhraseDTO.parse(req.body);
        const phrase = await Repository.createPhrase(data);

        return res.status(201).json({ phrase });
    } catch (error) {
        return res.status(400).json({ message: 'Error creating phrase' });
    }
};

const updatePhrase = async (req: Request, res: Response) => {
    try {
        let { id } = req.params;
        if (Array.isArray(id)) id = id[0];

        const data = DTO.UpdatePhraseDTO.parse(req.body);
        const phrase = await Repository.updatePhrase(id, data);

        return res.status(200).json({ phrase });
    } catch (error) {
        return res.status(400).json({ message: 'Error updating phrase' });
    }
};

const deletePhrase = async (req: Request, res: Response) => {
    try {
        let { id } = req.params;
        if (Array.isArray(id)) id = id[0];
        await Repository.deletePhrase(id);

        return res.status(200).json({ message: 'Phrase deleted' });
    } catch (error) {
        return res.status(400).json({ message: 'Error deleting phrase' });
    }
};

const getAllPhrases = async (req: Request, res: Response) => {
    try {
        const phrases = await Repository.getAllPhrases();

        return res.status(200).json({ phrases });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching phrases' });
    }
};

const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Repository.getCategories();

        return res.status(200).json({ categories });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching categories' });
    }
};

const createCategory = async (req: Request, res: Response) => {
    try {
        const data = DTO.CreateCategoryDTO.parse(req.body);
        const category = await Repository.createCategory(data);

        return res.status(201).json({ category });
    } catch (error) {
        return res.status(400).json({ message: 'Error creating category' });
    }
};

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await Repository.getAllUsers();

        return res.status(200).json({ users });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching users' });
    }
};

export default {
    createPhrase,
    updatePhrase,
    deletePhrase,
    getAllPhrases,
    getCategories,
    createCategory,
    getAllUsers
};