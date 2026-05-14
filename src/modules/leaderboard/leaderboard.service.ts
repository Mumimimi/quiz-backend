import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

export interface LeaderboardEntry {
  teamId: number;
  teamName: string;
  totalScore: number;
  backendQuality: number;
  databaseStructure: number;
  frontendQuality: number;
  requirementsCompletion: number;
  functionality: number;
  usability: number;
}

const AGGREGATE_SELECT = `
  t.id AS "teamId",
  t.name AS "teamName",
  AVG(e."totalScore") AS "totalScore",
  AVG(e."backendQuality") AS "backendQuality",
  AVG(e."databaseStructure") AS "databaseStructure",
  AVG(e."frontendQuality") AS "frontendQuality",
  AVG(e."requirementsCompletion") AS "requirementsCompletion",
  AVG(e."functionality") AS "functionality",
  AVG(e."usability") AS "usability"
`;

const SOFT_DELETE_FILTERS = `
  AND e."deletedAt" IS NULL
  AND ja."deletedAt" IS NULL
  AND sub."deletedAt" IS NULL
  AND t."deletedAt" IS NULL
`;

@Injectable()
export class LeaderboardService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  getLeaderboardByRound(roundId: number): Promise<LeaderboardEntry[]> {
    return this.dataSource.query(
      `
      SELECT ${AGGREGATE_SELECT}
      FROM evaluation e
      INNER JOIN jury_assignment ja ON ja.id = e."assignmentId"
      INNER JOIN submission sub ON sub.id = ja."submissionId"
      INNER JOIN team t ON t.id = sub."teamId"
      WHERE ja."roundId" = $1
        ${SOFT_DELETE_FILTERS}
      GROUP BY t.id, t.name
      ORDER BY AVG(e."totalScore") DESC
      `,
      [roundId],
    );
  }

  getLeaderboardByTournament(tournamentId: number): Promise<LeaderboardEntry[]> {
    return this.dataSource.query(
      `
      SELECT ${AGGREGATE_SELECT}
      FROM evaluation e
      INNER JOIN jury_assignment ja ON ja.id = e."assignmentId"
      INNER JOIN submission sub ON sub.id = ja."submissionId"
      INNER JOIN team t ON t.id = sub."teamId"
      WHERE t."tournamentId" = $1
        ${SOFT_DELETE_FILTERS}
      GROUP BY t.id, t.name
      ORDER BY AVG(e."totalScore") DESC
      `,
      [tournamentId],
    );
  }
}
