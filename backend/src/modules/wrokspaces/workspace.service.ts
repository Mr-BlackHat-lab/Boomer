import { randomBytes } from "node:crypto";
import { prisma } from "../../libs/prisma.js";
import { AppError } from "../../libs/errors.js";
import type { Role } from "../../genertaed/prisma/client.js";

const slugify = (s : string) =>
    s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g,"").slice(0, 40) || "workspace";

const userSelect = {id:true, name:true, email:true, avatarUrl: true} as const;

export const workspacesService = {
    create(userId: string, name: string){
        return prisma.workspace.create({
            data: {
                name,
                slug: `${slugify(name)}-${randomBytes(3).toString("hex")}`,
                inviteCode:randomBytes(6).toString("hex"),
                ownerId: userId,
                members: {create: {userId, role: "ADMIN"}},
            },
        });
    },

    async listForUser(userId: string){
        const membership = await prisma.workspaceMember.findMany({
            where: { userId },
            include: {workspace: true},
            orderBy: {joinedAt: "asc"},
        });
        return membership.map((m)=> ({ ...m.workspace, role:m.role}));
    },
    async join(userId: string, inviteCode: string){
        const workspace = await prisma.workspace.findUnique({ where: {inviteCode}});
        if (!workspace) throw new AppError(404, "Invaild  invite code");

        await prisma.workspaceMember.upsert({
            where: {userId_workspaceId : {userId, workspaceId: workspace.id}},
            update:{},
            create: {userId, workspaceId: workspace.id, role: "MEMBER"},
        });
    },

    async get(workspaceId: string, role: Role){
        const workspace = await prisma.workspace.findUniqueOrThrow({
            where: {id: workspaceId},
            include: {
                members: {include: { user: {select: userSelect }}, orderBy: {joinedAt: "asc"}},
            },
        });
        return role === "ADMIN" ? workspace : { ...workspace, inviteCode: undefined};
    },

    async updateMemberRole(workspaceId: string, userId: string, role: Role){
        return prisma.$transaction(async (tx)=>{
            const target = await tx.workspaceMember.findUnique({
                where: { userId_workspaceId: {userId, workspaceId }},
            });
            if(!target) throw new AppError(404, "Member not found");

            if(target.role === "ADMIN" && role !== "ADMIN"){
                const admins = await tx.workspaceMember.count({where: { workspaceId, role: "ADMIN"}});
                if(admins<=1) throw new AppError(400, "Workspace must keep at least one admin");
            }
            await tx.workspaceMember.update({where: {id: target.id}, data:{role}});
        });
    },
    async removeMember(workspaceId: string, userId: string){
        return prisma.$transaction(async (tx)=>{
            const target = await tx.workspaceMember.findUnique({
                where: { userId_workspaceId: {userId, workspaceId }},
            });
            if(!target) throw new AppError(404, "Member not found");

            if(target.role === "ADMIN"){
                const admins = await tx.workspaceMember.count({where: { workspaceId, role: "ADMIN"}});
                if(admins<=1) throw new AppError(400, "Cannot remove the last admin");
            }
            // Thier tickets stay; they just become unassigned
            await tx.issue.updateMany({
                where: {assigneeId: userId, project: {workspaceId}},
                data: { assigneeId: null},
            });
            await tx.workspaceMember.delete({where: {id: target.id}});
        });
    },
};