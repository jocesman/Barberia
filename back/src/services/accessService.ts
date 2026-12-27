import { AppDataSource } from "../config/data-source";
import { AccessControl } from "../entities/AccessControl";
import { Users } from "../entities/Users";
import * as bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

import jwt from "jsonwebtoken";

export const createtAccessService = async (credentials: AccessControl) => {
    const access = await AppDataSource.getRepository(AccessControl).create(credentials);
    await AppDataSource.getRepository(AccessControl).save(access);

    const user = await AppDataSource.getRepository(Users).findOne({ where: { userPhone: access.accessUserPhone } });
    if (!user){
        return null
    } else {
        user.accessControl = access;
        await AppDataSource.getRepository(Users).save(user);
    };
    return access;
};

export const getAccessService = async (credentials: AccessControl) => {
    const access = await AppDataSource.getRepository(AccessControl).findOne({ where: { accessUserPhone: credentials.accessUserPhone} });
    const user = await AppDataSource.getRepository(Users).findOne({
        where: { userPhone: credentials.accessUserPhone },
        relations: ["accessControl"]
    });

    // Verificar contraseña con bcrypt (hash seguro)
    const passwordMatch = await bcrypt.compare(credentials.accessUserPassword, access?.accessUserPassword || '');

    if (passwordMatch && user && access) {
        // Generar JWT si las credenciales son correctas
        const jwtSecret = process.env.JWT_SECRET || "fallback_secret_min_32_characters_long_for_safety";
        const token = jwt.sign(
            {
                phone: user.userPhone,
                role: user.userTypeUser || 'user'
            },
            jwtSecret,
            { expiresIn: '2h' }
        );

        return {
            login: true,
            user: {
                phone: user.userPhone,
                name: user.userName,
                role: user.userTypeUser || 'user'
            },
            token
        };
    } else {
        return { login: false };
    }
};

export const recuperarAccessService = async (email: string): Promise<void> => {

    // 1. Buscar al usuario por email
    const userRec = await AppDataSource.getRepository(Users).findOne({ where: { userEmail: email } });

    if (!userRec) {
        console.log('Usuario no encontrado');
        return;
    }

    // 2. Obtener el teléfono del usuario
    const { userName, userPhone } = userRec;
    
    // 3. Buscar el acceso del usuario por teléfono
    const accessRec = await AppDataSource.getRepository(AccessControl).findOne({ where: { accessUserPhone: userPhone } });

    if (!accessRec) {
        console.log('No se encontró acceso para el usuario');
        return;
    }

    // 4. Generar token de restablecimiento (JWT, expira en 1 hora).
    //    bcrypt es un hash de sentido único, no se puede descifrar la contraseña.
    const jwtSecret = process.env.JWT_SECRET || "fallback_secret_min_32_characters_long_for_safety";
    const resetToken = jwt.sign(
        { phone: userPhone, email },
        jwtSecret,
        { expiresIn: '1h' }
    );

    // 5. Configurar el transporte de nodemailer
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "theb20139@gmail.com",
            pass: "qhye hbko exdy monf"
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    // 6. Configurar el contenido del email (enlace de restablecimiento, no contraseña en texto plano)
    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
    const mailOptions = {
        from: '"Soporte Técnico" <The Barber>',
        to: email,
        subject: "Restablecimiento de Contraseña",
        html: `<p>Hola, <strong>${userName}</strong>,</p>
        <p>Has solicitado restablecer tu contraseña. Haz clic en el siguiente enlace para crear una nueva contraseña:</p>
        <p><a href="${resetUrl}">${resetUrl}</a></p>
        <p>Este enlace expira en 1 hora. Si no solicitaste este cambio, ignora este correo.</p>`
    };

    // 7. Enviar el email
    try {
        await transporter.sendMail(mailOptions);
        console.log('Email de restablecimiento enviado a:', email);
    } catch (error) {
        console.error('Error al enviar el email:', error);
    }
};

export const contactoUserAccessService = async (email: string): Promise<void> => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "theb20139@gmail.com",
            pass: "qhye hbko exdy monf"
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
        await transporter.sendMail(mailOptions);
        console.log('Email enviado con éxito a:', email);
    } catch (error) {
        console.error('Error al enviar el email:', error);
    }
};
