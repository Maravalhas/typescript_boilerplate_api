import { Router } from "express";

import authRouter from "./auth/auth.routes";

/* /api */
const router = Router();

router.use("/auth", authRouter);

export default router;
