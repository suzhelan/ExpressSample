const express = require('express');
const router = express.Router();


const message = require('../entity/message');
/* GET users listing. */
router.get('/', function(req, res) {
    // 查询参数默认都是可选的
    const page = req.query.page || 1;        // 设置默认值
    const limit = req.query.size || 10;     // 设置默认值
    //模拟抛出异常
    const msg = message.createMsg("内容", "发送者")
    res.json("我知道了")
});


module.exports = router;
