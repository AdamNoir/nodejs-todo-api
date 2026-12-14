"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppRoutes = void 0;
const express_1 = require("express");
const todosRoutes_1 = require("./todos/todosRoutes");
class AppRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        router.use('/api/todos', todosRoutes_1.TodoRoutes.routes);
        return router;
    }
}
exports.AppRoutes = AppRoutes;
//# sourceMappingURL=appRoutes.js.map