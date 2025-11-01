import { Module } from '@nestjs/common';
import { RankingModule } from './ranking/ranking.module';
import { TimeModule } from './time/time.module';

@Module({
  imports: [RankingModule, TimeModule],
})
export class AppModule {}

