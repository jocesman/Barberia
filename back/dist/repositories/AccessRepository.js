"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../config/data-source");
const AccessControl_1 = require("../entities/AccessControl");
const AccessRepository = data_source_1.AppDataSource.getRepository(AccessControl_1.AccessControl);
exports.default = AccessRepository;
