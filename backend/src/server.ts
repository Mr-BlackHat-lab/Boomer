import  express  from "express";

const app = express();

app.get("/health", (_req, res)=>{
    console.log("someone hit /health");
    res.json({status:"ok"});
});

app.listen(4000, ()=>{
    console.log("API is running on http://localhost:4000");
});