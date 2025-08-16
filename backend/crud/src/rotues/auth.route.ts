import { Router } from "express";
import { createUser, login,logout } from "../controller/auth.controller";

const userRouter = Router();

userRouter.post("/create", createUser);
userRouter.post("/login", login);
userRouter.post("/logout", logout);

export default userRouter;