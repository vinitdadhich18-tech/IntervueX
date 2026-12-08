const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

/* require all routes here */
const authRouter = require("../src/routes/auth.routes");

/* use all the routes here */
app.use("/api/auth", authRouter);

module.exports = app;