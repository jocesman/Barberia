"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users = void 0;
const typeorm_1 = require("typeorm");
const AccessControl_1 = require("./AccessControl");
const Appointments_1 = require("./Appointments");
let Users = class Users {
};
exports.Users = Users;
__decorate([
    (0, typeorm_1.PrimaryColumn)(),
    __metadata("design:type", String)
], Users.prototype, "userPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({
        length: 50
    }),
    __metadata("design:type", String)
], Users.prototype, "userName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        length: 50
    }),
    __metadata("design:type", String)
], Users.prototype, "userLastName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Users.prototype, "userBirthDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        length: 18
    }),
    __metadata("design:type", String)
], Users.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        length: 100
    }),
    __metadata("design:type", String)
], Users.prototype, "userEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({
        length: 150
    }),
    __metadata("design:type", String)
], Users.prototype, "userAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({
        length: 50
    }),
    __metadata("design:type", String)
], Users.prototype, "userCity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        default: new Date()
    }),
    __metadata("design:type", Date // Mantiene Date para timestamps
    )
], Users.prototype, "userDateCreated", void 0);
__decorate([
    (0, typeorm_1.Column)({
        default: 'active'
    }),
    __metadata("design:type", String)
], Users.prototype, "userStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({
        enum: ['admin', 'user']
    }),
    __metadata("design:type", String)
], Users.prototype, "userTypeUser", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => AccessControl_1.AccessControl),
    (0, typeorm_1.JoinColumn)(),
    __metadata("design:type", AccessControl_1.AccessControl
    // Cambiado a string para manejar formatos de teléfono
    )
], Users.prototype, "accessControl", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Appointments_1.Appointments, (appointment) => appointment.user),
    __metadata("design:type", Array)
], Users.prototype, "appointments", void 0);
exports.Users = Users = __decorate([
    (0, typeorm_1.Entity)({
        name: "users"
    })
], Users);
