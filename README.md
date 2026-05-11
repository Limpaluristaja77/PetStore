# Pet Store API Tests

This project contains automated API tests for the Swagger Petstore API using JavaScript, Jest, and Supertest.

## Covered endpoint types

- `GET /store/inventory`
- `POST /user`
- `GET /user/{username}`
- `POST /pet`
- `GET /pet/{petId}`
- `PUT /pet`
- `GET /pet/findByStatus`
- `DELETE /pet/{petId}`

## Test coverage

- Functional testing: verifies successful requests, response codes, and returned data
- Negative testing: checks invalid pet id and missing pet scenarios
- Edge case testing: uses unique timestamp-based IDs to avoid collisions and validates cleanup behavior

## Installation

```bash
npm install
```

## Run tests

```bash
npm test
```

## Notes

- The tests call the public Swagger Petstore service at `https://petstore.swagger.io/v2`.
- Test data is created dynamically during the run and cleaned up after execution when possible.
