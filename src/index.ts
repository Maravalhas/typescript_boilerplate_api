import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import env from "@/shared/env";
import routes from "@controllers";

import { expressErrorHandler } from "@/shared/middlewares";

const port = env.PORT;

const app = express();

app.use(
  cors({
    origin: env.ORIGIN,
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(helmet());

app.set("query parser", "extended");
app.use(express.json());

app.use("/api", routes);

app.use(expressErrorHandler);

app.listen(port, async () => {
  console.log(`Server is running on port ${port}`);
});
