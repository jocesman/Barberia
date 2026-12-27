"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userRouter_1 = __importDefault(require("./userRouter"));
const appointmentRouter_1 = __importDefault(require("./appointmentRouter"));
const accessRouter_1 = __importDefault(require("./accessRouter"));
const router = (0, express_1.Router)();
router.use("/users", userRouter_1.default);
router.use("/turns", appointmentRouter_1.default);
router.use("/login", accessRouter_1.default);
router.use("/recuperarAcceso", accessRouter_1.default);
router.use("/contacto", accessRouter_1.default);
exports.default = router;
