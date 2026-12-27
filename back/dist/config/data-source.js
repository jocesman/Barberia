"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const Users_1 = require("../entities/Users");
const AccessControl_1 = require("../entities/AccessControl");
const Appointments_1 = require("../entities/Appointments");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5432"),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    //dropSchema: true, //si està en true inicializa las tablas de la base de datos
    synchronize: true,
    logging: false, //si està en true muestra la consulta en consola
    entities: [Users_1.Users, AccessControl_1.AccessControl, Appointments_1.Appointments],
    subscribers: [],
    migrations: []
});
