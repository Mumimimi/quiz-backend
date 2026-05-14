import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BasicEntity } from './basic.entity';
import { JuryAssignmentEntity } from './jury-assignment.entity';

@Entity({ name: 'evaluation' })
export class EvaluationEntity extends BasicEntity {
  @OneToOne(() => JuryAssignmentEntity, (assignment) => assignment.evaluation, { onDelete: 'CASCADE' })
  @JoinColumn()
  assignment: JuryAssignmentEntity;

  @Column()
  backendQuality: number;

  @Column()
  databaseStructure: number;

  @Column()
  frontendQuality: number;

  @Column()
  requirementsCompletion: number;

  @Column()
  functionality: number;

  @Column()
  usability: number;

  @Column({ type: 'float' })
  totalScore: number;

  @Column({ type: 'text', nullable: true })
  comment: string;

  @Column()
  evaluatedAt: Date;
}
