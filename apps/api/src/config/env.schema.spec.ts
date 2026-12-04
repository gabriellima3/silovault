import { validateEnv } from './env.schema';

const validKey = 'a'.repeat(64);

describe('validateEnv', () => {
  it('applies defaults and coerces PORT', () => {
    const env = validateEnv({ ENCRYPTION_KEY: validKey, PORT: '8080' });
    expect(env).toMatchObject({
      NODE_ENV: 'development',
      PORT: 8080,
      DATABASE_PATH: './data/silovault.sqlite',
      ENCRYPTION_KEY: validKey,
    });
  });

  it('rejects a missing ENCRYPTION_KEY', () => {
    expect(() => validateEnv({})).toThrow(/ENCRYPTION_KEY/);
  });

  it('rejects an ENCRYPTION_KEY that is not 64 hex characters', () => {
    expect(() => validateEnv({ ENCRYPTION_KEY: 'short' })).toThrow(/64 hexadecimal/);
    expect(() => validateEnv({ ENCRYPTION_KEY: 'z'.repeat(64) })).toThrow(/ENCRYPTION_KEY/);
  });

  it('rejects an out-of-range PORT', () => {
    expect(() => validateEnv({ ENCRYPTION_KEY: validKey, PORT: '70000' })).toThrow(/PORT/);
  });

  it('rejects an unknown NODE_ENV', () => {
    expect(() => validateEnv({ ENCRYPTION_KEY: validKey, NODE_ENV: 'staging' })).toThrow(/NODE_ENV/);
  });
});
