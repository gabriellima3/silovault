import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';

/** Root module of the SiloVault API. */
@Module({
  imports: [HealthModule],
})
export class AppModule {}
