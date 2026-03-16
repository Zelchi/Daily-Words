import { z } from 'zod';

const CreatePhraseDTO = z.object({
    title: z.string().min(3),
    content: z.string().min(10),
    author: z.string().min(2),
    source: z.string().min(2),
    date: z.string(),
    categoryId: z.uuid(),
});

const UpdatePhraseDTO = z.object({
    title: z.string().min(3).optional(),
    content: z.string().min(10).optional(),
    author: z.string().min(2).optional(),
    source: z.string().min(2).optional(),
    date: z.string().optional(),
    categoryId: z.uuid().optional(),
});

const CreateCategoryDTO = z.object({
    name: z.string().min(2),
});

type CreatePhraseInput = z.infer<typeof CreatePhraseDTO>;
type UpdatePhraseInput = z.infer<typeof UpdatePhraseDTO>;
type CreateCategoryInput = z.infer<typeof CreateCategoryDTO>;

export default {
    CreatePhraseDTO,
    UpdatePhraseDTO,
    CreateCategoryDTO,
}

export type {
    CreatePhraseInput,
    UpdatePhraseInput,
    CreateCategoryInput
}