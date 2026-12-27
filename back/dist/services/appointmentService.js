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
exports.modifyAppointmentService = exports.deleteAppointmentService = exports.getAppointmentbyPhoneService = exports.getAppointmentService = exports.createtAppointmentService = void 0;
const AppointmentRepository_1 = __importDefault(require("../repositories/AppointmentRepository"));
const UserRepositry_1 = __importDefault(require("../repositories/UserRepositry"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const envioConfirmacion = (email, fecha, hora) => __awaiter(void 0, void 0, void 0, function* () {
    fecha = new Date(fecha);
    hora = new Date(hora);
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
        subject: "Confirmación de turno agendado",
        html: `<p>¡Enhorabuena! 🎉</p>
            <p style="font-size: 18px; color: blue;">Tu turno ha sido agendado para el ${fecha.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        })} a las ${hora.toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false // Para obtener formato 24 horas
        })}</p>
                        
            <p>Recuerda que el turno puedes cancelarlo en cualquier momento, solo hasta 24 horas antes, por lo que no te olvides de revisar tu calendario.</p>
            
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
const createtAppointmentService = (phone, appointmentData) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield UserRepositry_1.default.findOne({
        where: { userPhone: phone }
    });
    if (user) {
        const appointment = yield AppointmentRepository_1.default.create(appointmentData);
        appointment.user = user;
        yield AppointmentRepository_1.default.save(appointment);
        yield envioConfirmacion(user.userEmail, appointment.appointmentDate, appointment.appointmentTime);
        return appointment;
    }
    ;
    return "No se encontró ningún usuario con ese número de teléfono";
});
exports.createtAppointmentService = createtAppointmentService;
const getAppointmentService = () => __awaiter(void 0, void 0, void 0, function* () {
    const appointment = yield AppointmentRepository_1.default.find({
        relations: ["user"]
    });
    return appointment;
});
exports.getAppointmentService = getAppointmentService;
const getAppointmentbyPhoneService = (phone) => __awaiter(void 0, void 0, void 0, function* () {
    const appointment = yield AppointmentRepository_1.default.findOne({
        where: { appointmentUserPhone: phone },
        relations: ["user"]
    });
    return appointment;
});
exports.getAppointmentbyPhoneService = getAppointmentbyPhoneService;
const deleteAppointmentService = (phone) => __awaiter(void 0, void 0, void 0, function* () {
    return yield AppointmentRepository_1.default.delete({ appointmentUserPhone: phone });
});
exports.deleteAppointmentService = deleteAppointmentService;
const envioCancelacion = (email, fecha, hora) => __awaiter(void 0, void 0, void 0, function* () {
    fecha = new Date(fecha);
    hora = new Date(hora);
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
        subject: "Confirmación de turno CANCELADO",
        html: `<p>¡AVISO DE CANCELADO! 🚨</p>
            <p style="font-size: 18px; color: red; font-style: italic;">Tu turno ha sido CANCELADO, estaba agendado para el ${fecha.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        })} a las ${hora.toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false // Para obtener formato 24 horas
        })}</p>
                        
            <p>Recuerda que puedes tomar otro turno en cualquier momento, por lo que no te olvides de revisar tu calendario.</p>
            
            <p>¿Tienes alguna pregunta o necesitas ayuda? No dudes en ponerte en contacto con nosotros a través de nuestro formulario de contacto.</p><br>

            <p>¡Nos vemos pronto ✂️🔥</p>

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
const modifyAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    let appointments = yield AppointmentRepository_1.default.findOneBy({ appointment: parseInt(id) });
    if (!appointments)
        return null;
    appointments.appointmentStatus = 'cancelled';
    yield AppointmentRepository_1.default.merge(appointments);
    appointments = yield AppointmentRepository_1.default.save(appointments);
    const user = yield UserRepositry_1.default.findOne({
        where: { userPhone: appointments.appointmentUserPhone },
    });
    if (!user)
        return null;
    yield envioCancelacion(user === null || user === void 0 ? void 0 : user.userEmail, appointments.appointmentDate, appointments.appointmentTime);
    return appointments;
});
exports.modifyAppointmentService = modifyAppointmentService;
