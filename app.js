//TODO:
/*
(node:16613) DeprecationWarning: current URL string parser is deprecated, and will be removed in a future version.
    To use the new parser, pass option { useNewUrlParser: true } to MongoClient.connect.
(node:16613) DeprecationWarning: current Server Discovery and Monitoring engine is deprecated, and will be removed in a
    future version. To use the new Server Discover and Monitoring engine, pass option { useUnifiedTopology: true } to the MongoClient constructor.
Express app listening on port 3000
(node:16613) DeprecationWarning: collection.ensureIndex is deprecated. Use createIndexes instead.
*/

//Module resources
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo')(session);
const app = express();

//Mongodb connection
mongoose.connect("mongodb://localhost:27017/pomodoro");
const db = mongoose.connection;

//Mongo error
db.on('error', console.error.bind(console, 'connection error:'));

//Use sessions for tracking logins
app.use(session({
  secret: 'pomodoro',
  resave: true,
  saveUninitialized: false,
  store: new MongoStore({
    mongooseConnection: db
  })
}));

//Make user id available in templates
app.use(function (req, res, next) {
  res.locals.currentUser = req.session.userId;
  next();
});

//Parse incoming requests
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// serve static files from /public
app.use(express.static(__dirname + '/public'));

//View engine setup
app.set('view engine', 'pug');
app.set('views', __dirname + '/views');

//Include routes
var routes = require('./routes/index');
app.use('/', routes);

//Catch 404 and forward to error handler
app.use(function(req, res, next) {
  var err = new Error('Not Found');
  err.status = 404;
  next(err);
});

//Error handler
//Define as the last app.use callback
app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.render('error', {
    message: err.message,
    error: {}
  });
});

//Listen on port 3000
app.listen(3000, function () {
  console.log('Express app listening on port 3000');
});
