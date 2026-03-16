import { z } from 'zod';

const InputGoogleAuth = z.object({
    token: z.string().min(1, { message: 'Google token is required' }),
});

const InputGoogleRegister = z.object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.email({ message: 'Invalid email address' }),
    googleId: z.string().min(1, { message: 'Google ID is required' }),
});

const OutputGoogleAuth = z.object({
    message: z.string(),
    token: z.string().min(1, { message: 'Google token is required' }),
});

export default {
    InputGoogleAuth,
    InputGoogleRegister,
    OutputGoogleAuth,
};

type InputGoogleAuth = z.infer<typeof InputGoogleAuth>;
type InputGoogleRegister = z.infer<typeof InputGoogleRegister>;

export type {
    InputGoogleAuth,
    InputGoogleRegister
};