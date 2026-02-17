const { Router } = require("express");
const postController = require("../controller/post.controller");
const postRouter = require(".post.routers");
const mainRouter = Router()
mainRouter.use("/post", postRouter)
module.exports = mainRouter