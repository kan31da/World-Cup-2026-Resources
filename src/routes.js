import { Router } from 'express';

import homeController from "./controllers/home.controller.js";
import authController from './controllers/auth.controller.js';
import matchController from './controllers/match.controller.js';
import apiController from './controllers/api.controller.js';


const routes = Router();

routes.use('/', homeController);
routes.use('/auth', authController);
routes.use('/match', matchController);

// API
routes.use('/api', apiController);

routes.get('*url', (req, res) => {
    res.status(404).render('404');
});

export default routes;