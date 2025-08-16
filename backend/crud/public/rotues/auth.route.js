"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controller/auth.controller");
const userRouter = (0, express_1.Router)();
userRouter.post("/create", auth_controller_1.createUser);
userRouter.post("/login", auth_controller_1.login);
userRouter.post("/logout", auth_controller_1.logout);
exports.default = userRouter;
