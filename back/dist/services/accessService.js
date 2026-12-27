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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactoUserAccessService = exports.recuperarAccessService = exports.getAccessService = exports.createtAccessService = void 0;
const data_source_1 = require("../config/data-source");
const AccessControl_1 = require("../entities/AccessControl");
const Users_1 = require("../entities/Users");
const encriptacion_1 = require("../middlewares/encriptacion");
const encriptacion_2 = require("../middlewares/encriptacion");
const nodemailer_1 = __importDefault(require("nodemailer"));
const createtAccessService = (credentials) => __awaiter(void 0, void 0, void 0, function* () {
    const access = yield data_source_1.AppDataSource.getRepository(AccessControl_1.AccessControl).create(credentials);
    yield data_source_1.AppDataSource.getRepository(AccessControl_1.AccessControl).save(access);
    const user = yield data_source_1.AppDataSource.getRepository(Users_1.Users).findOne({ where: { userPhone: access.accessUserPhone } });
    if (!user) {
        return null;
    }
    else {
        user.accessControl = access;
        yield data_source_1.AppDataSource.getRepository(Users_1.Users).save(user);
    }
    ;
    return access;
});
exports.createtAccessService = createtAccessService;
const getAccessService = (credentials) => __awaiter(void 0, void 0, void 0, function* () {
    const access = yield data_source_1.AppDataSource.getRepository(AccessControl_1.AccessControl).findOne({ where: { accessUserPhone: credentials.accessUserPhone } });
    const pass = (0, encriptacion_1.encriptar)(credentials.accessUserPassword);
    if ((access === null || access === void 0 ? void 0 : access.accessUserPassword) === pass)
        return true;
    else
        return false;
});
exports.getAccessService = getAccessService;
const recuperarAccessService = (email) => __awaiter(void 0, void 0, void 0, function* () {
    // 1. Buscar al usuario por email
    const userRec = yield data_source_1.AppDataSource.getRepository(Users_1.Users).findOne({ where: { userEmail: email } });
    if (!userRec) {
        console.log('Usuario no encontrado');
        return;
    }
    // 2. Obtener el teléfono del usuario
    const { userName, userPhone } = userRec;
    // 3. Buscar el acceso del usuario por teléfono
    const accessRec = yield data_source_1.AppDataSource.getRepository(AccessControl_1.AccessControl).findOne({ where: { accessUserPhone: userPhone } });
    if (!accessRec) {
        console.log('No se encontró acceso para el usuario');
        return;
    }
    // 4. Desencriptar la contraseña
    const decryptedPassword = (0, encriptacion_2.desencriptar)(accessRec.accessUserPassword);
    // 5. Configurar el transporte de nodemailer
    const transporter = nodemailer_1.default.createTransport({
        service: "gmail",
        auth: {
            user: "theb20139@gmail.com",
            pass: "audy ywby yzvs hdbu"
        },
        tls: {
            rejectUnauthorized: false
        }
    });
    // 6. Configurar el contenido del email
    const mailOptions = {
        from: '"Soporte Técnico" <The Barber>',
        to: email,
        subject: "Recuperación de Contraseña",
        html: `<p>Hola, <strong>${userName}</strong>,</p>
        <p>Tu contraseña para acceder a la aplicación es la siguiente: <strong>${decryptedPassword}</strong>.</p>
        <p>Si no solicitaste este correo, por favor envíanos un mensaje para cambiar tu contraseña de inmediato.</p>
        <p>Te recomendamos memorizar tu contraseña y eliminar este correo electrónico para mantenerla segura.</p>`
    };
    // 7. Enviar el email
    try {
        yield transporter.sendMail(mailOptions);
        console.log('Email enviado con éxito a:', email);
    }
    catch (error) {
        console.error('Error al enviar el email:', error);
    }
});
exports.recuperarAccessService = recuperarAccessService;
const contactoUserAccessService = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const transporter = nodemailer_1.default.createTransport({
        service: "gmail",
        auth: {
            user: "theb20139@gmail.com",
            pass: "audy ywby yzvs hdbu"
        },
        tls: {
            rejectUnauthorized: false
        }
    });
    // 6. Configurar el contenido del email
    const mailOptions = {
        from: '"Soporte Técnico" <The Barber>',
        to: email,
        subject: "Usted nos ha escrito desde la página de contacto",
        html: `<p>Hola estimado cliente,</p>
        <p>Le informamos de que su solicitud ha sido recibida y en los próximos días nos pondremos en contacto contigo para darle una respuesta.</p>
        <p>Gracias por su tiempo y atención.</p>
        <p>Atentamente,</p>
        <p>El equipo de The Barber</p>
        <p>Saludos cordiales,</p>`
    };
    // 7. Enviar el email
    try {
        yield transporter.sendMail(mailOptions);
        console.log('Email enviado con éxito a:', email);
    }
    catch (error) {
        console.error('Error al enviar el email:', error);
    }
});
exports.contactoUserAccessService = contactoUserAccessService;
