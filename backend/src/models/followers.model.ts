import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import User from "./users.model";

@Table({
  tableName: "followers",
  timestamps: false,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Followers extends Model {
  @PrimaryKey
  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  follower_id!: string;

  @PrimaryKey
  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  following_id!: string;

  @BelongsTo(() => User, { foreignKey: "follower_id" })
  follower!: User;

  @BelongsTo(() => User, { foreignKey: "following_id" })
  following!: User;
}
