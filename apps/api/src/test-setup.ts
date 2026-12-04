// Provides the required environment variables for tests that boot AppModule.
process.env.ENCRYPTION_KEY ??= '0'.repeat(64);
process.env.NODE_ENV = 'test';
