import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUniqueResourceActionConstraintToPermissions1797279875646 implements MigrationInterface {
    name = 'AddUniqueResourceActionConstraintToPermissions1797279875646'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" ADD CONSTRAINT "UQ_7331684c0c5b063803a425001a0" UNIQUE ("resource", "action")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "permissions" DROP CONSTRAINT "UQ_7331684c0c5b063803a425001a0"`);
    }

}
