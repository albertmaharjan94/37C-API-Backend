import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MyFeatureModule } from './my-feature/my-feature.module.js';

@Module({
  imports: [ MyFeatureModule ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
