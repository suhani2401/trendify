import {
  AllowNull,
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import User from "./users.model";
import ChatRoomMembers from "./chat-room-members.model";
import Messages from "./messages.model";

@Table({
  tableName: "chat_rooms",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class ChatRoom extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  is_group!: boolean;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.STRING)
  name!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  created_by!: string;

  @BelongsTo(() => User, { foreignKey: "created_by" })
  creator!: User;

  @BelongsToMany(() => User, () => ChatRoomMembers, "room_id", "user_id")
  members!: User[];

  @HasMany(() => Messages, { foreignKey: "room_id" })
  messages!: Messages[];
}
