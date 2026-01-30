import request from "supertest";
import app from "../src/app";

describe("Smart Queue API", () => {
  it("should add a user to the queue", async () => {
    const res = await request(app)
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
    const res = await request(app).get(
      "/queue/serve?serviceId=TEST_SERVICE"
    );

    expect(res.status).toBe(200);
    expect(res.body.user_id).toBe("TEST_USER_1");
  });
});
