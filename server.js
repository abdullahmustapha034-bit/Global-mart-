require("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/status", (_req,res)=>res.json({ok:true, providerIntegration:"not_configured"}));
app.post("/api/pins/purchase", (_req,res)=>res.status(501).json({
  ok:false, error:"PIN purchasing is not enabled yet",
  message:"A kammala haɗa provider da gwajin tsaro kafin amfani."
}));
const port=process.env.PORT||3000;
app.listen(port,()=>console.log("GLOBAL MART starter running on "+port));
