import  express  from "express";
import { env } from "./config/env.js";
import { prisma } from "./libs/prisma.js";

const app = express();

app.get("/health", async(_req, res)=>{
    console.log("someone hit /health");
    await prisma.$queryRaw`SELECT 1`;
    res.json({status:"ok", db:"up"});
});

app.listen(env.PORT, ()=>{
    console.log(`API is running on http://localhost:${env.PORT}`);
});
