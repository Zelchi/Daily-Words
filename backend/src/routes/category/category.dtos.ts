import { z } from "zod";

const OutputCategory = z.object({
    id: z.uuid(),
    name: z.string(),
})

const OutputCategories = z.object({
    categories: z.array(OutputCategory).default([]),
})

export default {
    OutputCategory,
    OutputCategories,
}