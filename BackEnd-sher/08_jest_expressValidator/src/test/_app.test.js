const request = require('supertest');

const app = require('../app');

// first parameter => name of api that we wanted to test 
// second parameter => callback function => inside which we gonna write different test cases
describe("GET /", () => {
    it("should return 200 OK", async () => {
        const res = await request(app).get("/");

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({message: "Hello, World!"});
    })
})