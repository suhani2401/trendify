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
  tableName: "notifications",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Notification extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  sender_id!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  notification_type!: "like" | "comment" | "follow" | "message";

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  is_seen!: boolean;

  @BelongsTo(() => User, { foreignKey: "user_id" })
  receiver!: User;

  @BelongsTo(() => User, { foreignKey: "sender_id" })
  sender!: User;
}
