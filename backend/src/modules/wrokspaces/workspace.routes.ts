import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";
import { requiredWorkspaceRole } from "../../middleware/workspaceRole.js";
import { validate } from "../../middleware/validate.js";
import { workspacesController as c } from "./workspace.controller.js";
import { 
    createWorkspaceSchema,
    joinWorkspaceSchema,
    memberParamsSchema,
    updateMemberRoleSchema,
} from "./workspace.schema.js";

export const workspacesRouter = Router();

workspacesRouter.use(requireAuth);

workspacesRouter.post("/", validate({ body: createWorkspaceSchema}), c.create);
workspacesRouter.get("/", c.list);
workspacesRouter.post("/join", validate({body: joinWorkspaceSchema}), c.join);

workspacesRouter.get("/:workspaceId", requiredWorkspaceRole(), c.get);

workspacesRouter.patch(
    "/:workspaceId/members/:userId",
    requiredWorkspaceRole("ADMIN"),
    validate({ params: memberParamsSchema, body: updateMemberRoleSchema}),
    c.updateMemberRole,
);

workspacesRouter.delete(
    "/:workspaceId/members/:userId",
    requiredWorkspaceRole("ADMIN"),
    validate({params:memberParamsSchema}),
    c.removeMember,
)
