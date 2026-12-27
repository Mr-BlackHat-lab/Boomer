import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { prisma } from "./libs/prisma.js";

import { z } from "zod";
import { validate } from "./middleware/validate.js";
import { AppError } from "./libs/errors.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { workspacesRouter } from "./modules/wrokspaces/workspace.routes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.FRONTEND_ORIGIN, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/health", async (_req, res) => {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", db: "up" });
});

app.post(
    "/test",
    validate({ body: z.object({ email: z.email(), age: z.number().min(18) }) }),
    (req, res) => {
        if (req.valid.body.age > 100) throw new AppError(400, "Nobody is that old");
        res.json({ received: req.valid.body });
    },
);
app.use("/api/workspaces", workspacesRouter);
app.use("/api/auth", authRouter);
app.use(notFound);
app.use(errorHandler);