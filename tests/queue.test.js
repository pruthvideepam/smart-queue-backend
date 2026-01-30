"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../src/app"));
describe("Smart Queue API", () => {
    it("should add a user to the queue", async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post("/queue/add")
            .send({
            userId: "TEST_USER_1",
            serviceId: "TEST_SERVICE",
            userPriority: 2,
            waitingMinutes: 5,
            delayCount: 0,
        });
        expect(res.status).toBe(200);
        expect(res.body.priorityScore).toBeDefined();
    });
    it("should serve the next user", async () => {
        const res = await (0, supertest_1.default)(app_1.default).get("/queue/serve?serviceId=TEST_SERVICE");
        expect(res.status).toBe(200);
        expect(res.body.user_id).toBe("TEST_USER_1");
    });
});
