import express from 'express';
import { engine } from 'express-handlebars';

import "dotenv/config";

import routes from './routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { authMiddleware } from './middlewares/auth.middleware.js';
import * as helpers from './views/helpers';

const app = express();


app.engine('hbs', engine({
    extname: 'hbs',
    helpers,
}));
app.set('view engine', 'hbs');
app.set('views', './src/views');

app.use(express.static('./src/public'));

app.use(cors());

app.use(express.urlencoded());

app.use(cookieParser());

app.use(authMiddleware);

app.use(routes);


app.listen(3000, () => {
    console.log('Server is running on port http://localhost:3000');
})