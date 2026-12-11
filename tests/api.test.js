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

describe('Movie API: movies', () => {
    // Tests for GET
    test('should return all movies', async () => {
    const response = await request(app).get('/api/movies');

    expect(response.status).toBe(200);

    expect(response.body).toHaveLength(6);
});
    test('should return a movie by id', async () => {
    const response = await request(app).get('/api/movies/1');
  
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 1);
    expect(response.body).toHaveProperty('title');
});
    test('should handle error 404 when movie id is not found', async () => {
    const response = await request(app).get('/api/movies/999');
  
    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
});

});

describe('Movie API: watchlists', () => {
    // Tests for GET
    test('should return all watchlists', async () => {
    const response = await request(app).get('/api/watchlists');

    expect(response.status).toBe(200);

    expect(response.body).toHaveLength(6);
});
    test('should return a watchlist by id', async () => {
    const response = await request(app).get('/api/watchlists/1');
  
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 1);
    expect(response.body).toHaveProperty('status');
});
    test('should handle error 404 when watchlist id is not found', async () => {
    const response = await request(app).get('/api/watchlists/999');
  
    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
});

});

describe('Movie API: reviews', () => {
    // Tests for GET
    test('should return all reviews', async () => {
    const response = await request(app).get('/api/reviews');

    expect(response.status).toBe(200);

    expect(response.body).toHaveLength(6);
});
    test('should return a review by id', async () => {
    const response = await request(app).get('/api/reviews/1');
  
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 1);
    expect(response.body).toHaveProperty('writtenReview');
});
    test('should handle error 404 when review id is not found', async () => {
    const response = await request(app).get('/api/reviews/999');
  
    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
});

});
