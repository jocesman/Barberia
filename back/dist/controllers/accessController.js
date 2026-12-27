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
exports.contactoUserAccess = exports.recuperarAccess = exports.getAccess = void 0;
const accessService_1 = require("../services/accessService");
const getAccess = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const access = yield (0, accessService_1.getAccessService)(req.body);
    res.status(200).json(access);
});
exports.getAccess = getAccess;
const recuperarAccess = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const email = req.params.email;
    yield (0, accessService_1.recuperarAccessService)(email);
    res.status(200).json(email);
});
exports.recuperarAccess = recuperarAccess;
const contactoUserAccess = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const email = req.params.email;
    yield (0, accessService_1.contactoUserAccessService)(email);
    res.status(200).json(email);
});
exports.contactoUserAccess = contactoUserAccess;
