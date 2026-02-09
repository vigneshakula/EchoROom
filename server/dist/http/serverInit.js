"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const signinroutes_1 = __importDefault(require("./routes/signinroutes"));
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = require("../config/config");
const cors_1 = __importDefault(require("cors"));
require("dotenv");
const PORT = process.env.PORT;
function serverInit() {
    const app = (0, express_1.default)();
    const server = http_1.default.createServer(app);
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.use("/api/v1", signinroutes_1.default);
    app.use("/api/v1/room", signinroutes_1.default);
    server.listen(PORT, async () => {
        await mongoose_1.default.connect(config_1.DATABASE_URL);
        console.log("Server has started");
    });
    return server;
}
exports.default = serverInit;
