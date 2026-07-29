import jwt from 'jsonwebtoken';

export function createAuthToken(user) {

    const tokenPayload = {
        id: user.id,
        email: user.email,
    };

    const token = jwt.sign(tokenPayload, process.env.AUTH_SECRET, { expiresIn: '1h' });

    return token;
};




export function extractIdFromToken(token) {
    if (!token) {
        return null;
    }

    try {
        const decoded = jwt.decode(token);
        return decoded && decoded.id ? decoded.id : null;
    } catch (error) {
        return null;
    }
}

export function verifyAndGetId(token, secret) {
    if (!token || !secret) {
        return null;
    }

    try {
        const decoded = jwt.verify(token, secret);
        return decoded && decoded.id ? decoded.id : null;
    } catch (error) {
        // Fails if token is expired, invalid, or signature doesn't match
        return null;
    }
}