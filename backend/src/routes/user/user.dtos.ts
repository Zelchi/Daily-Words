import { z } from 'zod';
import CategoryDTO from "@routes/category/category.dtos"

const OutputUser = z.object({
    id: z.uuid(),
    name: z.string(),
    categories: z.array(CategoryDTO.OutputCategory).default([]),
});

const OutputProfile = z.object({
    user: OutputUser,
});

const InputUpdateUser = z.object({
    name: z.string().min(2).optional(),
    email: z.email().optional(),
})

const InputUpdateUserCategories = z.object({
    categoryIds: z.array(z.uuid()).min(1),
})

type InputUpdateUser = z.infer<typeof InputUpdateUser>;
type InputUpdateUserCategories = z.infer<typeof InputUpdateUserCategories>;

export default {
    InputUpdateUser,
    InputUpdateUserCategories,
    OutputUser,
    OutputProfile,
};

export type {
    InputUpdateUser,
    InputUpdateUserCategories,
};