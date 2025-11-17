import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';

@Processor('test-queue')
export class TestQueueProcessor {
  @Process()
  async transcode(job: Job<unknown>) {
    console.log(`Processing job ${job.id} of type ${job.name} with data ${JSON.stringify(job.data)}...`);
    await new Promise<void>(resolve => setTimeout(() => resolve(), 5000));
    console.log(`Job ${job.id} processed`);
  }
}
