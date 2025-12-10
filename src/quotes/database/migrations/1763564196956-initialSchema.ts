import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1763564196956 implements MigrationInterface {
  name = 'InitialSchema1763564196956';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "quote" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quote" varchar NOT NULL, "author" varchar(100) NOT NULL)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "quote"`);
  }
}
