import { Controller, Get, NotFoundException, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/shared/guards/auth.guard';
import { LeaderboardService } from './leaderboard.service';

@Controller('leaderboard')
@UseGuards(AuthGuard)
export class LeaderboardController {
  constructor(private readonly leaderboardService: LeaderboardService) {}

  @Get('tournament/:id')
  async getByTournament(@Param('id', ParseIntPipe) id: number) {
    const entries = await this.leaderboardService.getLeaderboardByTournament(id);
    if (!entries.length) throw new NotFoundException(`No leaderboard data for tournament #${id}`);
    return entries;
  }

  @Get('round/:id')
  async getByRound(@Param('id', ParseIntPipe) id: number) {
    const entries = await this.leaderboardService.getLeaderboardByRound(id);
    if (!entries.length) throw new NotFoundException(`No leaderboard data for round #${id}`);
    return entries;
  }
}
