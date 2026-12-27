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
exports.modifyUserService = exports.deleteUserService = exports.getUserByPhoneService = exports.getUserService = exports.createtUserService = void 0;
const data_source_1 = require("../config/data-source");
const Users_1 = require("../entities/Users");
const UserRepositry_1 = __importDefault(require("../repositories/UserRepositry"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const envioConfirmacion = (email) => __awaiter(void 0, void 0, void 0, function* () {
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
        subject: "Saludos, ¡tu cuenta ha sido creada!",
        html: `<p>¡Bienvenido a The Barber estimado cliente! 💈</p><br>

            <p>En The Barber, cada corte es una obra de arte y cada cliente es un lienzo en blanco listo para ser transformado.</p>
            
            No somos solo una barbería; somos un espacio donde la tradición y la modernidad se fusionan para crear estilos que reflejan tu personalidad. Desde cortes clásicos hasta tendencias vanguardistas, aquí encontrarás un equipo de barberos apasionados, listos para ofrecerte la mejor versión de ti mismo.</p><br/>

            <p>Tu tiempo es valioso y estamos aquí para que lo aproveches al máximo.</p>
            <p>Agenda tus turnos desde nuestra aplicación web de forma rápida y cómoda, y disfruta de nuestros servicios de <strong>Lunes a Sábados de 8:00 a 18:00</strong>.</p><br>

            <p>¿Tienes alguna pregunta o necesitas ayuda? No dudes en ponerte en contacto con nosotros a través de nuestro formulario de contacto.</p><br>

            <p>¡Nos vemos pronto para que luzcas increíble! ✂️🔥</p>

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
const createtUserService = (userData) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield UserRepositry_1.default.create(userData);
    yield UserRepositry_1.default.save(user);
    yield envioConfirmacion(user.userEmail);
    return user;
});
exports.createtUserService = createtUserService;
const getUserService = () => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield data_source_1.AppDataSource.getRepository(Users_1.Users).find({
        relations: ["accessControl", "appointments"]
    });
    return users;
});
exports.getUserService = getUserService;
const getUserByPhoneService = (phone) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield data_source_1.AppDataSource.getRepository(Users_1.Users).findOne({
        where: { userPhone: phone },
        relations: {
            accessControl: true,
            appointments: true
        }
    });
    if (!user)
        return null;
    else
        return user;
});
exports.getUserByPhoneService = getUserByPhoneService;
const deleteUserService = (phone) => __awaiter(void 0, void 0, void 0, function* () {
    return yield data_source_1.AppDataSource.getRepository(Users_1.Users).delete({ userPhone: phone });
});
exports.deleteUserService = deleteUserService;
const modifyUserService = (phone, userData) => __awaiter(void 0, void 0, void 0, function* () {
    const queryRunner = data_source_1.AppDataSource.createQueryRunner();
    yield queryRunner.connect();
    yield queryRunner.startTransaction();
    try {
        let user = yield queryRunner.manager.findOne(Users_1.Users, { where: { userPhone: phone } });
        if (!user) {
            throw new Error("No se encontró ningún usuario con ese número de teléfono");
        }
        else {
            userData.userPhone = phone;
            yield queryRunner.manager.update(Users_1.Users, { userPhone: phone }, userData);
            user = yield queryRunner.manager.findOne(Users_1.Users, { where: { userPhone: phone } });
            yield queryRunner.commitTransaction();
            return user;
        }
    }
    catch (error) {
        yield queryRunner.rollbackTransaction();
        return null;
    }
    finally {
        yield queryRunner.release();
    }
});
exports.modifyUserService = modifyUserService;
