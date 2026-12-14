"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoRoutes = void 0;
const express_1 = require("express");
const todosController_1 = require("./todosController");
class TodoRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        const todoController = new todosController_1.TodosController();
        router.get('/', todoController.getTodos);
        return router;
    }
}
exports.TodoRoutes = TodoRoutes;
//# sourceMappingURL=todosRoutes.js.map