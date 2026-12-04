import { z } from 'zod';

/**
 * Schema describing every environment variable the API reads.
 * Validation runs once at bootstrap so the process fails fast on bad config.
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  /** Filesystem path of the SQLite database file. */
  DATABASE_PATH: z.string().min(1).default('./data/silovault.sqlite'),
  /** 32-byte AES-256 key encoded as 64 hexadecimal characters. */
  ENCRYPTION_KEY: z
    .string()
    .regex(/^[0-9a-fA-F]{64}$/, 'must be 32 bytes encoded as 64 hexadecimal characters'),
});

/** Validated and typed environment variables. */
export type Env = z.infer<typeof envSchema>;

/**
 * Validates raw environment variables against {@link envSchema}.
 *
 * @param raw - Raw key/value pairs, typically `process.env`.
 * @returns The parsed environment with defaults and coercions applied.
 * @throws Error listing every invalid variable.
 */
export function validateEnv(raw: Record<string, unknown>): Env {
  const result = envSchema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${details}`);
  }
  return result.data;
}
