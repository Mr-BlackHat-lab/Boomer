import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../libs/errors.js";


export const COOKIE_NAME = "token";

export const requireAuth: RequestHandler = (req, _res, next) =>{
    const token = req.cookies?.[COOKIE_NAME];
    if(!token) throw new AppError(401, "Authentication required");

    try{
        const payload = jwt.verify(token, env.JWT_SECRET)as {sub: string};
        req.user = {id: payload.sub};
        next();
    } catch {
        throw new AppError(401, "Invalid or expired session");
    }
};