import jwt from 'jsonwebtoken';

export function createAuthToken(user) {

    const tokenPayload = {
        id: user.id,
        email: user.email,
    };

    const token = jwt.sign(tokenPayload, process.env.AUTH_SECRET, { expiresIn: '1h' });

    return token;
};