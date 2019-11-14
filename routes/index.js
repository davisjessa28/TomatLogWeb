//Module resources
const express = require('express');
const router = express.Router();
const User = require('../models/user');
const mid = require('../middleware');

//Routes
//GET /
router.get('/', function(req, res, next) {
  return res.render('index', { title: 'Home' });
});

//GET /about
router.get('/about', function(req, res, next) {
  return res.render('about', { title: 'About' });
});

//GET /basic-timer
router.get('/basic-timer', function(req, res, next) {
  return res.render('basic-timer', {title: 'Basic Timer'});
});

//GET /contact
router.get('/contact', function(req, res, next) {
  return res.render('contact', { title: 'Contact' });
});

//GET /explanation
router.get('/explanation', function(req, res, next) {
  return res.render('explanation', { title: 'Pomodoro?' });
});

//GET /login
router.get('/login', mid.loggedOut, function(req, res, next) {
  return res.render('login', { title: 'Log In'});
});

//POST /login
router.post('/login', function(req, res, next) {
  if (req.body.email && req.body.password) {
    User.authenticate(req.body.email, req.body.password, function (error, user) {
      if (error || !user) {
        var err = new Error('Wrong email or password.');
        err.status = 401;
        return next(err);
      }  else {
        req.session.userId = user._id;
        return res.redirect('/profile');
      }
    });
  } else {
    var err = new Error('Email and password are required.');
    err.status = 401;
    return next(err);
  }
});

//GET /logout
router.get('/logout', function(req, res, next) {
  if (req.session) {
    // delete session object
    req.session.destroy(function(err) {
      if(err) {
        return next(err);
      } else {
        return res.redirect('/');
      }
    });
  }
});

//GET /profile
router.get('/profile', mid.requiresLogin, function(req, res, next) {
  User.findById(req.session.userId)
      .exec(function (error, user) {
        if (error) {
          return next(error);
        } else {
          return res.render('profile', { title: 'My Timer', name: user.name, favorite: user.favoriteBook });
        }
      });
});

//GET /register
router.get('/register', mid.loggedOut, function(req, res, next) {
  return res.render('register', { title: 'Sign Up' });
});

//POST /register
router.post('/register', function(req, res, next) {
  if (req.body.email &&
    req.body.name &&
    req.body.favoriteBook &&
    req.body.password &&
    req.body.confirmPassword) {

      // confirm that user typed same password twice
      if (req.body.password !== req.body.confirmPassword) {
        var err = new Error('Passwords do not match.');
        err.status = 400;
        return next(err);
      }

      // create object with form input
      var userData = {
        email: req.body.email,
        name: req.body.name,
        favoriteBook: req.body.favoriteBook,
        password: req.body.password
      };

      // use schema's `create` method to insert document into Mongo
      User.create(userData, function (error, user) {
        if (error) {
          return next(error);
        } else {
          req.session.userId = user._id;
          return res.redirect('/profile');
        }
      });

    } else {
      var err = new Error('All fields required.');
      err.status = 400;
      return next(err);
    }
});

//GET /tutorial-advanced-features
router.get('/tutorial-advanced-features', function(req, res, next) {
  return res.render('tutorial-advanced-features', { title: 'Pomodoro Tutorial' });
});

//GET /tutorial-basic-steps
router.get('/tutorial-basic-steps', function(req, res, next) {
  return res.render('tutorial-basic-steps', { title: 'Pomodoro Tutorial' });
});

//GET /tutorial-getting-started
router.get('/tutorial-getting-started', function(req, res, next) {
  return res.render('tutorial-getting-started', { title: 'Pomodoro Tutorial' });
});

//GET /tutorial-tools
router.get('/tutorial-tools', function(req, res, next) {
  return res.render('tutorial-tools', { title: 'Pomodoro Tutorial' });
});

//GET /tutorial
router.get('/tutorial', function(req, res, next) {
  return res.render('tutorial', { title: 'Pomodoro Tutorial' });
});

module.exports = router;
