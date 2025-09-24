import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("migrations", { schema: "bill" })
export class Migrations {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("bigint", { name: "timestamp" })
  timestamp: string;

  @Column("character varying", { name: "name" })
  name: string;
}

 npx typeorm-model-generator -h localhost -d test-typeorm -u postgres -x 123456 -p 5432 -e postgres -o src/entities -s bill

 npx typeorm-ts-node-commonjs migration:run -d typeorm.config.ts

  npm install -D ts-node 