"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../../config/config");
console.log(config_1.JWT_SECRET_KEY);
function generateToken(username) {
    if (!config_1.JWT_SECRET_KEY) {
        throw new Error("Token missed in environment variable");
    }
    const token = jsonwebtoken_1.default.sign({
        username
    }, config_1.JWT_SECRET_KEY);
    return token;
}
exports.default = generateToken;
