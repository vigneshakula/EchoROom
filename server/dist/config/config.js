"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATABASE_URL = exports.JWT_SECRET_KEY = void 0;
require("dotenv/config");
exports.JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
exports.DATABASE_URL = process.env.DATABASE_URL;
