import {  Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { Books } from "./Books.model";

@Table({
    tableName: "User",
    timestamps: true
})
export class User extends Model { 
    @PrimaryKey
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        allowNull: false
    })
    declare id : string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare name : string

   

    @HasMany(() => Books, 'pemilikId') // One to Many
    readonly Books!: Books[];
}