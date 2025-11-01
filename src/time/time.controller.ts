import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { SaveTimeDto } from '../dto/save-time.dto';
import { ApiResponseDto } from '../dto/api-response.dto';
import { RankingService } from '../ranking/ranking.service';

@Controller('api/time')
export class TimeController {
  constructor(private readonly rankingService: RankingService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  saveTime(@Body() saveTimeDto: SaveTimeDto): ApiResponseDto {
    // 유효성 검사
    if (!saveTimeDto.username || !saveTimeDto.difficulty || saveTimeDto.time === undefined) {
      throw new BadRequestException({
        success: false,
        message: 'Invalid request data',
        error: 'Username, difficulty, and time are required',
      });
    }

    // 난이도 유효성 검사
    if (!this.rankingService.isValidDifficulty(saveTimeDto.difficulty)) {
      throw new BadRequestException({
        success: false,
        message: 'Invalid difficulty',
        error: "Difficulty must be 'easy', 'medium', or 'hard'",
      });
    }

    // 시간 값 유효성 검사
    if (typeof saveTimeDto.time !== 'number' || saveTimeDto.time < 0) {
      throw new BadRequestException({
        success: false,
        message: 'Invalid request data',
        error: 'Time must be a positive number',
      });
    }

    // 시간 저장
    this.rankingService.saveTime(
      saveTimeDto.username,
      saveTimeDto.difficulty,
      saveTimeDto.time,
    );

    return {
      success: true,
      message: 'Time saved successfully',
    };
  }
}

