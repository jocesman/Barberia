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
exports.modifyUser = exports.deleteUser = exports.getUser = exports.getUserByPhone = exports.createtUser = void 0;
const userService_1 = require("../services/userService");
const accessService_1 = require("../services/accessService");
const encriptacion_1 = require("../middlewares/encriptacion");
const AccessControl_1 = require("../entities/AccessControl");
const createtUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userPhone, userName, userLastName, userBirthDate, userId, userEmail, userAddress, userCity, userDateCreated, userStatus, userTypeUser } = req.body;
    const contraseña = (0, encriptacion_1.encriptar)(req.body.userPassword);
    const credentials = {
        accessUserPhone: userPhone,
        accessUserEmail: userEmail,
        accessUserPassword: contraseña,
        accessLastVisit: new Date()
    };
    const newUser = yield (0, userService_1.createtUserService)({
        userPhone, userName, userLastName, userBirthDate, userId, userEmail, userAddress, userCity, userDateCreated, userStatus, userTypeUser,
        accessControl: new AccessControl_1.AccessControl,
        appointments: []
    });
    yield (0, accessService_1.createtAccessService)(credentials);
    res.status(201).json(newUser);
});
exports.createtUser = createtUser;
const getUserByPhone = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const phone = req.params.phone;
    const user = yield (0, userService_1.getUserByPhoneService)(phone);
    if (user)
        res.status(200).json(user);
    else
        res.status(404).json({ message: "Usuario no encontrado" });
});
exports.getUserByPhone = getUserByPhone;
const getUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield (0, userService_1.getUserService)();
    res.status(200).json(user);
});
exports.getUser = getUser;
const deleteUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const phone = req.params.phone;
    const user = yield (0, userService_1.deleteUserService)(phone);
    if (user.affected === 1)
        res.status(200).json({ message: "Usuario eliminado" });
    else
        res.status(404).json({ message: "Usuario no encontrado" });
});
exports.deleteUser = deleteUser;
const modifyUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const phone = req.params.phone;
    const userData = req.body;
    const user = yield (0, userService_1.modifyUserService)(phone, userData);
    if (user)
        res.status(200).json({ message: "Usuario modificado", "Usuario": user });
    else
        res.status(404).json({ message: "Usuario no encontrado" });
});
exports.modifyUser = modifyUser;
