import type {User} from "./User";
import { Entity } from "./Entity";

export class Order extends Entity{
    id!: number;

    price!: number;

    User!: User;
}