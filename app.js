
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const errorHandler = require('./config/error');
const unifiedResponse = require('./config/unifiedResponse');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const pluginInfoRouter = require('./routes/plugin');

require('./config/database');
const app = express();
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

//统一响应
app.use(unifiedResponse);

//定义路由
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/plugin', pluginInfoRouter);

//错误处理
app.use(errorHandler)
//定义本文件模块
module.exports = app;

// 设置端口
const port = 3001
app.set('port', port);

// 创建 HTTP 服务器
const http = require('http');
const server = http.createServer(app);

// 监听端口
server.listen(3001, function () {
    console.log("http://127.0.0.1:" + port);
})
