import { Injectable } from '@nestjs/common';
import { RankingResponseDto } from '../dto/ranking-response.dto';

export type Difficulty = 'easy' | 'medium' | 'hard';

interface RankingRecord {
  username: string;
  time: number;
  createdAt: Date;
}

@Injectable()
export class RankingService {
  private rankings: Map<Difficulty, RankingRecord[]> = new Map([
    ['easy', []],
    ['medium', []],
    ['hard', []],
  ]);

  saveTime(username: string, difficulty: Difficulty, time: number): void {
    const records = this.rankings.get(difficulty) || [];
    
    records.push({
      username,
      time,
      createdAt: new Date(),
    });

    // 시간이 짧을수록(빠를수록) 높은 순위이므로 오름차순 정렬
    records.sort((a, b) => {
      if (a.time !== b.time) {
        return a.time - b.time;
      }
      // 동점일 경우 먼저 기록한 유저가 더 높은 순위
      return a.createdAt.getTime() - b.createdAt.getTime();
    });

    this.rankings.set(difficulty, records);
  }

  getRanking(difficulty: Difficulty): RankingResponseDto[] {
    const records = this.rankings.get(difficulty) || [];
    
    // 상위 5위까지만 반환
    return records.slice(0, 5).map((record, index) => ({
      username: record.username,
      time: record.time,
      rank: index + 1,
    }));
  }

  isValidDifficulty(difficulty: string): difficulty is Difficulty {
    return ['easy', 'medium', 'hard'].includes(difficulty);
  }
}

