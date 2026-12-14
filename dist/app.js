"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const presentation_1 = require("./presentation");
(() => {
    main();
})();
async function main() {
    const server = new presentation_1.Server({
        port: 3000,
        routes: presentation_1.AppRoutes.routes
    });
    server.start();
}
//# sourceMappingURL=app.js.map