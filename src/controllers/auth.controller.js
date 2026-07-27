import { Router } from 'express';
import { createUserSchema } from '../schemas/auth.schema.js';
import { getErrorMessage } from '../utils/errorUtils.js';
import { authService } from '../services/index.js';

const authController = Router();

authController.get('/register', (req, res) => {
    res.render('auth/register');
});


authController.post('/register', async (req, res) => {

    // { email: 'test', password: 'test', rePassword: 'test' }

    try {

        const userData = await createUserSchema.parseAsync(req.body);
        // console.log(userData);

        const result = await authService.register(userData);
        // console.log(result);

        // const userCount = await authService.userCount();

        // console.log(userCount);

        res.redirect('/');

    } catch (error) {

        console.dir(error, { depth: null });

        const errorMessage = getErrorMessage(error);

        res.status(400).render('auth/register', { error: errorMessage, user: req.body });
    }

});

export default authController;