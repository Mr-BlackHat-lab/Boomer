import { WorkspaceMember } from "../genertaed/prisma/client.ts";

declare global {
    namespace Express {
        interface Request {
            user?: { id: string };
            membership?: WorkspaceMember;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            valid: { body: any; query: any; params: any };
        }
    }
}

export {};