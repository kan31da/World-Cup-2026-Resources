import { Router } from 'express';
import { matchService } from '../services/index.js';

const apiController = Router();

apiController.get('/matches/top-scored', async (req, res) => {

    const topScoreMatches = await matchService.GetTopScoreMatches();

    res.json(topScoreMatches);
    
});

export default apiController;