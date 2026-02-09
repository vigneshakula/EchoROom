"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = generateToken;
exports.getUser = getUser;
exports.getMessages = getMessages;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../../config/config");
const model_1 = require("../..//models/model");
function generateToken(username) {
    if (!config_1.JWT_SECRET_KEY) {
        throw new Error("Token missed in environment variable");
    }
    const token = jsonwebtoken_1.default.sign({
        username
    }, config_1.JWT_SECRET_KEY);
    return token;
}
async function getUser(username) {
    const res = await model_1.user.findOne({ username });
    return res;
}
async function getMessages(roomid) {
    const data = await model_1.room.findOne({ code: roomid });
    if (!data) {
        return undefined;
    }
    return data.messages;
}
