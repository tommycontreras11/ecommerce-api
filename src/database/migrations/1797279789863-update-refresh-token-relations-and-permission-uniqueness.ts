import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateRefreshTokenRelationsAndPermissionUniqueness1797279789863 implements MigrationInterface {
    name = 'UpdateRefreshTokenRelationsAndPermissionUniqueness1797279789863'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_f88a90ece98174bf3b876b95662"`);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_1edff28531c60b556fcee77de0c"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8c81f4f560417701d97147ece4"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_1edff28531c60b556fcee77de0"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f88a90ece98174bf3b876b9566"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_fe3de112a4f7fd559c1d579509" ON "refresh_tokens"  ("uuid") `);
        await queryRunner.query(`CREATE INDEX "IDX_3bf308fa93da3966f9e76fcfba" ON "refresh_tokens"  ("session_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_2df65cc5ccbeba13c4e1748ff8" ON "refresh_tokens"  ("replaced_by_token_id") `);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" ADD CONSTRAINT "FK_2df65cc5ccbeba13c4e1748ff85" FOREIGN KEY ("replaced_by_token_id") REFERENCES "refresh_tokens"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" ADD CONSTRAINT "FK_3bf308fa93da3966f9e76fcfba4" FOREIGN KEY ("session_id") REFERENCES "sessions"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_3bf308fa93da3966f9e76fcfba4"`);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_2df65cc5ccbeba13c4e1748ff85"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2df65cc5ccbeba13c4e1748ff8"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_3bf308fa93da3966f9e76fcfba"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fe3de112a4f7fd559c1d579509"`);
        await queryRunner.query(`CREATE INDEX "IDX_f88a90ece98174bf3b876b9566" ON "refresh_tokens" USING btree ("replaced_by_token_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_1edff28531c60b556fcee77de0" ON "refresh_tokens" USING btree ("session_id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_8c81f4f560417701d97147ece4" ON "refresh_tokens" USING btree ("uuid") `);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" ADD CONSTRAINT "FK_1edff28531c60b556fcee77de0c" FOREIGN KEY ("session_id") REFERENCES "sessions"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" ADD CONSTRAINT "FK_f88a90ece98174bf3b876b95662" FOREIGN KEY ("replaced_by_token_id") REFERENCES "refresh_tokens"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

}
