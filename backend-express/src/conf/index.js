const { Sequelize } = require("sequelize");
require("dotenv").config();

const db = new Sequelize({
  dialect: "mysql",
  dialectModule: require("mysql2"),
  port: parseInt(process.env.DB_PORT),
  host: String(process.env.DB_HOST),
  username: String(process.env.DB_USER),
  password: String(process.env.DB_PASSWORD),
  database: String(process.env.DB_NAME),
  timezone: "+07:00",
});

const portApp = parseInt(process.env.PORT_APP);
const apiPath = String(process.env.API_PATH);
const baseUrl = String(process.env.BASE_URL);

module.exports = {
  db,
  portApp,
  apiPath,
  baseUrl,
};
