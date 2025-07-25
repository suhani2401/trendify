import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table, Unique } from "sequelize-typescript";
import User from "@/models/users.model";

@Table({
  tableName: "user_settings",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class UserSettings extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  user_id!: string;

  @Default("light")
  @Column(DataType.STRING)
  theme!: "light" | "dark";

  @Default(false)
  @Column(DataType.BOOLEAN)
  private_account!: boolean;

  @BelongsTo(() => User, {foreignKey: "user_id"})
  user!: User;
}