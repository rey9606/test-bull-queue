import { ExpressAdapter } from '@bull-board/express';
import { INestApplication } from '@nestjs/common';
import { createBullBoard } from '@bull-board/api';
import { BullAdapter } from '@bull-board/api/bullAdapter';
import { Queue } from 'bull';

export function setupBullBoard(app: INestApplication) {
  const serverAdapter = new ExpressAdapter();
  serverAdapter.setBasePath('/queues');

  const testQueue = app.get<Queue>('BullQueue_test-queue');

  createBullBoard({
    queues: [new BullAdapter(testQueue)],
    serverAdapter,
  });

  app.use('/queues', serverAdapter.getRouter());
}
