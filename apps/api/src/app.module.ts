import { Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module';
import { HealthModule } from './health/health.module';

/** Root module of the SiloVault API. */
@Module({
  imports: [AppConfigModule, HealthModule],
})
export class AppModule {}
