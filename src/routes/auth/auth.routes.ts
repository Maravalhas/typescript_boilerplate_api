import { Router } from "express";
import {
  promiseErrorHandler,
  validateAuthentication,
} from "../../utils/middlewares";

import authHandler from "./auth.handler";

/* /auth */
const router = Router();

// GET /auth
router.get(
  "/",
  promiseErrorHandler(validateAuthentication, authHandler.handleValidateToken)
);

// POST /auth
router.post("/", promiseErrorHandler(authHandler.handleTokenRequest));

export default router;
