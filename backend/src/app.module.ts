import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PresetsModule } from './presets/presets.module';

@Module({
  imports: [PresetsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
