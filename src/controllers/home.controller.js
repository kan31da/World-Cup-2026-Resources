import { Router } from 'express';
import { matchService } from '../services';

const homeController = Router();

homeController.get('/', async (req, res) => {

    const matches = await matchService.getLatest();

    res.render('home', { matches });
});

export default homeController;