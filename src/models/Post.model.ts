import { Column, Model, PrimaryKey, Table, DataType, BelongsTo, HasMany } from "sequelize-typescript";
import { Comments } from "./Comments.model";
@Table({
    tableName: "Post",
    timestamps: true
})
export class Post extends Model {
    @PrimaryKey
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        allowNull: false
    })
    declare id: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare title: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare content: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare username: string


    @HasMany(() => Comments, 'postId')
    readonly comment !: Comments[];

}