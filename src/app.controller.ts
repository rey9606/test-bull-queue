import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectQueue('test-queue') private readonly testQueue: Queue,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('add-job')
  async addJob() {
    const job = await this.testQueue.add({
      message: 'This is a test job',
    });
    return `Job with id ${job.id} added to the queue`;
  }
}
