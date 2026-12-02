var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/message', function(req, res, next) {
  const {
    pass
  } = req.query;console.log(pass)
  if(pass !== '2023-05-26') res.redirect('/');
  res.render('index', { title: 'Message' });
});
router.get('/', function(req, res, next) {
  res.render('pass', { title: 'Password' });
});

module.exports = router;
