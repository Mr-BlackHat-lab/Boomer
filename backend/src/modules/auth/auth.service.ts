import argon2 from "argon2";
import  jwt  from "jsonwebtoken";
import { prisma } from "../../libs/prisma.js"
import { AppError } from "../../libs/errors.js";
import { env } from "../../config/env.js";
import { LoginInput, RegisterInput } from "./auth.schema.js";


const publicUser = {
    id: true,
    email: true,
    name: true,
    avatarUrl: true,
    createdAt: true,
} as const;

const signToken = (userId:string) => jwt.sign({ sub : userId}, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
});

export const authService = {
    async register({ email, password, name}: RegisterInput){
        const passwordHash = await argon2.hash(password);
        const user = await prisma.user.create({
            data: {email, passwordHash, name},
            select: publicUser,
        });
        return {user, token: signToken(user.id)};
    },
    async login({email, password}: LoginInput){
        const user = await prisma.user.findUnique({where: {email}});
        if (!user || !(await argon2.verify(user.passwordHash, password))) {
            throw new AppError(401, "Invalid email or password");
        }
        const { passwordHash: _ph, ...safeUser } = user;
        return { user: safeUser, token: signToken(user.id)};
    },

    async me(userId:string){
        const user = await prisma.user.findUnique({where: {id: userId}, select:publicUser});
        if (!user) throw new AppError(401, "User no longer exists");
        return user;
    },
};
