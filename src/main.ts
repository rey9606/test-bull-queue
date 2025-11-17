import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupBullBoard } from './bull-board.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setupBullBoard(app);
  await app.listen(process.env.PORT ?? 8000);
}
bootstrap();
