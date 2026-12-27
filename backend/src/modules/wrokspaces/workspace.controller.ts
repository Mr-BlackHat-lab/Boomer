import type { Request, Response } from "express";
import { workspacesService as s } from "./workspace.service.js"

export const workspacesController = {
    async create(req:Request, res: Response){
        const workspace = await s.create(req.user!.id, req.valid.body.name);
        res.status(201).json({workspace});
    },
    async list(req: Request, res:Response){
        res.json({workspace: await s.listForUser(req.user!.id)});
    },
    async join(req:Request, res:Response){
        res.json({workspace: await s.join(req.user!.id, req.valid.body.inviteCode)});
    },

    async get(req: Request, res: Response){
        const workspace = await s.get(req.params.workspaceId as string, req.membership!.role);
        res.json({workspace});
    },
    async updateMemberRole(req: Request, res:Response){
        const { workspaceId, userId } = req.valid.params;
        res.json({member: await s.updateMemberRole(workspaceId, userId, req.valid.body.role)});
    },

    async removeMember(req: Request, res: Response) {
        const {workspaceId, userId} = req.valid.params;
        await s.removeMember(workspaceId, userId);
        res.status(204).end();
    },
}