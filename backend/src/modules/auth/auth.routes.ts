import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { requireAuth } from "../../middleware/auth.js";
import { authController as c } from "./auth.controller.js";
import { loginSchema, registerSchema } from "./auth.schema.js";


export const authRouter = Router();

authRouter.post("/register", validate({body:registerSchema}), c.register);
authRouter.post("/login", validate({body:loginSchema}), c.login);
authRouter.post("/logout",c.logout);
authRouter.get("/me", requireAuth, c.me);
