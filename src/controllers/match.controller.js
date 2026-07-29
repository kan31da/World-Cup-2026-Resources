import { Router } from 'express';
import { getErrorMessage } from '../utils/errorUtils.js';
import { isAuthenticated, isGuest } from '../middlewares/auth.middleware.js';
import { matchSchema } from '../schemas/match.schema.js';
import { verifyAndGetId } from '../utils/token.utils.js';
import { matchService } from '../services/index.js';

const matchController = Router();

matchController.get('/create', isAuthenticated, (req, res) => {
    res.render('match/create');
});


matchController.post('/create', isAuthenticated, async (req, res) => {

    const userId = req.user.id;//TODO TODO TODO
    // const userId = req?.user?.id;//TODO TODO TODO

    console.log(userId);

    try {


        // const createMatch = {
        //     ...req.body,
        //     homeGoals: Number(req.body.homeGoals),
        //     awayGoals: Number(req.body.awayGoals),
        // }


        const match = await matchSchema.parseAsync(req.body);
        //console.log(match);//TODO TODO TODO

        const token = req.cookies['auth'];
        //const token = req.cookies.auth;
        //const userId = verifyAndGetId(token, process.env.AUTH_SECRET);

        await matchService.create(match, userId);

    } catch (error) {

        const errorMessage = getErrorMessage(error);

        return res.status(400).render('match/create', { error: errorMessage, match: req.body });
    }

    res.redirect('match/dashboard');
});

matchController.get('/dashboard', async (req, res) => {

    const matches = await matchService.getAllMatches();

    res.render('match/dashboard', { matches });

});

matchController.get('/details/:matchId', async (req, res) => {
    // /isAuthenticated,
    const matchId = req.params.matchId;
    const userId = req?.user?.id;//TODO TODO TODO

    //TODO TODO try catch

    const match = await matchService.getMatch(matchId);

    const isOwner = match.ownerId === userId;

    res.render('match/details', { match, isOwner });

});

export default matchController;