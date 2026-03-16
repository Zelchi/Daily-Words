import type { Request, Response } from "express";
import DTO from "@routes/category/category.dtos"
import Repository from '@routes/category/category.repository';

const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Repository.getCategories();
        return res.status(200).json(DTO.OutputCategories.parse({ categories }));
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching categories' });
    }
}

export default {
    getCategories
}