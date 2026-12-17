//import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"
import {Entity} from "./Entity";


export class User extends Entity {
    id!: number

    firstName!: string

    lastName!: string

    isActive!: boolean
}