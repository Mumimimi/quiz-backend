import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoundEntity } from 'src/shared/entities/round.entity';
import { JuryAssignmentEntity } from 'src/shared/entities/jury-assignment.entity';
import { RoundService } from './round.service';
import { RoundController } from './round.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RoundEntity, JuryAssignmentEntity])],
  controllers: [RoundController],
  providers: [RoundService],
  exports: [RoundService],
})
export class RoundModule {}
