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
exports.preLoadData = void 0;
const data_source_1 = require("../config/data-source");
const appointmetLoadData_1 = require("./appointmetLoadData");
const usersLoadData_1 = require("./usersLoadData");
const preLoadData = () => __awaiter(void 0, void 0, void 0, function* () {
    yield data_source_1.AppDataSource.manager.transaction((transactionalEntityManager) => __awaiter(void 0, void 0, void 0, function* () {
        yield transactionalEntityManager.save(usersLoadData_1.accessControl1);
        yield transactionalEntityManager.save(usersLoadData_1.user1);
        yield transactionalEntityManager.save(usersLoadData_1.accessControl2);
        yield transactionalEntityManager.save(usersLoadData_1.user2);
        yield transactionalEntityManager.save(usersLoadData_1.accessControl3);
        yield transactionalEntityManager.save(usersLoadData_1.user3);
        yield transactionalEntityManager.save(usersLoadData_1.accessControl4);
        yield transactionalEntityManager.save(usersLoadData_1.user4);
        yield transactionalEntityManager.save(usersLoadData_1.accessControl5);
        yield transactionalEntityManager.save(usersLoadData_1.user5);
        yield transactionalEntityManager.save(usersLoadData_1.accessControl6);
        yield transactionalEntityManager.save(usersLoadData_1.user6);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment1);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment2);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment3);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment4);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment5);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment6);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment7);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment8);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment9);
        yield transactionalEntityManager.save(appointmetLoadData_1.appointment10);
        console.log("Precargados los datos de prueba con éxito");
    }));
});
exports.preLoadData = preLoadData;
