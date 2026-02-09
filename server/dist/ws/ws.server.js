"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const ws_handlers_1 = require("./ws.handlers");
const serverInit_1 = __importDefault(require(".././http/serverInit"));
const config_1 = require("../config/config");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const server = (0, serverInit_1.default)();
const wss = new ws_1.WebSocketServer({ noServer: true });
server.on("upgrade", (req, socket, head) => {
    try {
        const url = new URL(req.url, "http://localhost");
        const token = url.searchParams.get("token");
        if (!token) {
            throw new Error("No token");
        }
        console.log(token);
        const payload = jsonwebtoken_1.default.verify(token, config_1.JWT_SECRET_KEY);
        wss.handleUpgrade(req, socket, head, (ws) => {
            wss.emit("connection", ws, req);
        });
    }
    catch (e) {
        //@ts-ignore
        socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
        console.log("no token");
        socket.destroy();
    }
});
function initSocket() {
    wss.on("connection", (ws, req) => {
        console.log("connection established");
        ws.on("message", (data) => {
            const intention = JSON.parse(data.toString());
            if (intention.type === "JOIN") {
                (0, ws_handlers_1.joinRoom)(ws, intention);
            }
            else if (intention.type === "MESSAGE") {
                (0, ws_handlers_1.sendMessage)(ws, intention);
            }
            else {
                (0, ws_handlers_1.createRoom)(ws);
            }
        });
    });
}
exports.default = initSocket;
