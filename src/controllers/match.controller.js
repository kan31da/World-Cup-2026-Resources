import { Router } from 'express';
import { getErrorMessage } from '../utils/errorUtils.js';
import { isAuthenticated, isGuest } from '../middlewares/auth.middleware.js';
import { matchSchema } from '../schemas/match.schema.js';
import { verifyAndGetId } from '../utils/token.utils.js';
import { matchService } from '../services/index.js';
import { error } from 'node:console';

const matchController = Router();

matchController.get('/create', isAuthenticated, (req, res) => {

    const stageOptions = prepareStageViewData();

    res.render('match/create', { stageOptions });
});


matchController.post('/create', isAuthenticated, async (req, res) => {

    const userId = req.user.id;//TODO TODO TODO
    // const userId = req?.user?.id;//TODO TODO TODO

    // console.log(userId);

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

        const stageOptions = prepareStageViewData(req.body);

        return res.status(400).render('match/create', { error: errorMessage, match: req.body, stageOptions });
    }

    res.redirect('/match/dashboard');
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

    //const match = await matchService.getMatch(matchId);
    //const match = await matchService.getMatchWithLikeStatus(matchId, userId);
    const match = await matchService.getById(matchId);

    const isOwner = match.ownerId === userId;

    const hasLiked = match.likedBy.some(user => user.id === userId);
    const likeCount = match.likedBy.length;

    // res.render('match/details', { match, isOwner });
    res.render('match/details', { match, isOwner, hasLiked, likeCount });

});

matchController.get('/like/:matchId', isAuthenticated, async (req, res) => {

    const matchId = req.params.matchId;
    const userId = req?.user?.id;

    const match = await matchService.toggleMatchLike(matchId, userId);

    res.redirect(`/match/details/${matchId}`);

});

matchController.get('/edit/:matchId', isAuthenticated, async (req, res) => {
    const matchId = req.params.matchId;
    const userId = req?.user?.id;

    const match = await matchService.getMatch(matchId);

    if (match.ownerId !== userId) {
        return res.status(401).send('Unauthorized');
    }

    const stageOptions = prepareStageViewData(match); //TODO 

    res.render('match/edit', { match, stageOptions });
});

matchController.post('/edit/:matchId', isAuthenticated, async (req, res) => {
    const matchId = req.params.matchId;
    const userId = req.user.id;


    const matchData = await matchSchema.parseAsync(req.body);

    const match = await matchService.updateOwnMatch(matchId, userId, matchData);
    const stageOptions = prepareStageViewData(match); //TODO 
    // res.redirect(`/match/edit/${matchId}`);
    // res.render('match/edit', { match, stageOptions });
    res.redirect(`/match/details/${matchId}`);
});


matchController.get('/delete/:matchId', isAuthenticated, async (req, res) => {

    const matchId = req.params.matchId;
    const userId = req?.user?.id;

    const match = await matchService.getMatch(matchId);

    if (match.ownerId !== userId) {
        return res.status(403).render('404,', { error: 'You are not authorized to delete this match' });
    }

    await matchService.deleteOwnMatch(matchId, userId);

    res.redirect('/match/dashboard');

});

matchController.get('/report', async (req, res) => {

    try {

        const topScoreMatches = await matchService.GetTopScoreMatches();

        res.render('match/report', { topScoreMatches });

    } catch (error) {
        res.render('match/report', { error });
    }

});


function prepareStageViewData(match = {}) {
    const stages = ['Group Stage', 'Round of 16', 'Quarter-final', 'Semi-final', 'Final'];

    const stageOptions = stages.map(stage => {
        // const value = stage.toLowerCase().replaceAll(' ', '-');

        const option = {
            value: stage,
            // selected: match.stage === stage ? "selected" : "",
            selected: match.stage === stage,
        };

        return option;
    });

    return stageOptions;
}

export default matchController;