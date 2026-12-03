import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';

/** Exposes liveness information for the API. */
@Module({
  controllers: [HealthController],
})
export class HealthModule {}
