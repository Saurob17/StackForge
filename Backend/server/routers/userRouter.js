const express = require("express");
const userRouter = express.Router();
const isLoggedIn = require("../middlewares/isLoggedIn");
const { getUsers } = require("../controllers/userControllers");



userRouter.get("/", isLoggedIn, getUsers);

module.exports = userRouter;