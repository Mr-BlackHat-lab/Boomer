import type { RequestHandler } from "express";
import type { Role} from "../genertaed/prisma/client.js";
import { prisma } from "../libs/prisma.js";
import { AppError } from "../libs/errors.js";


export const requiredWorkspaceRole = (...roles: Role[]): RequestHandler => 
    async (req , _res , next) => {
        const workspaceId = req.params.workspaceId as string;
        
        const membership = await prisma.workspaceMember.findUnique({
            where:{userId_workspaceId: {userId: req.user!.id, workspaceId}},
        });
        if (!membership || (roles.length > 0 && !roles.includes(membership.role))){
            throw new AppError(403, "You do not have access to this workspace");
        }

        req.membership = membership;
        next();
    };