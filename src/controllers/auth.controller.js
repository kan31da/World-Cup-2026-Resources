import { Router } from 'express';
import { createUserSchema } from '../schemas/auth.schema.js';
import { getErrorMessage } from '../utils/errorUtils.js';
import { authService } from '../services/index.js';
import { createAuthToken } from '../utils/token.utils.js';
import { isAuthenticated, isGuest } from '../middlewares/auth.middleware.js';

const authController = Router();

authController.get('/register', isGuest, (req, res) => {
    res.render('auth/register');
});


authController.post('/register', isGuest, async (req, res) => {

    // { email: 'test', password: 'test', rePassword: 'test' }

    try {

        const userData = await createUserSchema.parseAsync(req.body);
        // console.log(userData);

        const result = await authService.register(userData);
        // console.log(result);

        // const userCount = await authService.userCount();

        // console.log(userCount);

        const token = createAuthToken(result);

        res.cookie('auth', token, { httpOnly: true });

        res.redirect('/');

    } catch (error) {

        console.dir(error, { depth: null });

        const errorMessage = getErrorMessage(error);

        res.status(400).render('auth/register', { error: errorMessage, user: req.body });
    }

});

authController.get('/login', isGuest, (req, res) => {
    res.render('auth/login');
});

authController.post('/login', async (req, res) => {

    try {
        const user = req.body;

        const result = await authService.login(user);

        const token = createAuthToken(result);

        res.cookie('auth', token, { httpOnly: true });

        res.redirect('/');

    } catch (error) {

        const errorMessage = getErrorMessage(error);

        res.status(400).render('auth/login', { error: errorMessage, user: req.body })
    }

});

authController.get('/logout', isAuthenticated, (req, res) => {
    res.clearCookie('auth');

    res.redirect('/');
});

export default authController;