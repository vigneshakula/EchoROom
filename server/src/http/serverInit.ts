import express from "express";
import http from "http";
import signinRouter from "./routes/signinroutes";
import roomROuter from "./routes/roomroutes";
import mongoose from "mongoose";
import {DATABASE_URL} from "../config/config"
import cors from "cors";
import "dotenv"
const PORT = process.env.PORT
function serverInit(){
    const app = express();
    const server = http.createServer(app);
    app.use(cors())
    app.use(express.json());
    app.use("/api/v1",signinRouter);
    app.use("/api/v1/room",signinRouter);
    server.listen(PORT,async ()=>{
        await mongoose.connect(DATABASE_URL as string);
        console.log("Server has started");
    });
    return server;
}

export default serverInit;


