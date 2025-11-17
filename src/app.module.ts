import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TestQueueProcessor } from './test-queue.processor';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: 'localhost',
        port: 6378,
      },
    }),
    BullModule.registerQueue({
      name: 'test-queue',
    }),
  ],
  controllers: [AppController],
  providers: [AppService, TestQueueProcessor],
})
export class AppModule {}
