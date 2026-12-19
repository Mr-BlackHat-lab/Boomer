import  express  from "express";
import { env } from "./config/env.js";

const app = express();

app.get("/health", (_req, res)=>{
    console.log("someone hit /health");
    res.json({status:"ok"});
});

app.listen(env.PORT, ()=>{
    console.log(`API is running on http://localhost:${env.PORT}`);
});