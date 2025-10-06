const createError = require('http-errors');


const errorHandler = [
    (req, res, next) => {
        next(createError(404));
    },
    (err, req, res, next) => {
        //打印异常日志
        console.error(err);
        const errorResponse = {
            code: err.status || 500,
            message: req.app.get('env') === 'development' ? err.message : 'Internal Server Error',
            data: null
        };
        // 设置状态码并返回统一格式
        res.status(err.status || 500).json(errorResponse);
    }
];

module.exports = errorHandler;