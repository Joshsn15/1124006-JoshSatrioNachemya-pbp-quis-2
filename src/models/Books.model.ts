import { Column, Model, PrimaryKey, Table,DataType, BelongsTo } from "sequelize-typescript";
import { User } from "./User.model";

@Table({
    tableName: "Books",
    timestamps: true
})
export class Books extends Model { 
    @PrimaryKey
    @Column({
        type: DataType.UUID,
        defaultValue: DataType.UUIDV4,
        allowNull: false
    })
    declare id : string

    @Column({
        type: DataType.ENUM('novel', 'komik', 'majalah'),
        allowNull: false,
    })
    contoh_enum !: 'novel' | 'komik' | 'majalah';

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare pemilikId: string

    @BelongsTo(() => User, 'pemilikId') 
    declare pemilik: User

}