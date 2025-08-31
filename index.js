const express = require('express');
const routes = require('./routes/routes.js');
const connectDB = require('./db/connectDB.js');
const bodyParser = require('body-parser')
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true}))

const DATABASEURL = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/portfolio';

(async () => {
    await connectDB(DATABASEURL);

    app.use(express.static(path.join(process.cwd(), 'public')));
    app.set('view engine', 'ejs');
    app.set('views', './views');

    app.use('/', routes); 

    app.listen(port, () => {
        console.log(`server running on port ${port}`);
    });
})();
