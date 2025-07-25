import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import User from "./users.model";

@Table({
  tableName: "blocked_users",
  paranoid: true,
  timestamps: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at"     
})
export default class BlockedUsers extends Model{
  @PrimaryKey
  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @PrimaryKey
  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  blocked_user_id!: string;

  @BelongsTo(() => User, { foreignKey: "user_id" })
  user!: User;

  @BelongsTo(() => User, { foreignKey: "blocked_user_id" })
  blockedUser!: User;
};