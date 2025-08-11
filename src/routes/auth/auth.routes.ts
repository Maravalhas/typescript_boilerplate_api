import { Router } from "express";
import { promiseErrorHandler } from "../../utils/middlewares";

import authHandler from "./auth.handler";

/* /auth */
const router = Router();

router.get("/", promiseErrorHandler(authHandler.handleValidateToken));

router.post("/", promiseErrorHandler(authHandler.handleTokenRequest));

router.post("/refresh", promiseErrorHandler(authHandler.handleRefreshToken));

export default router;
