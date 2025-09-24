const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { apiPath } = require("./conf");
const router = require("./routes");

const app = express();
const corsOption = {
  origin: "*",
  credentials: true,
};

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors(corsOption));
app.use(cookieParser());
// app.use(`${apiPath}`, router);

module.exports = app;
