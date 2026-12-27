import express, { type Request, type Response } from "express";
import cors from "cors";
import { BuildRouter } from "./presentation/router/router.js";
import { findEnv } from "./presentation/env/env.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/health", (_req: Request, res: Response) => res.status(200).send(""));

app.use("", BuildRouter());

app.listen(findEnv("PORT"), () => console.log(`Study App Is Running At :${findEnv("PORT")}`));

