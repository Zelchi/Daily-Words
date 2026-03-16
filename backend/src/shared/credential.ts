import { Request, Response, NextFunction } from 'express';
import database from '@shared/database';
import Token from '@shared/token';
import { Roles } from '@type/roles';

const Guest = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1] || '';

    if (req.body?.ownerId) return res.status(401).json({ error: 'Sending the ownerId in the body is not allowed!' });

    if (token) {
        const decoded = Token.Verify(token);
        if (!req.body) req.body = {};
        if (!req.headers) req.headers = {};
        req.body.ownerId = decoded.id;
    }

    return next();
};

const Safe = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1] || '';
    if (!token) return res.status(401).json({ error: 'Where is the Token?' });

    if (req.body?.ownerId) return res.status(401).json({ error: 'Sending the ownerId in the body is not allowed!' });

    try {
        const decoded = Token.Verify(token);
        if (!req.body) req.body = {};
        if (!req.headers) req.headers = {};
        req.body.ownerId = decoded.id;
        return next();
    } catch {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

const Admin = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1] || '';
    if (!token) return res.status(401).json({ error: 'Where is the Token?' });

    if (req.body?.ownerId) return res.status(401).json({ error: 'Sending the ownerId in the body is not allowed!' });

    try {
        const decoded = Token.Verify(token);
        const user = await database.user.findUnique({ where: { id: decoded.id }, include: { role: true } })

        if (!user || user.role.name !== Roles.ADMIN) {
            return res.status(403).json({
                error: 'Access denied. Admins only.'
            });
        }

        if (!req.body) req.body = {};
        if (!req.headers) req.headers = {};
        req.body.ownerId = decoded.id;
        return next();
    } catch {
        return res.status(401).json({ error: 'Invalid token' });
    }

}

const Worker = async (req: Request, res: Response, next: NextFunction) => {
    const workerKey = req.header('x-worker-key') || '';

    if (!process.env.WORKER_KEY) {
        return res.status(500).json({ error: 'WORKER_KEY is not configured on server.' });
    }

    if (workerKey !== process.env.WORKER_KEY) {
        return res.status(403).json({ error: 'Access denied. Workers only.' });
    }

    return next();
};

export default { Guest, Safe, Admin, Worker };