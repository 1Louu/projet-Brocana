import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User"

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 3030,
  username: "postgres",
  password: "postgres",
  database: "ddd",
  synchronize: true,
  logging: true,
  entities: [User],
});