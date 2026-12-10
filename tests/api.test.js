// Importing express app
const request = require('supertest');
const app = require('../server.js');

// jest test using supertest
describe('Movie API: users', () => {
    // Tests for GET
    test('should return all users', async () => {
    const response = await request(app).get('/api/users');

    expect(response.status).toBe(200);

    expect(response.body).toHaveLength(3);
});
    test('should return a user by id', async () => {
    const response = await request(app).get('/api/users/1');
  
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 1);
    expect(response.body).toHaveProperty('name');
});
    test('should handle error 404 when user id is not found', async () => {
    const response = await request(app).get('/api/users/999');
  
    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
});

});