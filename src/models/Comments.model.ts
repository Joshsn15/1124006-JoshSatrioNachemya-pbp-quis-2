import {  BelongsTo, Column, DataType, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import { Post } from "./Post.model";

@Table({
    tableName: "Comment",
    timestamps: true
})
export class Comments extends Model { 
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
    declare content : string

    @Column({
        type: DataType.UUID,
        allowNull: false
    })
    declare postId : string

    @BelongsTo(() => Post, 'postId') // One to Many
    declare post : Post;
}