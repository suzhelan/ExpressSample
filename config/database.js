const { Sequelize } = require('sequelize');

// 创建 Sequelize 实例
const sequelize = new Sequelize({
    database: 'plugin',
    username: 'suzhelan',
    password: 'suzhelan',
    host: 'localhost',
    port: 5432,
    dialect: 'postgres',
    logging: false, // 设置为 true 可以查看 SQL 日志
});


// 测试连接
async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('数据库连接成功');
        await sequelize.sync({force: true});
        console.log('数据库表结构同步完成');
    } catch (error) {
        console.error('数据库连接失败:', error);
    }
}

testConnection();

module.exports = sequelize;
