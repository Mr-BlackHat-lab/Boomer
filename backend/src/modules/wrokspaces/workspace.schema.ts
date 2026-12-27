import {z} from "zod";

export const createWorkspaceSchema = z.object({
    name: z.string().trim().min(1).max(80),
});

export const joinWorkspaceSchema = z.object({
    inviteCode: z.string().trim().min(1),
});
export const memberParamsSchema = z.object({
    workspaceId:z.string().min(1),
    userId: z.string().min(1),
});
export const updateMemberRoleSchema = z.object({
    role: z.enum(["ADMIN","MEMBER"])
});