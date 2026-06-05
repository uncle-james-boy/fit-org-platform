import 'dotenv/config'; // Loads .env variables into process.env
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js'; 

// ☁️ CLOUD CONTEXT: MongoDB Atlas TLS handshakes can take time.
// We increase Jest's default 5-second timeout to 60 seconds.
const CLOUD_TIMEOUT = 60000; 

// 1. Connect to the TEST database before running tests
beforeAll(async () => {
  console.log('🔍 Attempting to connect to test database...');
  await mongoose.connect(process.env.MONGO_URI_TEST);
  console.log('✅ Connected to test database!');
}, CLOUD_TIMEOUT);

// 2. Clear the test database and disconnect after tests finish
afterAll(async () => {
  // Safety check: Only try to drop the database if the connection actually succeeded
  if (mongoose.connection.db) {
    await mongoose.connection.db.dropDatabase();
    console.log('🧹 Test database dropped and cleaned.');
  }
  await mongoose.connection.close();
}, CLOUD_TIMEOUT);

// 3. Define the Test Suites
describe('Authentication API', () => {
  
  // Test 1: User Registration
  it('should register a new user successfully', async () => {
    const newUser = {
      name: 'GitStart Tester',
      email: 'test-gitstart@fitorg.com',
      password: 'password123'
    };

    const res = await request(app)
      .post('/api/auth/register')
      .send(newUser);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(newUser.email);
  }, CLOUD_TIMEOUT);

  // Test 2: Prevent Duplicate Emails
  it('should not register a user with an existing email', async () => {
    const existingUser = {
      name: 'Duplicate User',
      email: 'test-gitstart@fitorg.com', // Same email as above
      password: 'password123'
    };

    const res = await request(app)
      .post('/api/auth/register')
      .send(existingUser);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Email already registered');
  }, CLOUD_TIMEOUT);

  // Test 3: User Login
  it('should login an existing user and return a token', async () => {
    const loginUser = {
      email: 'test-gitstart@fitorg.com',
      password: 'password123'
    };

    const res = await request(app)
      .post('/api/auth/login')
      .send(loginUser);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  }, CLOUD_TIMEOUT);

});