import superagent from "superagent";

const DOMAIN = "https://reqres.in";
const BASE_URL = `${DOMAIN}/api`;

describe("users api", () => {
  it("should return 200 for users list", async () => {
    const res = await superagent.get(`${BASE_URL}/users`);
    expect(res.status).toBe(200);
  });

  it("should return user with ID 2", async () => {
    const res = await superagent.get(`${BASE_URL}/users/2`);
    expect(res.body.data.id).toBe(2);
    expect(res.body.data.email).toBeTruthy();
  });

  it("should return 404 for missing user", async () => {
    try {
      await superagent.get(`${BASE_URL}/users/23`);
      throw new Error("expected 404 but request finished successfully");
    } catch (err: any) {
      expect(err.status).toBe(404);
    }
  });

  it("should return user with ID 5", async () => {
    const expectedUser = {
      id: 5,
      email: "charles.morris@reqres.in",
      first_name: "Charles",
      last_name: "Morris",
      avatar: `${DOMAIN}/img/faces/5-image.jpg`,
    };
    const res = await superagent.get(`${BASE_URL}/users`).query({ id: 5 });
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual(expectedUser);
  });

  it("post request to create user", async () => {
    const newUser = {
      name: "morpheus",
      job: "leader",
    };
    const res = await superagent
      .post(`${BASE_URL}/users`)
      .set("content-type", "application/json")
      .send(newUser);
    expect(res.status).toBe(201);
    expect(res.body.name).toBe(newUser.name);
    expect(res.body.job).toBe(newUser.job);
    expect(res.body.id).toBeTruthy();
    expect(res.body.createdAt).toBeDefined();
  });

  it("put should update user", async () => {
    const updatedUser = {
      name: "upd1",
      job: "qa",
    };
    const res = await superagent
      .put(`${BASE_URL}/users/2`)
      .set("content-type", "application/json")
      .send(updatedUser);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe(updatedUser.name);
    expect(res.body.job).toBe(updatedUser.job);
    expect(res.body.updatedAt).toBeDefined();
  });
});
