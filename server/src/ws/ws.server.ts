import WebSocket,{WebSocketServer} from "ws";
import {joinRoom,createRoom,sendMessage} from "./ws.handlers"
import serverInit from ".././http/serverInit";
import { JWT_SECRET_KEY } from "../config/config";
import jwt from "jsonwebtoken"

const server = serverInit();

const wss = new WebSocketServer({noServer:true});

server.on("upgrade", (req, socket, head) => {
  try {
    const url = new URL(req.url as string, "http://localhost");
    const token = url.searchParams.get("token");

    if (!token) {
      throw new Error("No token");
    }
    console.log(token);
    const payload = jwt.verify(token, JWT_SECRET_KEY as string);
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit("connection", ws, req);
    });
  } catch(e) {
    //@ts-ignore
    socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
    console.log("no token");
    socket.destroy();
  }
});

function initSocket() {
    wss.on("connection",(ws:WebSocket,req)=>{
        console.log("connection established");
        ws.on("message",(data)=>{
            const intention = JSON.parse(data.toString());
            if (intention.type==="JOIN"){
                joinRoom(ws,intention);
            }
            else if (intention.type==="MESSAGE"){
            sendMessage(ws,intention);
            }
            else{
                createRoom(ws);
            }  
        })
});
}

export default initSocket;
