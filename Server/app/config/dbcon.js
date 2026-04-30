const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("mysqlproduct", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;