import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import env from "./utils/env";
import routes from "./routes/main";

import { expressErrorHandler } from "./utils/middlewares";

const port = env.PORT;

const app = express();

app.use(
  cors({
    origin: env.ORIGIN,
    credentials: true,
  })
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
