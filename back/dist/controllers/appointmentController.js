"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.modifyAppointment = exports.deleteAppointment = exports.getAppointmentbyPhone = exports.getAppointment = exports.createAppointment = void 0;
const appointmentService_1 = require("../services/appointmentService");
const createAppointment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const phone = req.params.phone;
    const appointment = req.body;
    const newAppointment = yield (0, appointmentService_1.createtAppointmentService)(phone, appointment);
    res.status(201).json(newAppointment);
});
exports.createAppointment = createAppointment;
const getAppointment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const appointment = yield (0, appointmentService_1.getAppointmentService)();
    res.status(200).json(appointment);
});
exports.getAppointment = getAppointment;
const getAppointmentbyPhone = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const appointment = yield (0, appointmentService_1.getAppointmentbyPhoneService)(req.params.phone);
    if (appointment)
        res.status(200).json(appointment);
    else
        res.status(404).json({ message: "No se encontró ningún turno" });
});
exports.getAppointmentbyPhone = getAppointmentbyPhone;
const deleteAppointment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const appointment = yield (0, appointmentService_1.deleteAppointmentService)(req.params.phone);
    if (appointment.affected === 1)
        res.status(200).json({ message: "Turno eliminado" });
    else
        res.status(404).json({ message: "No se encontró ningún turno" });
});
exports.deleteAppointment = deleteAppointment;
const modifyAppointment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const appointments = yield (0, appointmentService_1.modifyAppointmentService)(req.params.id);
    if (appointments)
        res.status(200).json({ message: "Turno modificado", "Turno": appointments });
    else
        res.status(404).json({ message: "No se encontró ningún turno" });
});
exports.modifyAppointment = modifyAppointment;
