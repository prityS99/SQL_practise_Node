const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbcon");

const User = sequelize.define("user", {
  name: DataTypes.STRING,
  email: {
    type: DataTypes.STRING,
    unique: true
  },
  password: DataTypes.STRING
});


module.exports = User;