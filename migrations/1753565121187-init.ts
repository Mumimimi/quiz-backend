import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1753565121187 implements MigrationInterface {
    name = 'Init1753565121187'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "user_role" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "role" character varying NOT NULL,
                CONSTRAINT "UQ_30ddd91a212a9d03669bc1dee74" UNIQUE ("role"),
                CONSTRAINT "PK_fb2e442d14add3cefbdf33c4561" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_30ddd91a212a9d03669bc1dee7" ON "user_role" ("role")
        `);
        await queryRunner.query(`
            CREATE TABLE "user" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "email" character varying NOT NULL,
                "password" character varying NOT NULL,
                "firstName" character varying NOT NULL,
                "lastName" character varying NOT NULL,
                "refreshToken" character varying,
                CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"),
                CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "team_member" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "firstName" character varying NOT NULL,
                "lastName" character varying NOT NULL,
                "email" character varying NOT NULL,
                "teamId" integer,
                CONSTRAINT "PK_649680684d72a20d279641469c5" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "team" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "name" character varying NOT NULL,
                "city" character varying,
                "school" character varying,
                "telegramHandle" character varying,
                "discordHandle" character varying,
                "tournamentId" integer,
                "captainId" integer,
                CONSTRAINT "PK_f57d8293406df4af348402e4b74" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "evaluation" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "backendQuality" integer NOT NULL,
                "databaseStructure" integer NOT NULL,
                "frontendQuality" integer NOT NULL,
                "requirementsCompletion" integer NOT NULL,
                "functionality" integer NOT NULL,
                "usability" integer NOT NULL,
                "totalScore" double precision NOT NULL,
                "comment" text,
                "evaluatedAt" TIMESTAMP NOT NULL,
                "assignmentId" integer,
                CONSTRAINT "REL_80e87514841685ba7a76f1dcfb" UNIQUE ("assignmentId"),
                CONSTRAINT "PK_b72edd439b9db736f55b584fa54" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "jury_assignment" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "juryMemberId" integer,
                "submissionId" integer,
                "roundId" integer,
                CONSTRAINT "UQ_0e954d5f0c8987d4bff1d5846f4" UNIQUE ("juryMemberId", "submissionId"),
                CONSTRAINT "PK_ab2e461fe1c99d68e2906ee107d" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "submission" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "githubUrl" character varying NOT NULL,
                "videoDemoUrl" character varying NOT NULL,
                "liveDemoUrl" character varying,
                "description" text,
                "submittedAt" TIMESTAMP NOT NULL,
                "isLocked" boolean NOT NULL DEFAULT false,
                "teamId" integer,
                "roundId" integer,
                CONSTRAINT "UQ_54cfa101d3b8a23aef56b61065b" UNIQUE ("teamId", "roundId"),
                CONSTRAINT "PK_7faa571d0e4a7076e85890c9bd0" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TYPE "public"."round_status_enum" AS ENUM(
                'draft',
                'active',
                'submission_closed',
                'evaluated'
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "round" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "name" character varying NOT NULL,
                "description" text,
                "technologyRequirements" text,
                "mustHaveCriteria" jsonb NOT NULL,
                "referenceLinks" jsonb,
                "startTime" TIMESTAMP NOT NULL,
                "submissionDeadline" TIMESTAMP NOT NULL,
                "status" "public"."round_status_enum" NOT NULL DEFAULT 'draft',
                "tournamentId" integer,
                CONSTRAINT "PK_34bd959f3f4a90eb86e4ae24d2d" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TYPE "public"."tournament_status_enum" AS ENUM('draft', 'registration', 'running', 'finished')
        `);
        await queryRunner.query(`
            CREATE TABLE "tournament" (
                "id" SERIAL NOT NULL,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                "deletedAt" TIMESTAMP,
                "name" character varying NOT NULL,
                "description" text,
                "rules" text,
                "registrationStartDate" TIMESTAMP NOT NULL,
                "registrationEndDate" TIMESTAMP NOT NULL,
                "startDate" TIMESTAMP NOT NULL,
                "endDate" TIMESTAMP,
                "maxTeamCapacity" integer,
                "status" "public"."tournament_status_enum" NOT NULL DEFAULT 'draft',
                CONSTRAINT "PK_449f912ba2b62be003f0c22e767" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE TABLE "user_roles" (
                "user_id" integer NOT NULL,
                "role_id" integer NOT NULL,
                CONSTRAINT "PK_23ed6f04fe43066df08379fd034" PRIMARY KEY ("user_id", "role_id")
            )
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_87b8888186ca9769c960e92687" ON "user_roles" ("user_id")
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_b23c65e50a758245a33ee35fda" ON "user_roles" ("role_id")
        `);
        await queryRunner.query(`
            ALTER TABLE "team_member"
            ADD CONSTRAINT "FK_74da8f612921485e1005dc8e225" FOREIGN KEY ("teamId") REFERENCES "team"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "team"
            ADD CONSTRAINT "FK_6c381b833f42438bdf2206f47bd" FOREIGN KEY ("tournamentId") REFERENCES "tournament"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "team"
            ADD CONSTRAINT "FK_f71181e2994176fd624db416c24" FOREIGN KEY ("captainId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "evaluation"
            ADD CONSTRAINT "FK_80e87514841685ba7a76f1dcfb9" FOREIGN KEY ("assignmentId") REFERENCES "jury_assignment"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "jury_assignment"
            ADD CONSTRAINT "FK_b78eb47d5ceba3c480c71eac546" FOREIGN KEY ("juryMemberId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "jury_assignment"
            ADD CONSTRAINT "FK_c14a703f0536b3fc04067fc3a6b" FOREIGN KEY ("submissionId") REFERENCES "submission"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "jury_assignment"
            ADD CONSTRAINT "FK_6dc684a829c5deb79bd263eb5bd" FOREIGN KEY ("roundId") REFERENCES "round"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "submission"
            ADD CONSTRAINT "FK_7ad334aa998a6a653c31cab4a32" FOREIGN KEY ("teamId") REFERENCES "team"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "submission"
            ADD CONSTRAINT "FK_d47ea70e5451399de0d8e136597" FOREIGN KEY ("roundId") REFERENCES "round"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "round"
            ADD CONSTRAINT "FK_a019f16925812eb8b9cd5ff8100" FOREIGN KEY ("tournamentId") REFERENCES "tournament"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "user_roles"
            ADD CONSTRAINT "FK_87b8888186ca9769c960e926870" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE
        `);
        await queryRunner.query(`
            ALTER TABLE "user_roles"
            ADD CONSTRAINT "FK_b23c65e50a758245a33ee35fda1" FOREIGN KEY ("role_id") REFERENCES "user_role"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "user_roles" DROP CONSTRAINT "FK_b23c65e50a758245a33ee35fda1"
        `);
        await queryRunner.query(`
            ALTER TABLE "user_roles" DROP CONSTRAINT "FK_87b8888186ca9769c960e926870"
        `);
        await queryRunner.query(`
            ALTER TABLE "round" DROP CONSTRAINT "FK_a019f16925812eb8b9cd5ff8100"
        `);
        await queryRunner.query(`
            ALTER TABLE "submission" DROP CONSTRAINT "FK_d47ea70e5451399de0d8e136597"
        `);
        await queryRunner.query(`
            ALTER TABLE "submission" DROP CONSTRAINT "FK_7ad334aa998a6a653c31cab4a32"
        `);
        await queryRunner.query(`
            ALTER TABLE "jury_assignment" DROP CONSTRAINT "FK_6dc684a829c5deb79bd263eb5bd"
        `);
        await queryRunner.query(`
            ALTER TABLE "jury_assignment" DROP CONSTRAINT "FK_c14a703f0536b3fc04067fc3a6b"
        `);
        await queryRunner.query(`
            ALTER TABLE "jury_assignment" DROP CONSTRAINT "FK_b78eb47d5ceba3c480c71eac546"
        `);
        await queryRunner.query(`
            ALTER TABLE "evaluation" DROP CONSTRAINT "FK_80e87514841685ba7a76f1dcfb9"
        `);
        await queryRunner.query(`
            ALTER TABLE "team" DROP CONSTRAINT "FK_f71181e2994176fd624db416c24"
        `);
        await queryRunner.query(`
            ALTER TABLE "team" DROP CONSTRAINT "FK_6c381b833f42438bdf2206f47bd"
        `);
        await queryRunner.query(`
            ALTER TABLE "team_member" DROP CONSTRAINT "FK_74da8f612921485e1005dc8e225"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_b23c65e50a758245a33ee35fda"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_87b8888186ca9769c960e92687"
        `);
        await queryRunner.query(`
            DROP TABLE "user_roles"
        `);
        await queryRunner.query(`
            DROP TABLE "tournament"
        `);
        await queryRunner.query(`
            DROP TYPE "public"."tournament_status_enum"
        `);
        await queryRunner.query(`
            DROP TABLE "round"
        `);
        await queryRunner.query(`
            DROP TYPE "public"."round_status_enum"
        `);
        await queryRunner.query(`
            DROP TABLE "submission"
        `);
        await queryRunner.query(`
            DROP TABLE "jury_assignment"
        `);
        await queryRunner.query(`
            DROP TABLE "evaluation"
        `);
        await queryRunner.query(`
            DROP TABLE "team"
        `);
        await queryRunner.query(`
            DROP TABLE "team_member"
        `);
        await queryRunner.query(`
            DROP TABLE "user"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_30ddd91a212a9d03669bc1dee7"
        `);
        await queryRunner.query(`
            DROP TABLE "user_role"
        `);
    }

}
