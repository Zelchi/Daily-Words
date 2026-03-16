import type { Request, Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import Repository from '@routes/auth/auth.repository';
import Token from '@shared/token';
import DTO from '@routes/auth/auth.dtos';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const googleAuth = async (req: Request, res: Response) => {
    try {
        const { token } = DTO.InputGoogleAuth.parse(req.body);

        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (!payload) return res.status(401).json({ message: 'Invalid Google token' });

        if (payload.email_verified === false) {
            return res.status(401).json({ message: 'Google email is not verified' });
        }

        const googleId = payload.sub;
        const email = payload.email;

        const derivedName = payload.name ?? payload.given_name ?? (email ? email.split('@')[0] : undefined);

        const input = DTO.InputGoogleRegister.parse({
            googleId,
            email,
            name: derivedName,
        });

        const user = await Repository.findOrCreateUserByGoogle(input);

        const jwtToken = Token.Generate({ id: user.id, email: user.email });

        res.cookie('daily-words', jwtToken, {
            path: '/',
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 24 * 14,
        });

        return res.status(200).json(DTO.OutputGoogleAuth.parse({
            message: 'Authenticated',
            token: jwtToken,
        }));

    } catch (error) {
        return res.status(401).json({ message: 'Authentication failed' });
    }
};

const verifyToken = (req: Request, res: Response) => {

    const cookieToken = (req as any).cookies?.['daily-words'] || undefined;
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : undefined;

    const token = cookieToken || bearerToken;

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = Token.Verify(token);
        return res.status(200).json({ message: 'Token is valid' });
    } catch {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

export default {
    googleAuth,
    verifyToken
};