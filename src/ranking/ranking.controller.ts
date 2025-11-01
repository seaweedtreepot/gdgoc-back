import {
  Controller,
  Get,
  Param,
  BadRequestException,
} from '@nestjs/common';
import { RankingService } from './ranking.service';
import { RankingResponseDto } from '../dto/ranking-response.dto';

@Controller('api/ranking')
export class RankingController {
  constructor(private readonly rankingService: RankingService) {}

  @Get(':difficulty')
  getRanking(@Param('difficulty') difficulty: string): RankingResponseDto[] {
    // 난이도 유효성 검사
    if (!this.rankingService.isValidDifficulty(difficulty)) {
      throw new BadRequestException({
        success: false,
        message: 'Invalid difficulty',
        error: "Difficulty must be 'easy', 'medium', or 'hard'",
      });
    }

    return this.rankingService.getRanking(difficulty);
  }
}

