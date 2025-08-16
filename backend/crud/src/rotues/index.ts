import { Router } from "express";
import  userRouter from "./auth.route";
import taskRouter from "./task.route";
import morgan from "morgan";

const router = Router();
router.use(morgan('dev'));

router.use("/api/v1/user", userRouter);
router.use("/api/v1/task", taskRouter);

export default router;