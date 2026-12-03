import { Controller, Get } from '@nestjs/common';

/** Response payload of the health endpoint. */
export interface HealthStatus {
  status: 'ok';
}

/** Liveness probe used by Docker and monitoring. */
@Controller('health')
export class HealthController {
  /** Returns `{ status: 'ok' }` while the process is serving requests. */
  @Get()
  check(): HealthStatus {
    return { status: 'ok' };
  }
}
