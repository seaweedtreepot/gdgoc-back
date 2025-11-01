import { Module } from '@nestjs/common';
import { TimeController } from './time.controller';
import { RankingModule } from '../ranking/ranking.module';

@Module({
  imports: [RankingModule],
  controllers: [TimeController],
})
export class TimeModule {}

