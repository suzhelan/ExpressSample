const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  //渲染views/layout.pug，选项是传入的参数
    res.render('index', {
      title: 'Express' ,
      message : 'hello world'
  });
});

module.exports = router;
