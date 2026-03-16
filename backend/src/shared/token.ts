import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'default';

interface UserCredential {
    id: string;
    email: string;
}

class Token {

    public Generate = (user: UserCredential): string => {
        try {
            return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '14d' });
        } catch {
            throw new Error('Error generating token');
        }
    };

    public Verify = (token: string): UserCredential => {
        try {
            return jwt.verify(token, JWT_SECRET) as UserCredential;
        } catch {
            throw new Error('Invalid or expired token');
        }
    };

}

export default new Token();