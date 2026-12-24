import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../libs/errors.js";
import { env } from "../config/env.js";


export const notFound: RequestHandler = (req ,_res, next) => {
    next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next)=>{
    if(err instanceof ZodError) {
        return res.status(400).json({
            error:"Validation failed",
            details: err.issues.map((i)=> ({ path: i.path.join("."), message: i.message }))
        });
    }
    if(err instanceof AppError){
        return res.status(err.statusCode).json({ error: err.message, details: err.details});
    }

    const code = (err as {code?: string})?.code;
    if (code === "P2002") return res.status(409).json({error: "Resource already exists"});
    if (code === "P2025") return res.status(404).json({error: "Resource not found"});
    if (code === "P2003") return res.status(400).json({error: "Invalid reference to a related resource "});

    if (err?.type === "entity.parse.failed"){
        return res.status(400).json({error: "Malformed JSON body"});
    }

    console.error(err);
    res.status(500).json({
        error: "Internal server error",
        ...(env.NODE_ENV === "production"?{}:{message: err?.message, stack: err?.stack}),
    });
};