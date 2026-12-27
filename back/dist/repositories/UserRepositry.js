"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../config/data-source");
const Users_1 = require("../entities/Users");
const UserRepository = data_source_1.AppDataSource.getRepository(Users_1.Users);
exports.default = UserRepository;
