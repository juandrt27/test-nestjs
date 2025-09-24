import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1758667843340 implements MigrationInterface {
    name = 'Init1758667843340'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "bill"."invoices" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "total" numeric(15,2) NOT NULL, "taxes" numeric(15,2) NOT NULL, "consecutive" character varying(50) NOT NULL, "commerce" character varying(100) NOT NULL, "createdBy" character varying(100) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedBy" character varying(100), "updatedAt" TIMESTAMP DEFAULT now(), "deletedBy" character varying(100), "deletedAt" TIMESTAMP, CONSTRAINT "PK_668cef7c22a427fd822cc1be3ce" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "bill"."invoices"`);
    }

}
