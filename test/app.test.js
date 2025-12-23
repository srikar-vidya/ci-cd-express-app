const request = require("supertest");
const app = require("../index");

describe("GET /", () => {
  it("should return 200 status", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
  });

  it("should return correct message", async () => {
    const res = await request(app).get("/");
    expect(res.text).toBe("CI/CD Pipeline Working 🚀");
  });
});
