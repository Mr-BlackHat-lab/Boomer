import type { CookieOptions, Request, Response } from "express";
import { authService } from "./auth.service.js";
import { COOKIE_NAME } from "../../middleware/auth.js";
import { isProd } from "../../config/env.js";


const cookieOptions: CookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd? "none" : "lax",
    maxAge: 7*24*60*60*1000,
    path:"/",
};

export const authController = {
    async register(req: Request, res: Response){
        const{user, token} = await authService.register(req.valid.body);
        res.cookie(COOKIE_NAME, token, cookieOptions).status(201).json({user});
    },
    async login(req: Request, res: Response){
        const {user, token} = await authService.login(req.valid.body);
        res.cookie(COOKIE_NAME, token, cookieOptions).json({user});
    },

    logout(_req:Request, res:Response){
        res.clearCookie(COOKIE_NAME, {...cookieOptions, maxAge: undefined}).status(204).end();
    },
    async me(req: Request, res:Response){
        res.json({user:await authService.me(req.user!.id)});
    },
};