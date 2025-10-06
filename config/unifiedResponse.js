/**
 * 统一响应结果中间层
 */
function responseFormatter(req, res, next) {
    // 保存原始的 res.json 方法
    const originalJson = res.json;
    // 重写 res.json 方法
    res.json = function (data) {
        // 如果已经是统一格式，直接返回
        if (data && (data.code !== undefined || data.msg !== undefined)) {
            return originalJson.call(this, data);
        }

        // 统一格式化响应
        const response = {
            code: this.statusCode || 200,
            msg: '请求成功',
            data: data,
            time: Date.now()
        };
        // 调用原始的 json 方法
        originalJson.call(this, response);
    }
    next();
}

module.exports = responseFormatter;