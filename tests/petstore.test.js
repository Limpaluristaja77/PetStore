const request = require("supertest");

const BASE_URL = "https://petstore.swagger.io/v2";
const api = request(BASE_URL);

jest.setTimeout(30000);

const testRunId = Date.now();
const petId = testRunId;
const updatedPetName = `pet-updated-${testRunId}`;
const username = `user_${testRunId}`;

const buildPetPayload = (overrides = {}) => ({
  id: petId,
  category: {
    id: 10,
    name: "dogs",
  },
  name: `pet-${testRunId}`,
  photoUrls: ["https://example.com/pet-photo.jpg"],
  tags: [
    {
      id: 1,
      name: "friendly",
    },
  ],
  status: "available",
  ...overrides,
});

const buildUserPayload = () => ({
  id: testRunId,
  username,
  firstName: "Test",
  lastName: "User",
  email: `${username}@example.com`,
  password: "secret123",
  phone: "123456789",
  userStatus: 1,
});

describe("Swagger Petstore API", () => {
  afterAll(async () => {
    await api.delete(`/pet/${petId}`);
    await api.delete(`/user/${username}`);
  });

  test("GET /store/inventory returns inventory data", async () => {
    const response = await api
      .get("/store/inventory")
      .expect("Content-Type", /json/)
      .expect(200);

    expect(response.body).toEqual(expect.any(Object));
  });

  test("POST /user creates a new user", async () => {
    const response = await api
      .post("/user")
      .send(buildUserPayload())
      .expect("Content-Type", /json/)
      .expect(200);

    expect(response.body.message).toBe(String(testRunId));
  });

  test("GET /user/{username} returns the created user", async () => {
    const response = await api
      .get(`/user/${username}`)
      .expect("Content-Type", /json/)
      .expect(200);

    expect(response.body.username).toBe(username);
    expect(response.body.email).toBe(`${username}@example.com`);
  });

  test("POST /pet creates a new pet", async () => {
    const response = await api
      .post("/pet")
      .send(buildPetPayload())
      .expect("Content-Type", /json/)
      .expect(200);

    expect(response.body.id).toBe(petId);
    expect(response.body.name).toBe(`pet-${testRunId}`);
    expect(response.body.status).toBe("available");
  });

  test("GET /pet/{petId} returns the created pet", async () => {
    const response = await api
      .get(`/pet/${petId}`)
      .expect("Content-Type", /json/)
      .expect(200);

    expect(response.body.id).toBe(petId);
    expect(response.body.name).toBe(`pet-${testRunId}`);
  });

  test("PUT /pet updates an existing pet", async () => {
    const response = await api
      .put("/pet")
      .send(buildPetPayload({ name: updatedPetName, status: "sold" }))
      .expect("Content-Type", /json/)
      .expect(200);

    expect(response.body.name).toBe(updatedPetName);
    expect(response.body.status).toBe("sold");
  });

  test("GET /pet/findByStatus returns the updated pet when filtering by status", async () => {
    const response = await api
      .get("/pet/findByStatus")
      .query({ status: "sold" })
      .expect("Content-Type", /json/)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: petId,
          name: updatedPetName,
          status: "sold",
        }),
      ]),
    );
  });

  test("DELETE /pet/{petId} removes the pet", async () => {
    await api.delete(`/pet/${petId}`).expect("Content-Type", /json/).expect(200);

    const response = await api
      .get(`/pet/${petId}`)
      .expect("Content-Type", /json/)
      .expect(404);

    expect(response.body.message).toBe("Pet not found");
  });

  test("GET /pet/{petId} returns 404 for a pet that does not exist", async () => {
    const missingId = testRunId + 999999;

    const response = await api
      .get(`/pet/${missingId}`)
      .expect("Content-Type", /json/)
      .expect(404);

    expect(response.body.message).toBe("Pet not found");
  });

  test("GET /pet/{petId} returns 404 for a non-numeric pet id", async () => {
    const response = await api
      .get("/pet/not-a-number")
      .expect("Content-Type", /json/)
      .expect(404);

    expect(response.body.message).toEqual(expect.any(String));
  });
});
