import { app } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./libs/prisma.js";


const server = app.listen(env.PORT, ()=>{
    console.log(`API is running on http://localhost:${env.PORT}`);
});

const shutdown = (signal: string) => {
    console.log(`${signal} received, shutting down`);
    server.close(async ()=>{
        await prisma.$disconnect();
        process.exit(0);
    });
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

