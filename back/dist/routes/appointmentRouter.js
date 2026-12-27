"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const appointmentController_1 = require("../controllers/appointmentController");
const appointmentRouter = (0, express_1.Router)();
appointmentRouter.get("/", appointmentController_1.getAppointment);
appointmentRouter.get("/:phone", appointmentController_1.getAppointmentbyPhone);
appointmentRouter.post("/:phone", appointmentController_1.createAppointment);
appointmentRouter.delete("/:phone", appointmentController_1.deleteAppointment); //borrar posteriormente, se va a usar un PUT
appointmentRouter.put("/:id", appointmentController_1.modifyAppointment);
exports.default = appointmentRouter;
