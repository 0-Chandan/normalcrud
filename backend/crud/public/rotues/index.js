"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_route_1 = __importDefault(require("./auth.route"));
const task_route_1 = __importDefault(require("./task.route"));
const morgan_1 = __importDefault(require("morgan"));
const router = (0, express_1.Router)();
router.use((0, morgan_1.default)('dev'));
router.use("/api/v1/user", auth_route_1.default);
router.use("/api/v1/task", task_route_1.default);
exports.default = router;
