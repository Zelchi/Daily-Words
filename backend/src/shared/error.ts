import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

class Error {

    public Zod = (error: Error, req: Request, res: Response, next: NextFunction) => {
        if (error instanceof ZodError) {
            return res.status(400).json({
                message: 'Validation error',
                errors: error.issues
            });
        }

        console.error(error);
        return res.status(500).json({ message: 'Internal server error' });
    }

}

export default new Error();