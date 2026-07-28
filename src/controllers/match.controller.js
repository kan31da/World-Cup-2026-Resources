import { Router } from 'express';
import { getErrorMessage } from '../utils/errorUtils.js';
import { isAuthenticated, isGuest } from '../middlewares/auth.middleware.js';

const matchController = Router();

matchController.get('/create', isAuthenticated, (req, res) => {
    res.render('match/create');
});


matchController.post('/create', isAuthenticated, (req, res) => {


    
    res.redirect('match/dashboard');
});

export default matchController;