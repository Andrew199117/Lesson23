const request = require("superagent");

describe("Restful API tests", () => {
  test("GET all objects", async () => {
    const response = await request.get("https://api.restful-api.dev/objects");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);

    response.body.forEach((object: any) => {
      expect(object).toHaveProperty("id");
      expect(object).toHaveProperty("name");
    });
  });

  test("GET object by ID", async () => {
    const response = await request.get("https://api.restful-api.dev/objects/1");

    expect(response.status).toBe(200);

    expect(response.body).toHaveProperty("id", "1");
    expect(response.body).toHaveProperty("name");
  });
});

test("POST create a new object", async () => {
  const newObject = {
    name: "Apple MacBook Pro",
    data: {
      year: 2023,
      price: 2500,
      color: "Silver",
    },
  };

  const response = await request
    .post("https://api.restful-api.dev/objects")
    .send(newObject);

  expect(response.status).toBe(200);

  expect(response.body).toHaveProperty("id");
  expect(response.body.name).toBe(newObject.name);
  expect(response.body.data).toEqual(newObject.data);
});

test("PUT update an object", async () => {
  // Create an object
  const createResponse = await request
    .post("https://api.restful-api.dev/objects")
    .send({
      name: "Apple MacBook Pro",
      data: {
        year: 2023,
        price: 2500,
      },
    });

  expect(createResponse.status).toBe(200);

  const objectId = createResponse.body.id;

  // Update the object
  const updatedObject = {
    name: "Apple MacBook Pro Updated",
    data: {
      year: 2024,
      price: 2800,
    },
  };

  const response = await request
    .put(`https://api.restful-api.dev/objects/${objectId}`)
    .send(updatedObject);

  expect(response.status).toBe(200);
  expect(response.body.id).toBe(objectId);
  expect(response.body.name).toBe(updatedObject.name);
  expect(response.body.data).toEqual(updatedObject.data);
});

test("PATCH partially update an object", async () => {
  // Create an object
  const createResponse = await request
    .post("https://api.restful-api.dev/objects")
    .send({
      name: "Apple MacBook Pro",
      data: {
        year: 2023,
        price: 2500,
      },
    });

  expect(createResponse.status).toBe(200);

  const objectId = createResponse.body.id;

  // Update only the name
  const response = await request
    .patch(`https://api.restful-api.dev/objects/${objectId}`)
    .send({
      name: "Apple MacBook Pro Updated",
    });

  expect(response.status).toBe(200);
  expect(response.body.id).toBe(objectId);
  expect(response.body.name).toBe("Apple MacBook Pro Updated");

  // Verify other data remains unchanged
  expect(response.body.data).toEqual({
    year: 2023,
    price: 2500,
  });
});

test("DELETE an object", async () => {
  const baseUrl = "https://api.restful-api.dev/objects";

  // Create an object
  const createResponse = await request.post(baseUrl).send({
    name: "Test object for deletion",
    data: {
      year: 2026,
    },
  });

  expect(createResponse.status).toBe(200);

  const objectId = createResponse.body.id;
  expect(objectId).toBeDefined();

  // Delete the created object
  const deleteResponse = await request.delete(`${baseUrl}/${objectId}`);

  expect(deleteResponse.status).toBe(200);
  expect(deleteResponse.body.message).toContain(objectId);

  // Verify that the object no longer exists
  try {
    await request.get(`${baseUrl}/${objectId}`);
    throw new Error("Deleted object is still accessible");
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      error.message === "Deleted object is still accessible"
    ) {
      throw error;
    }

    expect((error as { status?: number }).status).toBe(404);
  }
});
