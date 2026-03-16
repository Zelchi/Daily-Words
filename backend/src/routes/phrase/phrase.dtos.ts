import { z } from 'zod';

const InputCreatePhrase = z.object({
    title: z.string().min(3),
    content: z.string().min(10),
    author: z.string().min(2),
    source: z.string().min(2),
    date: z.string(),
    categoryId: z.uuid(),
});

const InputUpdatePhrase = z.object({
    title: z.string().min(3).optional(),
    content: z.string().min(10).optional(),
    author: z.string().min(2).optional(),
    source: z.string().min(2).optional(),
    date: z.string().optional(),
    categoryId: z.uuid().optional(),
});

const InputFavoritePhrase = z.object({
    phraseId: z.uuid(),
});

export default {
    InputCreatePhrase,
    InputUpdatePhrase,
    InputFavoritePhrase,
};

type InputCreatePhrase = z.infer<typeof InputCreatePhrase>;
type InputUpdatePhrase = z.infer<typeof InputUpdatePhrase>;
type InputFavoritePhrase = z.infer<typeof InputFavoritePhrase>;

export type {
    InputCreatePhrase,
    InputUpdatePhrase,
    InputFavoritePhrase,
};