"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const accessController_1 = require("../controllers/accessController");
const accessRouter = (0, express_1.Router)();
accessRouter.post("/", accessController_1.getAccess);
accessRouter.post("/:email", accessController_1.recuperarAccess);
accessRouter.patch("/:email", accessController_1.contactoUserAccess);
exports.default = accessRouter;
