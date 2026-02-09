"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("../../config/config");
async function getUser(username) {
    const user = await config_1.client.user.findFirst({ where: { username } });
    return user;
}
exports.default = getUser;
